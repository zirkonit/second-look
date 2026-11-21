#!/bin/zsh
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

DERIVED_DATA_PATH="$ROOT_DIR/apps/client/ios/App/.derived-data"
APP_PATH="$DERIVED_DATA_PATH/Build/Products/Debug-iphonesimulator/App.app"
BUNDLE_ID="app.secondlook.capture"

echo "Syncing Capacitor iOS project..."
corepack pnpm ios:sync

echo "Selecting simulator..."
DEVICE_UDID="$(
  xcrun simctl list devices available | \
    awk -F'[()]' '
      /iPhone 17/ && /Shutdown|Booted/ { print $2; exit }
      /iPhone/ && /Shutdown|Booted/ && first == "" { first = $2 }
      END { if (first != "") print first }
    '
)"

if [[ -z "${DEVICE_UDID}" ]]; then
  echo "No available iPhone simulator found." >&2
  exit 1
fi

echo "Building App scheme for simulator ${DEVICE_UDID}..."
xcodebuild \
  -workspace "$ROOT_DIR/apps/client/ios/App/App.xcworkspace" \
  -scheme App \
  -configuration Debug \
  -destination "id=${DEVICE_UDID}" \
  -derivedDataPath "$DERIVED_DATA_PATH" \
  CODE_SIGNING_ALLOWED=NO \
  build

echo "Booting simulator ${DEVICE_UDID}..."
xcrun simctl boot "${DEVICE_UDID}" >/dev/null 2>&1 || true
xcrun simctl bootstatus "${DEVICE_UDID}" -b

if [[ ! -d "${APP_PATH}" ]]; then
  echo "Built app not found at ${APP_PATH}" >&2
  exit 1
fi

echo "Installing app..."
xcrun simctl install "${DEVICE_UDID}" "${APP_PATH}"

echo "Launching app..."
xcrun simctl launch "${DEVICE_UDID}" "${BUNDLE_ID}"
