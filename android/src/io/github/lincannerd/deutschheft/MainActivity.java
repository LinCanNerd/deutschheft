package io.github.lincannerd.deutschheft;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Bundle;
import android.provider.OpenableColumns;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.cert.CertificateFactory;
import java.util.Collections;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Shows the Deutschheft web app from the APK's own files, or from newer ones that WebUpdate got from GitHub. That download is the
 * only thing the app uses the internet for; the page itself has no network access.
 * The page talks to this class through window.DeutschheftAndroid (see ANDROID in app.js), and gets the saved voice clips
 * from /speech?t=<text>. /sync-file is the progress file shared with the laptop: a document the user picked, usually in Google
 * Drive, whose own app does the transfer.
 */
public class MainActivity extends Activity {
    // Reserved by Google for in-app content, so it never belongs to a real site. Progress is stored per address: don't change it.
    private static final String HOST = "appassets.androidplatform.net";
    private static final String CLIP_RATE = "-5%"; // the "Natural" speed the clips were made at; part of their file name
    private static final String UPDATE_URL = "https://github.com/LinCanNerd/deutschheft/releases/download/phone-update/update.bin";
    // Raise this when the web files start to need something new from this class. Phones with an older APK then skip them.
    private static final int WRAPPER_LEVEL = 1;
    private static final long CHECK_EVERY_MS = 60 * 60 * 1000;
    private static final int OPEN_FILE = 1, SAVE_FILE = 2, SYNC_FILE = 3;
    private static final int READ_WRITE = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean hasGerman;
    private ValueCallback<Uri[]> openCallback;
    private String saveText;
    private SharedPreferences prefs; // "sync": address of the picked sync file
    private WebUpdate update;
    private volatile long lastCheck;
    private boolean picking; // a file picker is open: its result has to reach this page, so don't reload
    private final ExecutorService updater = Executors.newSingleThreadExecutor();
    private final ExecutorService writer = Executors.newSingleThreadExecutor(); // Drive can be slow, so not on the page's thread

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getPreferences(MODE_PRIVATE);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        tts = new TextToSpeech(this, status -> { if (status == TextToSpeech.SUCCESS) chooseVoice(); });

        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.paper));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false); // answers are read aloud by themselves
        s.setAllowFileAccess(false);
        s.setBlockNetworkLoads(true); // everything comes from shouldInterceptRequest
        web.addJavascriptInterface(new Bridge(), "DeutschheftAndroid");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        setContentView(web);
        update = openUpdate();
        update.begin();
        web.loadUrl("https://" + HOST + "/index.html");
    }

    @SuppressWarnings("deprecation") // the newer calls need Android 9
    private WebUpdate openUpdate() {
        try {
            PackageInfo app = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_SIGNATURES);
            InputStream certificate = new ByteArrayInputStream(app.signatures[0].toByteArray());
            return new WebUpdate(new File(getFilesDir(), "web"), CertificateFactory.getInstance("X.509").generateCertificate(certificate).getPublicKey(),
                    app.versionCode, WRAPPER_LEVEL);
        } catch (PackageManager.NameNotFoundException | GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }

    /** Each time the app is opened: use an update that is already here, otherwise look for one, at most once an hour. */
    @Override
    protected void onStart() {
        super.onStart();
        if (picking) return;
        if (update.ready()) useUpdate();
        else if (lastCheck == 0 || System.currentTimeMillis() - lastCheck > CHECK_EVERY_MS) updater.execute(() -> lookForUpdate());
    }

    private String lookForUpdate() {
        try {
            int found = update.check(new URL(UPDATE_URL));
            lastCheck = System.currentTimeMillis();
            return found == WebUpdate.READY ? "ready" : found == WebUpdate.NEEDS_APK ? "apk" : "latest";
        } catch (IOException | RuntimeException e) {
            Log.w("Deutschheft", "no update: " + e); // usually offline; the next start tries again
            return "offline";
        }
    }

    /** Reloads the page with the new files, unless the user is in the middle of something. Then the next start does it. */
    private void useUpdate() {
        web.evaluateJavascript("!!(window.deutschheftIdle && deutschheftIdle())", idle -> {
            if (!"true".equals(idle)) return;
            update.begin();
            web.reload();
        });
    }

    /** German from the phone's speech engine, for text without a clip. Prefers the best voice that works offline. */
    private void chooseVoice() {
        try {
            if (tts.isLanguageAvailable(Locale.GERMANY) < TextToSpeech.LANG_AVAILABLE) return;
            tts.setLanguage(Locale.GERMANY);
            Voice best = null;
            Set<Voice> voices = tts.getVoices();
            for (Voice v : voices == null ? Collections.<Voice>emptySet() : voices) {
                if (!"de".equals(v.getLocale().getLanguage()) || v.isNetworkConnectionRequired()) continue;
                if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                if (best == null || v.getQuality() > best.getQuality()) best = v;
            }
            if (best != null) tts.setVoice(best);
            hasGerman = true;
        } catch (RuntimeException e) {
            hasGerman = false; // some speech engines fail here; the clips still work
        }
    }

    private class Bridge {
        /** Returns false when the phone has no German voice. */
        @JavascriptInterface
        public boolean speak(String text, float rate) {
            if (!hasGerman) return false;
            tts.setSpeechRate(rate);
            return tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "say") == TextToSpeech.SUCCESS;
        }

        @JavascriptInterface
        public void stopSpeech() {
            tts.stop();
        }

        /** Version of the web files in use: minutes since 1970. */
        @JavascriptInterface
        public String version() {
            return String.valueOf(update.version());
        }

        /** Looks for an update now. Calls deutschheftUpdate("latest", "apk" or "offline"), or loads the new version. */
        @JavascriptInterface
        public void checkUpdate() {
            updater.execute(() -> {
                String found = lookForUpdate();
                runOnUiThread(() -> {
                    if (isDestroyed()) return;
                    if (found.equals("ready")) useUpdate();
                    else web.evaluateJavascript("window.deutschheftUpdate && deutschheftUpdate('" + found + "')", null);
                });
            });
        }

        /** Name of the picked sync file, or "" when there is none. */
        @JavascriptInterface
        public String syncFile() {
            return prefs.contains("sync") ? prefs.getString("syncName", "sync file") : "";
        }

        @JavascriptInterface
        public void pickSyncFile() {
            runOnUiThread(() -> open(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
                    .addFlags(READ_WRITE | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION), SYNC_FILE));
        }

        @JavascriptInterface
        public void forgetSyncFile() {
            forgetSync();
        }

        /** Replaces the content of the sync file, then calls deutschheftSync("written", success). */
        @JavascriptInterface
        public void writeSyncFile(String text) {
            writer.execute(() -> {
                boolean ok = false;
                String sync = prefs.getString("sync", null);
                if (sync != null) {
                    try (OutputStream out = getContentResolver().openOutputStream(Uri.parse(sync), "wt")) {
                        out.write(text.getBytes(StandardCharsets.UTF_8));
                        ok = true;
                    } catch (IOException | RuntimeException e) {
                        Log.w("Deutschheft", "sync file not written: " + e);
                    }
                }
                tellPage("written", ok);
            });
        }

        /** Asks where to save, then writes the text there. */
        @JavascriptInterface
        public void saveFile(String name, String text) {
            runOnUiThread(() -> {
                saveText = text;
                open(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/json").putExtra(Intent.EXTRA_TITLE, name), SAVE_FILE);
            });
        }
    }

    private void tellPage(String what, boolean ok) {
        runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript("window.deutschheftSync && deutschheftSync('" + what + "', " + ok + ")", null); });
    }

    /** Keeps access to the picked file across restarts. */
    private void useSyncFile(Uri uri) {
        try {
            getContentResolver().takePersistableUriPermission(uri, READ_WRITE);
        } catch (SecurityException e) {
            toast("This file can't be changed from here. Pick deutschheft-progress.json in Google Drive.");
            return;
        }
        if (!uri.toString().equals(prefs.getString("sync", null))) forgetSync();
        String name = "sync file";
        try (Cursor c = getContentResolver().query(uri, new String[] {OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (c != null && c.moveToFirst() && c.getString(0) != null) name = c.getString(0);
        } catch (RuntimeException e) {
            // the name is only for display
        }
        prefs.edit().putString("sync", uri.toString()).putString("syncName", name).commit();
        tellPage("picked", true);
    }

    private void forgetSync() {
        String sync = prefs.getString("sync", null);
        if (sync == null) return;
        prefs.edit().remove("sync").remove("syncName").commit();
        try {
            getContentResolver().releasePersistableUriPermission(Uri.parse(sync), READ_WRITE);
        } catch (SecurityException e) {
            // already gone
        }
    }

    private WebResourceResponse readSyncFile() {
        String sync = prefs.getString("sync", null);
        if (sync == null) return notFound();
        try {
            Uri uri = Uri.parse(sync);
            getContentResolver().refresh(uri, null, null); // asks the Drive app for the newest version, if it supports that
            InputStream in = getContentResolver().openInputStream(uri);
            if (in != null) return new WebResourceResponse("application/json", "utf-8", in);
        } catch (IOException | RuntimeException e) {
            Log.w("Deutschheft", "sync file not read: " + e);
        }
        return error(503, "Unavailable");
    }

    private boolean open(Intent intent, int code) {
        try {
            startActivityForResult(intent, code);
            picking = true;
            return true;
        } catch (ActivityNotFoundException e) {
            toast("No file manager found on this phone.");
            return false;
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        picking = false;
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (code == OPEN_FILE && openCallback != null) {
            openCallback.onReceiveValue(uri == null ? null : new Uri[] {uri});
            openCallback = null;
        } else if (code == SYNC_FILE) {
            if (uri != null) useSyncFile(uri);
        } else if (code == SAVE_FILE) {
            String text = saveText;
            saveText = null;
            if (uri == null || text == null) return;
            try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                out.write(text.getBytes(StandardCharsets.UTF_8));
                toast("Backup file saved.");
            } catch (IOException | RuntimeException e) {
                toast("Couldn't save the backup there. Try another folder.");
            }
        }
    }

    private void toast(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    private class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (openCallback != null) openCallback.onReceiveValue(null);
            openCallback = callback;
            // any type: file managers often don't recognise .json
            if (!open(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), OPEN_FILE)) {
                openCallback = null;
                return false;
            }
            return true;
        }
    }

    private class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!HOST.equals(url.getHost())) return notFound();
            String path = url.getPath() == null || url.getPath().length() < 2 ? "index.html" : url.getPath().substring(1);
            if (path.equals("speech")) {
                String text = url.getQueryParameter("t");
                return text == null ? notFound() : asset("speech/" + sha1(CLIP_RATE + "\n" + text) + ".mp3");
            }
            return path.equals("sync-file") ? readSyncFile() : asset(path);
        }

        /** Downloaded files have to prove that they start. If they don't, go back to the ones in the APK. */
        @Override
        public void onPageFinished(WebView view, String url) {
            if (update.active()) checkStarted(true);
        }

        private void checkStarted(boolean again) {
            if (isDestroyed()) return;
            web.evaluateJavascript("!!window.deutschheftStarted", started -> {
                if ("true".equals(started)) {
                    update.confirm();
                } else if (again) {
                    web.postDelayed(() -> checkStarted(false), 3000);
                } else {
                    Log.w("Deutschheft", "update " + update.version() + " doesn't start");
                    update.reject();
                    web.reload();
                }
            });
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            if (HOST.equals(request.getUrl().getHost())) return false;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl())); // links to other sites open in the browser
            } catch (ActivityNotFoundException e) {
                toast("No browser found on this phone.");
            }
            return true;
        }
    }

    private WebResourceResponse asset(String path) {
        try {
            File newer = update.file(path);
            InputStream in = newer != null ? new FileInputStream(newer) : getAssets().open(path);
            String type = path.substring(path.lastIndexOf('.') + 1);
            switch (type) {
                case "html": return new WebResourceResponse("text/html", "utf-8", in);
                case "css": return new WebResourceResponse("text/css", "utf-8", in);
                case "js": return new WebResourceResponse("text/javascript", "utf-8", in);
                case "webmanifest": return new WebResourceResponse("application/manifest+json", "utf-8", in);
                case "mp3": return new WebResourceResponse("audio/mpeg", null, in);
                case "woff2": return new WebResourceResponse("font/woff2", null, in);
                case "png": return new WebResourceResponse("image/png", null, in);
                default: return new WebResourceResponse("application/octet-stream", null, in);
            }
        } catch (IOException e) {
            return notFound();
        }
    }

    private static WebResourceResponse notFound() {
        return error(404, "Not Found");
    }

    private static WebResourceResponse error(int status, String reason) {
        Map<String, String> none = Collections.emptyMap();
        return new WebResourceResponse("text/plain", "utf-8", status, reason, none, new ByteArrayInputStream(new byte[0]));
    }

    private static String sha1(String s) {
        try {
            StringBuilder hex = new StringBuilder();
            for (byte b : MessageDigest.getInstance("SHA-1").digest(s.getBytes(StandardCharsets.UTF_8))) hex.append(String.format("%02x", b));
            return hex.toString();
        } catch (java.security.NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    /** The page closes a sheet or goes back to Today first; on Today, Back leaves the app without ending it. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.deutschheftBack && window.deutschheftBack())", handled -> {
            if (!"true".equals(handled)) moveTaskToBack(true);
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
        tts.stop();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        updater.shutdown();
        tts.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
