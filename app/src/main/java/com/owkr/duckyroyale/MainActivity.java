package com.owkr.duckyroyale;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false); // draw behind the camera hole as well
        web = new WebView(this);
        web.setBackgroundColor(0xFF0D1433);
        setContentView(web);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100); // ignore the phone's system font scaling so the game UI always fits
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setUserAgentString(s.getUserAgentString() + " DuckyRoyaleApp/1.2");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return loader.shouldInterceptRequest(r.getUrl()); }
            // web links open in the phone's own browser, so the update page can download files
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!r.isForMainFrame() || "appassets.androidplatform.net".equals(u.getHost())) return false;
                if ("https".equals(u.getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (Exception e) { v.evaluateJavascript("window.noBrowser&&noBrowser()", null); }
                return true;
            }
        });
        web.addJavascriptInterface(new Pics(), "DuckyPics");
        web.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        web.loadUrl("https://appassets.androidplatform.net/assets/index.html");
        immersive();
    }

    // Saves a PNG screenshot from the game into the gallery (Pictures/Ducky Royale). The game sends it in pieces: begin, add..., end
    private class Pics {
        private ByteArrayOutputStream buf;
        private String name;

        @JavascriptInterface public synchronized void begin(String n) {
            name = n == null ? "Ducky" : n.replaceAll("[^A-Za-z0-9._-]", "_");
            if (name.length() > 100) name = name.substring(0, 100);
            if (!name.endsWith(".png")) name += ".png";
            buf = new ByteArrayOutputStream();
        }
        @JavascriptInterface public synchronized boolean add(String b64) {
            if (buf == null || buf.size() > 80 * 1024 * 1024) return false;
            byte[] d = Base64.decode(b64, Base64.DEFAULT);
            buf.write(d, 0, d.length);
            return true;
        }
        // "ok", "ask" (the phone is asking for permission, try again after), or "no"
        @JavascriptInterface public synchronized String end() {
            byte[] d = buf == null ? null : buf.toByteArray(); buf = null;
            if (d == null || d.length < 8 || (d[0] & 255) != 0x89 || d[1] != 'P') return "no";
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentResolver r = getContentResolver();
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                    v.put(MediaStore.MediaColumns.MIME_TYPE, "image/png");
                    v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Ducky Royale");
                    v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                    Uri u = r.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                    if (u == null) return "no";
                    try (OutputStream o = r.openOutputStream(u)) { o.write(d); }
                    v.clear(); v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    r.update(u, v, null, null);
                } else {
                    if (checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                        requestPermissions(new String[] { android.Manifest.permission.WRITE_EXTERNAL_STORAGE }, 1);
                        return "ask";
                    }
                    File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "Ducky Royale");
                    dir.mkdirs();
                    File f = new File(dir, name);
                    try (OutputStream o = new FileOutputStream(f)) { o.write(d); }
                    MediaScannerConnection.scanFile(MainActivity.this, new String[] { f.getPath() }, new String[] { "image/png" }, null);
                }
                return "ok";
            } catch (Exception e) { return "no"; }
        }
    }

    @SuppressWarnings("deprecation")
    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
        }
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
    @Override protected void onPause() { super.onPause(); web.evaluateJavascript("window.appPause&&appPause()", null); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }

    // Android back button = Escape (pause menu / close panels)
    @Override public boolean onKeyDown(int code, KeyEvent e) {
        if (code == KeyEvent.KEYCODE_BACK) {
            web.evaluateJavascript("dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape'}));dispatchEvent(new KeyboardEvent('keyup',{code:'Escape',key:'Escape'}))", null);
            return true;
        }
        return super.onKeyDown(code, e);
    }
}
