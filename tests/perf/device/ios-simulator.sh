#!/usr/bin/env bash
# Memasang runtime iOS bila belum ada, menyalakan simulatornya, dan mengaktifkan safaridriver.
# Pemakaian: ios-simulator.sh <versi iOS> <tipe perangkat>. UDID ditulis ke GITHUB_ENV.
set -euo pipefail
version=$1
device=$2

runtime() {
  xcrun simctl list runtimes -j \
    | jq -r --arg v "$version" '.runtimes[] | select(.isAvailable and .platform == "iOS" and (.version | startswith($v))) | .identifier' \
    | head -1
}

if [ -z "$(runtime)" ]; then
  sudo xcodes runtimes install "iOS $version" 2>&1 | tr '\r' '\n' | grep -v '%' | tail -5
fi
xcrun simctl list runtimes | grep iOS
id=$(runtime)
test -n "$id" || { echo "::error::Runtime iOS $version tidak bisa dipasang di runner ini"; exit 1; }

udid=$(xcrun simctl create "uji-$version" "$device" "$id")
xcrun simctl boot "$udid"
xcrun simctl bootstatus "$udid" -b | tail -2
if [ "${version%%.*}" -lt 18 ]; then
  for key in RemoteInspectorEnabled RemoteAutomationEnabled; do
    xcrun simctl spawn "$udid" defaults write com.apple.webinspectord "$key" -bool true
  done
  xcrun simctl spawn "$udid" defaults write com.apple.mobilesafari AllowRemoteAutomation -bool true
  xcrun simctl shutdown "$udid"
  xcrun simctl boot "$udid"
  xcrun simctl bootstatus "$udid" -b | tail -2
  xcrun simctl launch "$udid" com.apple.mobilesafari
  sleep 20
fi
sudo safaridriver --enable
echo "DEVICE_UDID=$udid" >> "$GITHUB_ENV"
