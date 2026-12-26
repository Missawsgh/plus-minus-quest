#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_MAIN="${ROOT_DIR}/android/app/src/main"
BUILD_DIR="${ROOT_DIR}/build"
DIST_DIR="${ROOT_DIR}/dist"

ANDROID_SDK="${ANDROID_HOME:-/opt/android-sdk}"
BUILD_TOOLS="${ANDROID_SDK}/build-tools/35.0.0"
PLATFORM_JAR="${ANDROID_SDK}/platforms/android-35/android.jar"

AAPT2="${BUILD_TOOLS}/aapt2"
D8="${BUILD_TOOLS}/d8"
ZIPALIGN="${BUILD_TOOLS}/zipalign"
APKSIGNER="${BUILD_TOOLS}/apksigner"

KEYSTORE="${ROOT_DIR}/kidsmath-release.keystore"
KEY_ALIAS="plusminusquest"
KEY_PASS="plusminus123"

echo "==> 1. Generating launcher icons..."
python3 "${ROOT_DIR}/generate_icons.py"

rm -rf "${BUILD_DIR}"
mkdir -p "${BUILD_DIR}/res_compiled" "${BUILD_DIR}/gen" "${BUILD_DIR}/classes" "${BUILD_DIR}/dex" "${DIST_DIR}"

echo "==> 2. Compiling Android resources with aapt2..."
"${AAPT2}" compile --dir "${APP_MAIN}/res" -o "${BUILD_DIR}/res_compiled/resources.zip"

echo "==> 3. Linking resources, manifest, and assets..."
"${AAPT2}" link \
  -I "${PLATFORM_JAR}" \
  --manifest "${APP_MAIN}/AndroidManifest.xml" \
  -A "${APP_MAIN}/assets" \
  --java "${BUILD_DIR}/gen" \
  -o "${BUILD_DIR}/unaligned.apk" \
  "${BUILD_DIR}/res_compiled/resources.zip"

echo "==> 4. Compiling Java sources..."
javac --release 11 \
  -classpath "${PLATFORM_JAR}" \
  -d "${BUILD_DIR}/classes" \
  "${APP_MAIN}/java/com/kidsmath/plusminusquest/MainActivity.java" \
  "${BUILD_DIR}/gen/com/kidsmath/plusminusquest/R.java"

echo "==> 5. Converting bytecode to DEX with d8..."
CLASS_FILES=()
while IFS= read -r -d '' f; do
  CLASS_FILES+=("$f")
done < <(find "${BUILD_DIR}/classes" -name '*.class' -print0)

"${D8}" \
  --min-api 24 \
  --lib "${PLATFORM_JAR}" \
  --output "${BUILD_DIR}/dex" \
  "${CLASS_FILES[@]}"

echo "==> 6. Adding classes.dex to APK..."
(cd "${BUILD_DIR}/dex" && zip -q -u "${BUILD_DIR}/unaligned.apk" classes.dex)

echo "==> 7. Aligning APK with zipalign..."
"${ZIPALIGN}" -f -p 4 "${BUILD_DIR}/unaligned.apk" "${BUILD_DIR}/aligned.apk"

if [[ ! -f "${KEYSTORE}" ]]; then
  echo "==> 8. Generating signing keystore..."
  keytool -genkeypair -v \
    -keystore "${KEYSTORE}" \
    -alias "${KEY_ALIAS}" \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -storepass "${KEY_PASS}" \
    -keypass "${KEY_PASS}" \
    -dname "CN=PlusMinusQuest, OU=KidsMath, O=Family, L=Local, S=Local, C=US"
fi

echo "==> 9. Signing APK with apksigner..."
FINAL_APK="${DIST_DIR}/PlusMinusQuest.apk"
"${APKSIGNER}" sign \
  --ks "${KEYSTORE}" \
  --ks-key-alias "${KEY_ALIAS}" \
  --ks-pass "pass:${KEY_PASS}" \
  --key-pass "pass:${KEY_PASS}" \
  --out "${FINAL_APK}" \
  "${BUILD_DIR}/aligned.apk"

echo "==> 10. Verifying APK signature..."
"${APKSIGNER}" verify --verbose "${FINAL_APK}"

cp "${FINAL_APK}" "/home/antigravity/PlusMinusQuest.apk"

echo ""
echo "SUCCESS! Signed APK built at:"
echo "  - ${FINAL_APK}"
echo "  - /home/antigravity/PlusMinusQuest.apk"
ls -lh "${FINAL_APK}"
