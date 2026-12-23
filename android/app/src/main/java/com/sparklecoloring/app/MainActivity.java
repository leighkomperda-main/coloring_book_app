package com.sparklecoloring.app;

import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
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
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    private static final String STATE_PENDING_PHOTO_PATH = "pending_photo_path";
    private static final int MAX_PHOTO_DIM = 1600;

    private ActivityResultLauncher<Uri> takePictureLauncher;
    private String pendingPhotoPath = null;
    private final ExecutorService cameraExecutor = Executors.newSingleThreadExecutor();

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
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            applyImmersiveFullscreen();
        }
    }

    private void applyImmersiveFullscreen() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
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
}
