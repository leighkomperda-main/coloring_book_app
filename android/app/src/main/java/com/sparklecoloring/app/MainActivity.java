package com.sparklecoloring.app;

import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.annotation.NonNull;
import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Iterator;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    private static final String STATE_PENDING_PHOTO_PATH = "pending_photo_path";
    private static final int MAX_PHOTO_DIM = 1600;
    private static final int MAX_HTTP_BYTES = 16 * 1024 * 1024;

    private ActivityResultLauncher<Uri> takePictureLauncher;
    private String pendingPhotoPath = null;
    private final ExecutorService cameraExecutor = Executors.newSingleThreadExecutor();
    private final ExecutorService httpExecutor = Executors.newFixedThreadPool(2);

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (savedInstanceState != null) {
            pendingPhotoPath = savedInstanceState.getString(STATE_PENDING_PHOTO_PATH, null);
        }

        takePictureLauncher = registerForActivityResult(
                new ActivityResultContracts.TakePicture(),
                success -> {
                    final String path = pendingPhotoPath;
                    pendingPhotoPath = null;
                    if (success && path != null) {
                        processCapturedPhoto(path);
                    } else if (path != null) {
                        try {
                            new File(path).delete();
                        } catch (Exception ignored) {
                        }
                    }
                }
        );

        applyImmersiveFullscreen();
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            webView.addJavascriptInterface(new GalleryBridge(), "AndroidGallery");
            webView.addJavascriptInterface(new CameraBridge(), "AndroidCamera");
            webView.addJavascriptInterface(new HttpBridge(), "AndroidHttp");
        }

        // Route Android back button/gesture through the app so Studio returns to Gallery cleanly
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (bridge != null && bridge.getWebView() != null) {
                    bridge.getWebView().evaluateJavascript(
                            "(function(){ return Boolean(window.handleAndroidBack && window.handleAndroidBack()); })()",
                            result -> {
                                if (!"true".equals(result)) {
                                    setEnabled(false);
                                    getOnBackPressedDispatcher().onBackPressed();
                                    setEnabled(true);
                                }
                            }
                    );
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                    setEnabled(true);
                }
            }
        });
    }

    @Override
    public void onSaveInstanceState(@NonNull Bundle outState) {
        super.onSaveInstanceState(outState);
        if (pendingPhotoPath != null) {
            outState.putString(STATE_PENDING_PHOTO_PATH, pendingPhotoPath);
        }
    }

    @Override
    public void onDestroy() {
        cameraExecutor.shutdown();
        httpExecutor.shutdown();
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            applyImmersiveFullscreen();
        }
    }

    @Override
    public void onConfigurationChanged(@NonNull Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyImmersiveFullscreen();
    }

    private void applyImmersiveFullscreen() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
            getWindow().setAttributes(lp);
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setSystemBarsBehavior(
                    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            );
            controller.hide(WindowInsetsCompat.Type.systemBars());
        }
    }

    private void notifyCameraFallback() {
        runOnUiThread(() -> {
            if (bridge != null && bridge.getWebView() != null) {
                bridge.getWebView().evaluateJavascript(
                        "window.__onAndroidPhotoError && window.__onAndroidPhotoError('fallback');",
                        null
                );
            }
        });
    }

    private void processCapturedPhoto(final String path) {
        cameraExecutor.execute(() -> {
            File photoFile = new File(path);
            try {
                if (!photoFile.exists()) {
                    notifyCameraFallback();
                    return;
                }

                // 1. Decode bounds first to prevent OOM on high-megapixel phone cameras
                BitmapFactory.Options bounds = new BitmapFactory.Options();
                bounds.inJustDecodeBounds = true;
                BitmapFactory.decodeFile(path, bounds);

                int sampleSize = 1;
                int w = bounds.outWidth;
                int h = bounds.outHeight;
                while (w / sampleSize > MAX_PHOTO_DIM * 2 || h / sampleSize > MAX_PHOTO_DIM * 2) {
                    sampleSize *= 2;
                }

                BitmapFactory.Options decodeOpts = new BitmapFactory.Options();
                decodeOpts.inSampleSize = sampleSize;
                Bitmap bmp = BitmapFactory.decodeFile(path, decodeOpts);
                if (bmp == null) {
                    notifyCameraFallback();
                    return;
                }

                // 2. Apply EXIF orientation rotation/flip upright
                int rotationDeg = 0;
                boolean flipX = false;
                try {
                    ExifInterface exif = new ExifInterface(path);
                    int orientation = exif.getAttributeInt(
                            ExifInterface.TAG_ORIENTATION,
                            ExifInterface.ORIENTATION_NORMAL
                    );
                    switch (orientation) {
                        case ExifInterface.ORIENTATION_ROTATE_90:
                            rotationDeg = 90;
                            break;
                        case ExifInterface.ORIENTATION_ROTATE_180:
                            rotationDeg = 180;
                            break;
                        case ExifInterface.ORIENTATION_ROTATE_270:
                            rotationDeg = 270;
                            break;
                        case ExifInterface.ORIENTATION_FLIP_HORIZONTAL:
                            flipX = true;
                            break;
                        case ExifInterface.ORIENTATION_FLIP_VERTICAL:
                            rotationDeg = 180;
                            flipX = true;
                            break;
                        case ExifInterface.ORIENTATION_TRANSPOSE:
                            rotationDeg = 90;
                            flipX = true;
                            break;
                        case ExifInterface.ORIENTATION_TRANSVERSE:
                            rotationDeg = 270;
                            flipX = true;
                            break;
                        default:
                            break;
                    }
                } catch (Exception ignored) {
                }

                int maxDim = Math.max(bmp.getWidth(), bmp.getHeight());
                float scale = maxDim > MAX_PHOTO_DIM ? ((float) MAX_PHOTO_DIM / maxDim) : 1.0f;

                if (rotationDeg != 0 || flipX || scale < 1.0f) {
                    Matrix matrix = new Matrix();
                    if (flipX) matrix.postScale(-1f, 1f);
                    if (scale < 1.0f) matrix.postScale(scale, scale);
                    if (rotationDeg != 0) matrix.postRotate(rotationDeg);
                    Bitmap transformed = Bitmap.createBitmap(
                            bmp, 0, 0, bmp.getWidth(), bmp.getHeight(), matrix, true
                    );
                    if (transformed != bmp) {
                        bmp.recycle();
                        bmp = transformed;
                    }
                }

                // 3. Compress JPEG -> Base64 data URL and send to WebView
                ByteArrayOutputStream baos = new ByteArrayOutputStream();
                bmp.compress(Bitmap.CompressFormat.JPEG, 88, baos);
                bmp.recycle();
                String b64 = Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP);
                final String dataUrlLiteral = JSONObject.quote("data:image/jpeg;base64," + b64);

                runOnUiThread(() -> {
                    if (bridge != null && bridge.getWebView() != null) {
                        bridge.getWebView().evaluateJavascript(
                                "window.__onAndroidPhotoCaptured && window.__onAndroidPhotoCaptured(" + dataUrlLiteral + ");",
                                null
                        );
                    }
                });
            } catch (Exception e) {
                notifyCameraFallback();
            } finally {
                try {
                    photoFile.delete();
                } catch (Exception ignored) {
                }
            }
        });
    }

    public class CameraBridge {
        @JavascriptInterface
        public void takePhoto() {
            runOnUiThread(() -> {
                try {
                    File storageDir = getExternalFilesDir(Environment.DIRECTORY_PICTURES);
                    if (storageDir == null || (!storageDir.exists() && !storageDir.mkdirs())) {
                        storageDir = getCacheDir();
                    }
                    File photoFile = File.createTempFile(
                            "sparkle_capture_" + System.currentTimeMillis() + "_",
                            ".jpg",
                            storageDir
                    );
                    Uri photoUri = FileProvider.getUriForFile(
                            MainActivity.this,
                            getPackageName() + ".fileprovider",
                            photoFile
                    );
                    pendingPhotoPath = photoFile.getAbsolutePath();
                    takePictureLauncher.launch(photoUri);
                } catch (ActivityNotFoundException e) {
                    pendingPhotoPath = null;
                    notifyCameraFallback();
                } catch (Exception e) {
                    pendingPhotoPath = null;
                    notifyCameraFallback();
                }
            });
        }
    }

    public class GalleryBridge {
        @JavascriptInterface
        public boolean saveImage(String dataUrl, String fileName) {
            try {
                if (dataUrl == null || dataUrl.isEmpty()) return false;
                int comma = dataUrl.indexOf(',');
                String base64Part = comma >= 0 ? dataUrl.substring(comma + 1) : dataUrl;
                byte[] bytes = Base64.decode(base64Part, Base64.DEFAULT);
                String safeName = (fileName == null || fileName.isEmpty())
                        ? ("sparkle-art-" + System.currentTimeMillis() + ".png")
                        : fileName;

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                    values.put(
                            MediaStore.Images.Media.RELATIVE_PATH,
                            Environment.DIRECTORY_PICTURES + "/SparkleColoringBook"
                    );
                    values.put(MediaStore.Images.Media.IS_PENDING, 1);

                    ContentResolver resolver = getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) return false;
                    try (OutputStream out = resolver.openOutputStream(uri)) {
                        if (out == null) return false;
                        out.write(bytes);
                    }
                    values.clear();
                    values.put(MediaStore.Images.Media.IS_PENDING, 0);
                    resolver.update(uri, values, null, null);
                    return true;
                } else {
                    File pictures = Environment.getExternalStoragePublicDirectory(
                            Environment.DIRECTORY_PICTURES
                    );
                    File albumDir = new File(pictures, "SparkleColoringBook");
                    if (!albumDir.exists() && !albumDir.mkdirs()) {
                        return false;
                    }
                    File outFile = new File(albumDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(bytes);
                    }
                    MediaScannerConnection.scanFile(
                            MainActivity.this,
                            new String[]{outFile.getAbsolutePath()},
                            new String[]{"image/png"},
                            null
                    );
                    return true;
                }
            } catch (Exception e) {
                return false;
            }
        }
    }

    public class HttpBridge {
        private boolean isAllowedHttpsUrl(String urlStr) {
            if (urlStr == null || !urlStr.toLowerCase(Locale.US).startsWith("https://")) {
                return false;
            }
            try {
                URL url = new URL(urlStr);
                String host = url.getHost();
                if (host == null || host.isEmpty()) return false;
                String lower = host.toLowerCase(Locale.US);
                if (lower.equals("localhost") || lower.endsWith(".local")) return false;
                if (lower.startsWith("127.") || lower.startsWith("10.") || lower.startsWith("192.168.")) return false;
                if (lower.equals("::1") || lower.equals("0.0.0.0")) return false;
                // Block 172.16.0.0 - 172.31.255.255 RFC1918 literals
                String[] parts = lower.split("\\.");
                if (parts.length == 4) {
                    try {
                        int a = Integer.parseInt(parts[0]);
                        int b = Integer.parseInt(parts[1]);
                        if (a == 172 && b >= 16 && b <= 31) return false;
                        if (a == 169 && b == 254) return false;
                    } catch (NumberFormatException ignored) {
                    }
                }
                InetAddress addr = InetAddress.getByName(host);
                if (addr.isLoopbackAddress() || addr.isSiteLocalAddress() || addr.isLinkLocalAddress() || addr.isAnyLocalAddress()) {
                    return false;
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        private void deliver(final String reqId, final JSONObject payload) {
            runOnUiThread(() -> {
                if (bridge != null && bridge.getWebView() != null) {
                    String js = "window.__onAndroidHttpResponse && window.__onAndroidHttpResponse("
                            + JSONObject.quote(reqId) + "," + JSONObject.quote(payload.toString()) + ");";
                    bridge.getWebView().evaluateJavascript(js, null);
                }
            });
        }

        @JavascriptInterface
        public void request(
                final String reqId,
                final String urlStr,
                final String method,
                final String headersJson,
                final String bodyStr
        ) {
            httpExecutor.execute(() -> {
                HttpURLConnection conn = null;
                JSONObject res = new JSONObject();
                try {
                    String upperMethod = method == null ? "GET" : method.trim().toUpperCase(Locale.US);
                    if (!upperMethod.equals("GET") && !upperMethod.equals("POST")) {
                        res.put("ok", false);
                        res.put("status", 0);
                        res.put("error", "Unsupported HTTP method");
                        deliver(reqId, res);
                        return;
                    }
                    if (!isAllowedHttpsUrl(urlStr)) {
                        res.put("ok", false);
                        res.put("status", 0);
                        res.put("error", "Blocked URL — only public https:// endpoints are allowed");
                        deliver(reqId, res);
                        return;
                    }

                    URL url = new URL(urlStr);
                    conn = (HttpURLConnection) url.openConnection();
                    conn.setRequestMethod(upperMethod);
                    conn.setConnectTimeout(20000);
                    conn.setReadTimeout(90000);
                    conn.setInstanceFollowRedirects(true);
                    conn.setUseCaches(false);

                    if (headersJson != null && !headersJson.isEmpty()) {
                        JSONObject hdrs = new JSONObject(headersJson);
                        Iterator<String> keys = hdrs.keys();
                        while (keys.hasNext()) {
                            String k = keys.next();
                            String v = hdrs.optString(k, "");
                            if (!k.isEmpty() && !v.isEmpty()) {
                                conn.setRequestProperty(k, v);
                            }
                        }
                    }

                    if (upperMethod.equals("POST") && bodyStr != null && !bodyStr.isEmpty()) {
                        byte[] postBytes = bodyStr.getBytes(StandardCharsets.UTF_8);
                        conn.setDoOutput(true);
                        conn.setFixedLengthStreamingMode(postBytes.length);
                        try (OutputStream os = conn.getOutputStream()) {
                            os.write(postBytes);
                            os.flush();
                        }
                    }

                    int status = conn.getResponseCode();
                    String contentType = conn.getContentType() != null ? conn.getContentType() : "";
                    InputStream rawStream = status >= 400 ? conn.getErrorStream() : conn.getInputStream();
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    if (rawStream != null) {
                        try (BufferedInputStream bis = new BufferedInputStream(rawStream)) {
                            byte[] buf = new byte[8192];
                            int total = 0;
                            int read;
                            while ((read = bis.read(buf)) != -1) {
                                total += read;
                                if (total > MAX_HTTP_BYTES) {
                                    throw new Exception("Response exceeded 16 MB limit");
                                }
                                baos.write(buf, 0, read);
                            }
                        }
                    }

                    res.put("ok", status >= 200 && status < 300);
                    res.put("status", status);
                    res.put("contentType", contentType);
                    res.put("bodyBase64", Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP));
                    deliver(reqId, res);
                } catch (Exception e) {
                    try {
                        res.put("ok", false);
                        res.put("status", 0);
                        res.put("error", e.getMessage() != null ? e.getMessage() : "Network error");
                    } catch (Exception ignored) {
                    }
                    deliver(reqId, res);
                } finally {
                    if (conn != null) {
                        conn.disconnect();
                    }
                }
            });
        }
    }
}
