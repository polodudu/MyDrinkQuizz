package fr.polodudu.mydrinkquizz;

import android.app.Activity;
import android.content.*;
import android.net.*;
import android.os.Bundle;
import android.provider.MediaStore;
import android.webkit.*;
import androidx.core.content.FileProvider;
import java.io.File;

/** Affiche le jeu en plein écran. Le jeu vient du site, donc ses mises à jour arrivent toutes seules. */
public class MainActivity extends Activity {
  static final String JEU = "https://polodudu.github.io/MyDrinkQuizz/";
  WebView vue; ValueCallback<Uri[]> attente; Uri photo;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    vue = new WebView(this);
    vue.setBackgroundColor(0xFF131416);
    vue.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
    WebSettings s = vue.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false); s.setTextZoom(100);
    s.setCacheMode(enLigne() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);
    vue.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (r.getUrl().toString().startsWith(JEU)) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { }
        return true;
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (r.isForMainFrame()) v.loadDataWithBaseURL(null, "<meta name=viewport content='width=device-width'><body style='background:#131416;color:#eee;font:18px sans-serif;text-align:center;padding:35vh 24px 0'><p>Pas de connexion.</p><p>Active internet pour le premier lancement.</p><p><a style='color:#ff5b22' href='" + JEU + "'>Réessayer</a></p>", "text/html", "utf-8", null);
      }
    });
    vue.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (attente != null) attente.onReceiveValue(null);
        attente = cb; photo = null;
        try {
          if (p.isCaptureEnabled()) {
            File d = new File(getCacheDir(), "photos"); d.mkdirs();
            photo = FileProvider.getUriForFile(MainActivity.this, "fr.polodudu.mydrinkquizz.photos", new File(d, "tete-" + System.currentTimeMillis() + ".jpg"));
            Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, photo);
            i.setClipData(ClipData.newRawUri("", photo));
            i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            try { startActivityForResult(i, 1); return true; } catch (ActivityNotFoundException e) { photo = null; }
          }
          startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), 1);
          return true;
        } catch (Exception e) { attente = null; return false; }
      }
    });
    setContentView(vue);
    if (b == null || vue.restoreState(b) == null) vue.loadUrl(JEU);
  }

  boolean enLigne() {
    ConnectivityManager c = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
    NetworkCapabilities n = c.getNetworkCapabilities(c.getActiveNetwork());
    return n != null && n.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
  }

  @Override protected void onActivityResult(int q, int r, Intent i) {
    if (attente == null) return;
    Uri[] u = null;
    if (r == RESULT_OK) { if (photo != null) u = new Uri[]{photo}; else if (i != null && i.getData() != null) u = new Uri[]{i.getData()}; }
    attente.onReceiveValue(u); attente = null;
  }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); vue.saveState(b); }
  @Override protected void onPause() { super.onPause(); vue.onPause(); }
  @Override protected void onResume() { super.onResume(); vue.onResume(); }
  @Override public void onBackPressed() { moveTaskToBack(true); }
}
