// the newest Ducky Royale. Older apps ask for an update. OWKR
window.DRV = { code: 111, name: '1.1.1', size: 41110119 };
// counts one play when somebody gets into the game. Only a number for the day, nothing about who
window.DRPLAY = f => { try { const t = Date.now(); if (t - (+localStorage.getItem('drHit') || 0) < 3e5) return; localStorage.setItem('drHit', t); } catch (e) { }
  fetch('https://yhefajduedvfqknubcid.supabase.co/rest/v1/rpc/add_play', { method: 'POST', keepalive: true, headers: { apikey: 'sb_publishable_Jqhqpc-4s9eGyHA2-tXwiQ_v7IvIp8y', 'Content-Type': 'application/json' }, body: JSON.stringify({ p_from: f }) }).catch(() => { }); };
if (/DuckyRoyaleApp/.test(navigator.userAgent)) setTimeout(() => { if (!document.getElementById('upd')) DRPLAY('app'); }, 9000); // in the app, unless it is stuck on the update screen
