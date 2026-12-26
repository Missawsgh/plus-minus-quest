#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="${ROOT_DIR}/dist"
KEYSTORE="${ROOT_DIR}/kidsmath-release.keystore"
KEY_ALIAS="plusminusquest"
KEY_PASS="plusminus123"
APKSIGNER="${ANDROID_HOME:-/opt/android-sdk}/build-tools/35.0.0/apksigner"

echo "==> 1. Generating launcher icons..."
python3 "${ROOT_DIR}/generate_icons.py"

if [[ ! -f "${KEYSTORE}" ]]; then
  echo "==> 2. Generating signing keystore..."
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

echo "==> 3. Building signed Release AAB & APK with Gradle (SDK 36 + Play Billing 9.2.1)..."
mkdir -p "${DIST_DIR}"
gradle -p "${ROOT_DIR}/android" :app:bundleRelease :app:assembleRelease --no-daemon

AAB_OUT="${ROOT_DIR}/android/app/build/outputs/bundle/release/app-release.aab"
APK_OUT="${ROOT_DIR}/android/app/build/outputs/apk/release/app-release.apk"

cp "${AAB_OUT}" "${DIST_DIR}/PlusMinusQuest.aab"
cp "${APK_OUT}" "${DIST_DIR}/PlusMinusQuest.apk"
cp "${APK_OUT}" "/home/antigravity/PlusMinusQuest.apk"
cp "${AAB_OUT}" "/home/antigravity/PlusMinusQuest.aab"

echo "==> 4. Verifying APK & AAB signatures..."
"${APKSIGNER}" verify --verbose "${DIST_DIR}/PlusMinusQuest.apk"
jarsigner -verify "${DIST_DIR}/PlusMinusQuest.aab"

echo ""
echo "SUCCESS! Google Play Release AAB & Direct APK built:"
ls -lh "${DIST_DIR}/PlusMinusQuest.aab" "${DIST_DIR}/PlusMinusQuest.apk"
