// ===== Ducky Royale BETA — post-processing (bloom, AO, sun shafts, grade) =====
var FX = { fb: null, w: 0, h: 0, mobile: /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)) };
function fxTex(w, h, ifmt, fmt, type, filt) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
function fxFB(tex, depth) { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); if (depth) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0); return f; }
function fxAlloc() { const w = cv.width, h = cv.height; if (FX.w === w && FX.h === h && FX.fb) return true;
  for (const k of ['col', 'dep', 'b1', 'b2']) if (FX[k]) gl.deleteTexture(FX[k]); for (const k of ['fb', 'fb1', 'fb2']) if (FX[k]) gl.deleteFramebuffer(FX[k]);
  FX.w = w; FX.h = h; FX.col = fxTex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR); FX.dep = fxTex(w, h, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.NEAREST);
  FX.fb = fxFB(FX.col, FX.dep); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  FX.qw = Math.max(1, w >> 2); FX.qh = Math.max(1, h >> 2); FX.b1 = fxTex(FX.qw, FX.qh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR); FX.b2 = fxTex(FX.qw, FX.qh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR);
  FX.fb1 = fxFB(FX.b1); FX.fb2 = fxFB(FX.b2); gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (!ok) { Q.fx = 0; FX.fb = null; } return ok; }
