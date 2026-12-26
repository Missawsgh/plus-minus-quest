# Keep WebView JavascriptInterface bridge methods intact under R8 minification
-keepclassmembers class com.kidsmath.plusminusquest.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes *Annotation*
