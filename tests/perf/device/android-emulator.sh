#!/usr/bin/env bash
# Menyalakan emulator Android dan menyiapkan Chrome beserta chromedriver yang cocok.
# Pemakaian: android-emulator.sh <API> <profil perangkat> [API sumber Chrome]
# Chrome bawaan image lama sudah usang dan Play Store tidak bisa memperbaruinya tanpa akun Google;
# argumen ketiga memasang Chrome bertanda tangan Google dari image sistem yang lebih baru.
set -euo pipefail
api=$1
profile=$2
chrome_from=${3:-}
work=${RUNNER_TEMP:-/tmp}/android
mkdir -p "$work"
export ANDROID_AVD_HOME="$work/avd"
mkdir -p "$ANDROID_AVD_HOME"
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"

image() { echo "system-images;android-$1;google_apis;x86_64"; }

start() {
  echo no | avdmanager create avd --force -n "uji-$1" -k "$(image "$1")" -d "$2" >/dev/null
  emulator -avd "uji-$1" -no-window -no-audio -no-boot-anim -no-snapshot \
    -gpu swiftshader_indirect -memory 4096 -cores 4 > "$work/emulator-$1.txt" 2>&1 &
  sleep 10
  kill -0 $! || { tail -40 "$work/emulator-$1.txt"; return 1; }
  for _ in $(seq 140); do
    [ "$(timeout 10 adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && return 0
    timeout 10 adb reconnect offline >/dev/null 2>&1 || true
    sleep 3
  done
  tail -40 "$work/emulator-$1.txt"
  return 1
}

settle() {
  local pid last='' same=0
  for _ in $(seq 80); do
    pid=$(adb shell pidof system_server 2>/dev/null | tr -d '\r' || true)
    if [ -n "$pid" ] && [ "$pid" = "$last" ] \
      && adb shell service check notification 2>/dev/null | grep -q ': found' \
      && adb shell pm path com.android.chrome 2>/dev/null | grep -q '^package:'; then
      same=$((same + 1))
    else
      same=0
    fi
    [ "$same" -ge 10 ] && return 0
    last=$pid
    sleep 3
  done
  adb logcat -d -b crash 2>/dev/null | tail -40
  echo "::error::Sistem Android tidak kunjung stabil"
  return 1
}

stop() {
  adb emu kill || true
  while adb devices | grep -q '^emulator'; do sleep 2; done
}

chrome_version() {
  adb shell dumpsys package com.android.chrome | tr -d '\r' | sed -n 's/^ *versionName=//p' | head -1
}

(yes || true) | sdkmanager --install emulator platform-tools "$(image "$api")" ${chrome_from:+"$(image "$chrome_from")"} >/dev/null

if [ -n "$chrome_from" ]; then
  start "$chrome_from" pixel_5
  settle
  echo "Chrome di image API $chrome_from: $(chrome_version)"
  adb shell pm list packages -f | tr -d '\r' | grep -iE 'chrome' || true
  i=0
  for path in $(adb shell pm path com.android.chrome | tr -d '\r' | sed 's/^package://'); do
    adb pull "$path" "$work/chrome-$i.apk" >/dev/null
    i=$((i + 1))
  done
  for path in $(adb shell 'find /product /system /data/app -iname "*trichromelibrary*.apk*" ! -iname "*stub*" 2>/dev/null' | tr -d '\r'); do
    adb pull "$path" "$work/library-$i.${path##*.}" >/dev/null
    i=$((i + 1))
  done
  ls -la "$work"
  stop
fi

start "$api" "$profile"
settle
echo "Sistem: $(adb shell getprop ro.build.fingerprint | tr -d '\r')"
echo "Chrome bawaan image: $(chrome_version)"
if [ -n "$chrome_from" ]; then
  for library in "$work"/library-*.gz; do [ -e "$library" ] && gunzip -c "$library" > "${library%.gz}.apk"; done
  for library in "$work"/library-*.apk; do [ -e "$library" ] && adb install -r "$library"; done
  adb install-multiple -r "$work"/chrome-*.apk
fi
settle
version=$(chrome_version)
echo "Chrome yang diuji: $version"

milestone=${version%%.*}
driver=$(curl -sSf "https://googlechromelabs.github.io/chrome-for-testing/latest-versions-per-milestone-with-downloads.json" \
  | jq -r --arg m "$milestone" '.milestones[$m].downloads.chromedriver[]? | select(.platform == "linux64") | .url')
if [ -n "$driver" ]; then
  curl -sSfL -o "$work/chromedriver.zip" "$driver"
  unzip -qoj "$work/chromedriver.zip" -d "$work/chromedriver"
  echo "ANDROID_CHROMEDRIVER=$work/chromedriver/chromedriver" >> "$GITHUB_ENV"
  "$work/chromedriver/chromedriver" --version
else
  echo "::error::Tidak ada chromedriver untuk Chrome $milestone"
  exit 1
fi
echo "$ANDROID_HOME/platform-tools" >> "$GITHUB_PATH"
adb reverse tcp:4173 tcp:4173
adb shell settings put global window_animation_scale 1
echo "CHROME_ANDROID=$version" >> "$GITHUB_ENV"