const FXVS = `#version 300 es\nout vec2 vU;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vU=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
var FXP = null;
function fxProgs() { if (FXP) return FXP; const H = '#version 300 es\nprecision highp float;in vec2 vU;out vec4 o;';
  FXP = {
    // bright pass + sky mask (alpha) at quarter res
    br: mkProg(FXVS, H + `uniform sampler2D uC,uD;uniform vec2 uPx;void main(){vec3 c=vec3(0.);float sky=0.;
      for(int i=0;i<4;i++){vec2 o2=vec2(float(i&1),float(i>>1))*2.-1.;vec2 q=vU+o2*uPx;vec3 t=texture(uC,q).rgb;float l=dot(t,vec3(.299,.587,.114));c+=t*smoothstep(.86,1.,l);sky+=step(.99999,texture(uD,q).r);}
      o=vec4(c*.25,sky*.25);}`),
    blur: mkProg(FXVS, H + `uniform sampler2D uT;uniform vec2 uDir;void main(){vec4 s=texture(uT,vU)*.227;s+=(texture(uT,vU+uDir*1.385)+texture(uT,vU-uDir*1.385))*.316;s+=(texture(uT,vU+uDir*3.231)+texture(uT,vU-uDir*3.231))*.07;o=s;}`),
    comp: mkProg(FXVS, H + `uniform sampler2D uC,uD,uB,uQ;uniform vec2 uPx,uSun,uNF;uniform float uSunVis,uAO,uBloom,uRays,uRoll,uLens;uniform vec3 uSunCol;
      float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
      float h12(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec2 lensUV(vec2 v){vec2 a=vec2(uPx.y/uPx.x,1.);vec2 c=(v-.5)*a;float cr=cos(uRoll),sr=sin(uRoll);c=mat2(cr,-sr,sr,cr)*c;float r2=dot(c,c);c*=(1.+uLens*r2)/(1.+uLens*.75)*(1.-abs(uRoll)*.9);return c/a+.5;}
void main(){vec2 U=lensUV(vU);vec2 ca=(U-.5)*uLens*.018;vec3 c=vec3(texture(uC,U+ca).r,texture(uC,U).g,texture(uC,U-ca).b);float d=texture(uD,U).r;float z=lin(d);
        // screen-space AO (8 taps, depth-scaled radius)
        float ao=1.;if(uAO>0.&&d<.99999){float r=clamp(16./z,1.5,22.);float occ=0.;float a0=h12(U*917.)*6.283;
          for(int i=0;i<8;i++){float a=a0+float(i)*2.3999;float rr=r*(.35+.65*fract(float(i)*.618+.1));vec2 q=U+vec2(cos(a),sin(a))*rr*uPx;float zs=lin(texture(uD,q).r);float dz=z-zs;occ+=smoothstep(.06,.6,dz)*(1.-smoothstep(1.2,3.5,dz));}
          ao=1.-occ/8.*.75*uAO;}
        c*=ao;
        // bloom
        vec3 b=texture(uB,U).rgb;c+=b*uBloom;
        // sun shafts: radial march over the quarter-res sky mask toward the sun
        if(uRays>0.&&uSunVis>0.){vec2 dl=(uSun-U)/14.;vec2 q=U;float il=0.,w=1.;for(int i=0;i<14;i++){q+=dl;il+=texture(uQ,q).a*w;w*=.93;}
          float fall=exp(-length((uSun-U)*vec2(uPx.y/uPx.x,1.))*1.6);c+=uSunCol*il/14.*fall*uSunVis*uRays*.85;}
        // grade: gentle filmic shoulder, lift saturation a touch, warm highlights / cool shadows, vignette
        float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);c+=vec3(.012,.004,-.01)*smoothstep(.45,1.,l)+vec3(-.006,0.,.012)*(1.-smoothstep(0.,.35,l));
        c=c/(1.+max(c-1.,0.)*.8);vec2 v=U-.5;c*=1.-.32*pow(dot(v,v)*1.75,1.5);
        c+=(h12(U*vec2(1931.,1213.))-.5)/255.;o=vec4(c,1.);}`)
  }; return FXP; }
function fxBegin() { let qs = 0, qm = 0; try { qs = QSTEP; qm = QMODE; } catch (e) { } Q.fx = qm === 2 || qs >= 3 ? 0 : (qs >= 2 || (qm === 0 && FX.mobile)) ? 1 : 2; if (Q.fx === 0 || !gl.getExtension) return false; if (!fxAlloc()) return false; gl.bindFramebuffer(gl.FRAMEBUFFER, FX.fb); return true; }
function fxDraw(p) { gl.useProgram(p.p); gl.bindVertexArray(emptyVAO); gl.drawArrays(gl.TRIANGLES, 0, 3); }
function fxBind(unit, tex, p, name) { gl.activeTexture(gl.TEXTURE8 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(p.u[name], 8 + unit); }
function fxEnd() { const P2 = fxProgs(); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.depthMask(false);
  // 1) bright pass -> b1 (quarter)
  gl.bindFramebuffer(gl.FRAMEBUFFER, FX.fb1); gl.viewport(0, 0, FX.qw, FX.qh); gl.useProgram(P2.br.p); fxBind(0, FX.col, P2.br, 'uC'); fxBind(1, FX.dep, P2.br, 'uD'); gl.uniform2f(P2.br.u.uPx, 1 / FX.w, 1 / FX.h); fxDraw(P2.br);
  // 2) blur b1 -> b2 (H), b2 -> ... keep sky mask in b1 alpha for rays, so blur into b2 then back into a copy: H into b2, V back into... use b2 as final bloom
  gl.bindFramebuffer(gl.FRAMEBUFFER, FX.fb2); gl.useProgram(P2.blur.p); fxBind(0, FX.b1, P2.blur, 'uT'); gl.uniform2f(P2.blur.u.uDir, 1.6 / FX.qw, 0); fxDraw(P2.blur);
  if (!FX.b3) { FX.b3 = fxTex(FX.qw, FX.qh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR); FX.fb3 = fxFB(FX.b3); FX.b3w = FX.qw; }
  if (FX.b3w !== FX.qw) { gl.deleteTexture(FX.b3); gl.deleteFramebuffer(FX.fb3); FX.b3 = fxTex(FX.qw, FX.qh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR); FX.fb3 = fxFB(FX.b3); FX.b3w = FX.qw; }
  gl.bindFramebuffer(gl.FRAMEBUFFER, FX.fb3); fxBind(0, FX.b2, P2.blur, 'uT'); gl.uniform2f(P2.blur.u.uDir, 0, 1.6 / FX.qh); fxDraw(P2.blur);
  // 3) composite to screen
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); const C = P2.comp; gl.useProgram(C.p);
  fxBind(0, FX.col, C, 'uC'); fxBind(1, FX.dep, C, 'uD'); fxBind(2, FX.b3, C, 'uB'); fxBind(3, FX.b1, C, 'uQ');
  gl.uniform2f(C.u.uPx, 1 / FX.w, 1 / FX.h); gl.uniform2f(C.u.uNF, R.far ? .5 : .15, R.far || 1400);
  // project the sun
  const s = R.sun, cx = R.cam[0] + s[0] * 1000, cy = R.cam[1] + s[1] * 1000, cz = R.cam[2] + s[2] * 1000, m = R.vp;
  const X2 = m[0] * cx + m[4] * cy + m[8] * cz + m[12], Y2 = m[1] * cx + m[5] * cy + m[9] * cz + m[13], W2 = m[3] * cx + m[7] * cy + m[11] * cz + m[15];
  let vis = 0, sx = .5, sy = .5; if (W2 > 0) { sx = X2 / W2 * .5 + .5; sy = Y2 / W2 * .5 + .5; const off = Math.max(Math.abs(sx - .5), Math.abs(sy - .5)); vis = Math.max(0, 1 - Math.max(0, off - .5) * 2) * Math.min(1, Math.max(0, s[1] + .05) * 6); }
  gl.uniform2f(C.u.uSun, sx, sy); gl.uniform1f(C.u.uSunVis, vis); const sc = R.sunCol || [1, .9, .7]; gl.uniform3f(C.u.uSunCol, sc[0], sc[1], sc[2]);
  const hi = Q.fx !== 1 && !FX.mobile; gl.uniform1f(C.u.uAO, hi ? 1 : 0); gl.uniform1f(C.u.uBloom, hi ? .5 : .32); gl.uniform1f(C.u.uRays, hi ? 1 : 0); gl.uniform1f(C.u.uRoll, BODY.roll); gl.uniform1f(C.u.uLens, BODY.lens);
  fxDraw(C); gl.activeTexture(gl.TEXTURE0); gl.depthMask(true); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); }
