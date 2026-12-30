package com.kidsmath.plusminusquest;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener, PurchasesUpdatedListener {

    public static final String PRODUCT_ID_FULL_UNLOCK = "full_family_unlock";
    private static final String BILLING_PREFS = "kbq_billing_prefs";
    private static final String KEY_FULL_UNLOCKED = "full_family_unlocked";
    private static final String PRIVACY_POLICY_URL = "https://missawsgh.github.io/plus-minus-quest/privacy.html";

    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private volatile float ttsRate = 0.94f;
    private volatile float ttsPitch = 1.03f;
    private final Map<String, String> preferredVoiceByLang = new HashMap<>();
    private final Map<String, Voice> bestVoiceCache = new HashMap<>();
    private OnBackInvokedCallback backCallback;

    private BillingClient billingClient;
    private volatile boolean billingReady = false;
    private volatile ProductDetails unlockProductDetails = null;
    private volatile String formattedPrice = "$2.99";

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Keep screen awake while kids are solving questions or taking timed exams
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Initialize native offline Text-to-Speech (supports EN, AR, FR)
        tts = new TextToSpeech(this, this);

        // Initialize Google Play Billing Library (v9.2.1) for one-time Full Family Unlock
        initBillingClient();

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#E0F2FE"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#E0F2FE"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                notifyWebBilling(isUnlockedCached(), billingReady ? "READY" : "INIT", formattedPrice);
            }
        });
        webView.addJavascriptInterface(new AndroidBridge(this), "AndroidBridge");

        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));

        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()
                );
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            } else {
                @SuppressWarnings("deprecation")
                int l = insets.getSystemWindowInsetLeft();
                @SuppressWarnings("deprecation")
                int t = insets.getSystemWindowInsetTop();
                @SuppressWarnings("deprecation")
                int r = insets.getSystemWindowInsetRight();
                @SuppressWarnings("deprecation")
                int b = insets.getSystemWindowInsetBottom();
                v.setPadding(l, t, r, b);
            }
            return insets;
        });

        setContentView(root);
        webView.loadUrl("file:///android_asset/index.html");

        // Modern predictive back handling for Android 13+ (API 33+)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            backCallback = this::dispatchBackToWeb;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, backCallback
            );
        }
    }

    private SharedPreferences getBillingPrefs() {
        return getSharedPreferences(BILLING_PREFS, Context.MODE_PRIVATE);
    }

    private boolean isUnlockedCached() {
        return getBillingPrefs().getBoolean(KEY_FULL_UNLOCKED, false);
    }

    private void setUnlockedCached(boolean unlocked) {
        getBillingPrefs().edit().putBoolean(KEY_FULL_UNLOCKED, unlocked).apply();
    }

    private void initBillingClient() {
        try {
            billingClient = BillingClient.newBuilder(this)
                    .setListener(this)
                    .enablePendingPurchases(
                            PendingPurchasesParams.newBuilder()
                                    .enableOneTimeProducts()
                                    .build()
                    )
                    .build();
            connectBilling(null);
        } catch (Exception ignored) {
            billingReady = false;
        }
    }

    private void connectBilling(@Nullable Runnable onConnected) {
        if (billingClient == null) return;
        if (billingClient.isReady()) {
            billingReady = true;
            if (onConnected != null) onConnected.run();
            return;
        }
        try {
            billingClient.startConnection(new BillingClientStateListener() {
                @Override
                public void onBillingSetupFinished(@NonNull BillingResult billingResult) {
                    if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                        billingReady = true;
                        queryUnlockProduct();
                        queryExistingPurchases(false);
                        if (onConnected != null) onConnected.run();
                    } else {
                        billingReady = false;
                        notifyWebBilling(isUnlockedCached(), "UNAVAILABLE", formattedPrice);
                    }
                }

                @Override
                public void onBillingServiceDisconnected() {
                    billingReady = false;
                }
            });
        } catch (Exception ignored) {
            billingReady = false;
        }
    }

    private void queryUnlockProduct() {
        if (billingClient == null || !billingClient.isReady()) return;
        QueryProductDetailsParams.Product product = QueryProductDetailsParams.Product.newBuilder()
                .setProductId(PRODUCT_ID_FULL_UNLOCK)
                .setProductType(BillingClient.ProductType.INAPP)
                .build();
        QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(product))
                .build();
        billingClient.queryProductDetailsAsync(params, (billingResult, queryResult) -> {
            if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && queryResult != null) {
                List<ProductDetails> detailsList = queryResult.getProductDetailsList();
                if (detailsList != null && !detailsList.isEmpty()) {
                    unlockProductDetails = detailsList.get(0);
                    ProductDetails.OneTimePurchaseOfferDetails offer = unlockProductDetails.getOneTimePurchaseOfferDetails();
                    if (offer != null && offer.getFormattedPrice() != null) {
                        formattedPrice = offer.getFormattedPrice();
                    }
                    notifyWebBilling(isUnlockedCached(), "READY", formattedPrice);
                }
            }
        });
    }

    private void queryExistingPurchases(boolean userRequestedRestore) {
        if (billingClient == null || !billingClient.isReady()) {
            if (userRequestedRestore) {
                notifyWebBilling(isUnlockedCached(), "UNAVAILABLE", formattedPrice);
            }
            return;
        }
        QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP)
                .build();
        billingClient.queryPurchasesAsync(params, (billingResult, purchases) -> {
            if (billingResult.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                if (userRequestedRestore) {
                    notifyWebBilling(isUnlockedCached(), "ERROR", formattedPrice);
                }
                return;
            }
            boolean owned = false;
            if (purchases != null) {
                for (Purchase purchase : purchases) {
                    if (purchase.getProducts().contains(PRODUCT_ID_FULL_UNLOCK)
                            && purchase.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                        owned = true;
                        acknowledgeIfNeeded(purchase);
                    }
                }
            }
            if (owned) {
                setUnlockedCached(true);
                notifyWebBilling(true, userRequestedRestore ? "RESTORED" : "OWNED", formattedPrice);
            } else if (userRequestedRestore) {
                notifyWebBilling(isUnlockedCached(), "NO_PURCHASE", formattedPrice);
            }
        });
    }

    private void acknowledgeIfNeeded(Purchase purchase) {
        if (billingClient == null || purchase.isAcknowledged()) return;
        AcknowledgePurchaseParams ackParams = AcknowledgePurchaseParams.newBuilder()
                .setPurchaseToken(purchase.getPurchaseToken())
                .build();
        billingClient.acknowledgePurchase(ackParams, billingResult -> {
            // Purchase acknowledged with Google Play so it is never auto-refunded
        });
    }

    @Override
    public void onPurchasesUpdated(@NonNull BillingResult billingResult, @Nullable List<Purchase> purchases) {
        int code = billingResult.getResponseCode();
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            for (Purchase purchase : purchases) {
                if (purchase.getProducts().contains(PRODUCT_ID_FULL_UNLOCK)) {
                    if (purchase.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                        setUnlockedCached(true);
                        acknowledgeIfNeeded(purchase);
                        notifyWebBilling(true, "PURCHASED", formattedPrice);
                    } else if (purchase.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                        notifyWebBilling(isUnlockedCached(), "PENDING", formattedPrice);
                    }
                }
            }
        } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
            notifyWebBilling(isUnlockedCached(), "CANCELED", formattedPrice);
        } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            setUnlockedCached(true);
            queryExistingPurchases(true);
        } else {
            notifyWebBilling(isUnlockedCached(), "ERROR", formattedPrice);
        }
    }

    private void notifyWebBilling(boolean unlocked, String status, String price) {
        if (webView == null) return;
        runOnUiThread(() -> {
            if (webView == null) return;
            String js = "if(window.onBillingUpdate){window.onBillingUpdate("
                    + unlocked + ","
                    + JSONObject.quote(status != null ? status : "") + ","
                    + JSONObject.quote(price != null ? price : "$2.99")
                    + ");}";
            webView.evaluateJavascript(js, null);
        });
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS) {
            ttsReady = true;
            bestVoiceCache.clear();
            if (tts != null) {
                tts.setSpeechRate(ttsRate);
                tts.setPitch(ttsPitch);
            }
        }
    }

    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network active = cm.getActiveNetwork();
            if (active == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(active);
            return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Exception ignored) {
            return false;
        }
    }

    private int scoreAndroidVoice(Voice v, String lang, boolean online) {
        if (v == null || v.getLocale() == null) return -1000;
        String vLang = v.getLocale().getLanguage();
        if (!lang.equalsIgnoreCase(vLang)) return -1000;
        Set<String> feats = v.getFeatures();
        if (feats != null && feats.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) return -1000;
        if (v.isNetworkConnectionRequired() && !online) return -500;

        int score = 0;
        int q = v.getQuality();
        if (q >= Voice.QUALITY_VERY_HIGH) score += 50;
        else if (q >= Voice.QUALITY_HIGH) score += 34;
        else if (q >= Voice.QUALITY_NORMAL) score += 16;
        else if (q >= Voice.QUALITY_LOW) score -= 12;
        else score -= 30;

        String name = v.getName() != null ? v.getName().toLowerCase(Locale.ROOT) : "";
        String country = v.getLocale().getCountry() != null ? v.getLocale().getCountry().toUpperCase(Locale.ROOT) : "";

        // Prefer clear standard regional accents
        if ("en".equals(lang) && ("US".equals(country) || "GB".equals(country))) score += 14;
        else if ("fr".equals(lang) && "FR".equals(country)) score += 14;
        else if ("ar".equals(lang) && ("SA".equals(country) || "EG".equals(country) || "XA".equals(country) || country.isEmpty())) score += 14;

        // Prefer Google Neural / WaveNet / HD / Studio voices over older concatenative engines
        if (name.contains("studio") || name.contains("neural") || name.contains("wavenet") || name.contains("hd")) score += 26;
        if (name.contains("-network") && online) score += 20;
        if (name.contains("-x-")) score += 14; // Google Speech Services high-fidelity voices
        if (name.contains("-local") && !online) score += 12;
        if (name.contains("espeak") || name.contains("pico") || name.contains("compact")) score -= 35;
        return score;
    }

    private Voice pickBestVoiceForLang(String langCode) {
        if (tts == null) return null;
        String lang = "ar".equalsIgnoreCase(langCode) ? "ar" : ("fr".equalsIgnoreCase(langCode) ? "fr" : "en");
        boolean online = isNetworkAvailable();
        try {
            Set<Voice> voices = tts.getVoices();
            if (voices == null || voices.isEmpty()) return null;

            String preferredName = preferredVoiceByLang.get(lang);
            if (preferredName != null && !preferredName.isEmpty()) {
                for (Voice v : voices) {
                    if (preferredName.equals(v.getName())) {
                        if (!v.isNetworkConnectionRequired() || online) return v;
                    }
                }
            }

            String cacheKey = lang + "_" + (online ? "on" : "off");
            Voice cached = bestVoiceCache.get(cacheKey);
            if (cached != null) return cached;

            Voice best = null;
            int bestScore = -900;
            for (Voice v : voices) {
                int s = scoreAndroidVoice(v, lang, online);
                if (s > bestScore) {
                    bestScore = s;
                    best = v;
                }
            }
            if (best != null) bestVoiceCache.put(cacheKey, best);
            return best;
        } catch (Exception ignored) {
            return null;
        }
    }

    private void dispatchBackToWeb() {
        if (webView != null) {
            webView.evaluateJavascript(
                    "window.handleAndroidBack ? window.handleAndroidBack() : false",
                    result -> {
                        if (!"true".equals(result)) {
                            finish();
                        }
                    }
            );
        } else {
            finish();
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        dispatchBackToWeb();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (billingClient != null && billingClient.isReady()) {
            queryExistingPurchases(false);
        }
    }

    @Override
    protected void onPause() {
        if (tts != null) {
            tts.stop();
        }
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && backCallback != null) {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backCallback);
        }
        if (billingClient != null) {
            billingClient.endConnection();
            billingClient = null;
        }
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private class AndroidBridge {
        private final Context context;

        AndroidBridge(Context context) {
            this.context = context.getApplicationContext();
        }

        @JavascriptInterface
        public boolean isFullUnlocked() {
            return isUnlockedCached();
        }

        @JavascriptInterface
        public String getUnlockPrice() {
            return formattedPrice;
        }

        @JavascriptInterface
        public void purchaseFullUnlock() {
            runOnUiThread(() -> {
                if (isUnlockedCached()) {
                    notifyWebBilling(true, "OWNED", formattedPrice);
                    return;
                }
                Runnable launch = () -> {
                    if (billingClient == null || !billingClient.isReady()) {
                        notifyWebBilling(false, "UNAVAILABLE", formattedPrice);
                        return;
                    }
                    if (unlockProductDetails == null) {
                        queryUnlockProduct();
                        notifyWebBilling(false, "NOT_CONFIGURED", formattedPrice);
                        return;
                    }
                    BillingFlowParams.ProductDetailsParams pdParams =
                            BillingFlowParams.ProductDetailsParams.newBuilder()
                                    .setProductDetails(unlockProductDetails)
                                    .build();
                    BillingFlowParams flowParams = BillingFlowParams.newBuilder()
                            .setProductDetailsParamsList(Collections.singletonList(pdParams))
                            .build();
                    billingClient.launchBillingFlow(MainActivity.this, flowParams);
                };
                if (billingClient != null && billingClient.isReady()) {
                    launch.run();
                } else {
                    connectBilling(launch);
                }
            });
        }

        @JavascriptInterface
        public void restorePurchases() {
            runOnUiThread(() -> {
                if (billingClient != null && billingClient.isReady()) {
                    queryExistingPurchases(true);
                } else {
                    connectBilling(() -> queryExistingPurchases(true));
                }
            });
        }

        @JavascriptInterface
        public void openPrivacyPolicy() {
            runOnUiThread(() -> {
                try {
                    Intent browserIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(PRIVACY_POLICY_URL));
                    MainActivity.this.startActivity(browserIntent);
                } catch (Exception ignored) {
                    // Ignore if no browser available
                }
            });
        }

        @JavascriptInterface
        public void openOfficialSource(String url) {
            if (url == null) return;
            final String trimmed = url.trim();
            if (!trimmed.startsWith("https://")) return;
            runOnUiThread(() -> {
                try {
                    Uri uri = Uri.parse(trimmed);
                    String host = uri.getHost();
                    if (host == null) return;
                    String h = host.toLowerCase(Locale.ROOT);
                    boolean allowed = h.endsWith("education.gov.tn")
                            || h.endsWith("edu.gov.qa")
                            || h.endsWith("moe.gov.sa")
                            || h.endsWith("moe.gov.eg")
                            || h.endsWith("men.gov.ma")
                            || h.endsWith("education.gov.dz")
                            || h.endsWith("education.gouv.fr")
                            || h.equals("www.gov.uk") || h.equals("gov.uk")
                            || h.endsWith("thecorestandards.org")
                            || h.endsWith("nextgenscience.org");
                    if (!allowed) return;
                    Intent browserIntent = new Intent(Intent.ACTION_VIEW, uri);
                    MainActivity.this.startActivity(browserIntent);
                } catch (Exception ignored) {
                    // Ignore if no browser available
                }
            });
        }

        @JavascriptInterface
        public void vibrate(int durationMs) {
            int clamped = Math.max(5, Math.min(durationMs, 80));
            try {
                Vibrator vibrator;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    VibratorManager vm = (VibratorManager) context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                    vibrator = vm != null ? vm.getDefaultVibrator() : null;
                } else {
                    @SuppressWarnings("deprecation")
                    Vibrator v = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
                    vibrator = v;
                }
                if (vibrator == null || !vibrator.hasVibrator()) return;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    vibrator.vibrate(VibrationEffect.createOneShot(clamped, VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    @SuppressWarnings("deprecation")
                    int d = clamped;
                    vibrator.vibrate(d);
                }
            } catch (SecurityException ignored) {
                // Ignore if device restricts vibration
            }
        }

        @JavascriptInterface
        public void speak(String text, String langCode) {
            if (!ttsReady || tts == null || text == null || text.trim().isEmpty()) return;
            runOnUiThread(() -> {
                if (tts == null) return;
                try {
                    String lang = "ar".equalsIgnoreCase(langCode) ? "ar" : ("fr".equalsIgnoreCase(langCode) ? "fr" : "en");
                    Voice best = pickBestVoiceForLang(lang);
                    if (best != null) {
                        tts.setVoice(best);
                    } else {
                        Locale loc = Locale.US;
                        if ("ar".equals(lang)) loc = new Locale("ar", "SA");
                        else if ("fr".equals(lang)) loc = Locale.FRANCE;
                        tts.setLanguage(loc);
                    }
                    tts.setSpeechRate(Math.max(0.6f, Math.min(1.4f, ttsRate)));
                    float pitchToUse = "ar".equals(lang) ? Math.min(ttsPitch, 1.01f) : ttsPitch;
                    tts.setPitch(Math.max(0.75f, Math.min(1.3f, pitchToUse)));
                    tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "kbq_" + System.currentTimeMillis());
                } catch (Exception ignored) {
                    // Fallback gracefully
                }
            });
        }

        @JavascriptInterface
        public void setTtsPrefs(float rate, float pitch, String langCode, String voiceName) {
            ttsRate = Math.max(0.65f, Math.min(1.35f, rate));
            ttsPitch = Math.max(0.8f, Math.min(1.25f, pitch));
            if (langCode != null && !langCode.isEmpty()) {
                String lang = "ar".equalsIgnoreCase(langCode) ? "ar" : ("fr".equalsIgnoreCase(langCode) ? "fr" : "en");
                if (voiceName == null || voiceName.trim().isEmpty() || "auto".equalsIgnoreCase(voiceName)) {
                    preferredVoiceByLang.remove(lang);
                } else {
                    preferredVoiceByLang.put(lang, voiceName.trim());
                }
            }
            bestVoiceCache.clear();
        }

        @JavascriptInterface
        public String listTtsVoices(String langCode) {
            JSONArray out = new JSONArray();
            if (!ttsReady || tts == null) return out.toString();
            String lang = "ar".equalsIgnoreCase(langCode) ? "ar" : ("fr".equalsIgnoreCase(langCode) ? "fr" : "en");
            boolean online = isNetworkAvailable();
            try {
                Set<Voice> voices = tts.getVoices();
                if (voices == null) return out.toString();
                List<Voice> matches = new ArrayList<>();
                for (Voice v : voices) {
                    if (scoreAndroidVoice(v, lang, online) > -400) matches.add(v);
                }
                Collections.sort(matches, (a, b) -> Integer.compare(
                        scoreAndroidVoice(b, lang, online),
                        scoreAndroidVoice(a, lang, online)
                ));
                int max = Math.min(matches.size(), 12);
                for (int i = 0; i < max; i++) {
                    Voice v = matches.get(i);
                    JSONObject o = new JSONObject();
                    String qTag = v.getQuality() >= Voice.QUALITY_VERY_HIGH ? "HD+"
                            : (v.getQuality() >= Voice.QUALITY_HIGH ? "HD" : "Std");
                    String netTag = v.isNetworkConnectionRequired() ? " · Neural" : " · Offline";
                    String region = v.getLocale().getDisplayCountry(Locale.ENGLISH);
                    String nice = (region != null && !region.isEmpty() ? region : lang.toUpperCase(Locale.ROOT))
                            + " (" + qTag + netTag + ")";
                    o.put("name", v.getName());
                    o.put("label", nice);
                    out.put(o);
                }
            } catch (Exception ignored) {
                // Return empty list if voices cannot be enumerated
            }
            return out.toString();
        }

        @JavascriptInterface
        public void openTtsSettings() {
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent("com.android.settings.TTS_SETTINGS");
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    MainActivity.this.startActivity(intent);
                } catch (Exception e) {
                    try {
                        Intent fallback = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
                        fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        MainActivity.this.startActivity(fallback);
                    } catch (Exception ignored) {
                        // Device blocks settings launch
                    }
                }
            });
        }

        @JavascriptInterface
        public void stopSpeak() {
            if (tts != null) {
                runOnUiThread(() -> {
                    if (tts != null) tts.stop();
                });
            }
        }

        @JavascriptInterface
        public void shareText(String title, String text) {
            if (text == null || text.trim().isEmpty()) return;
            runOnUiThread(() -> {
                try {
                    Intent sendIntent = new Intent(Intent.ACTION_SEND);
                    sendIntent.setType("text/plain");
                    sendIntent.putExtra(Intent.EXTRA_SUBJECT, title != null ? title : "Kids Brain Quest");
                    sendIntent.putExtra(Intent.EXTRA_TEXT, text);
                    Intent chooser = Intent.createChooser(sendIntent, title != null ? title : "Share");
                    MainActivity.this.startActivity(chooser);
                } catch (Exception ignored) {
                    // Ignore if no share handler available
                }
            });
        }
    }
}
