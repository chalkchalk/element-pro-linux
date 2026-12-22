#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
dest="$HOME/.local/opt/element-pro"
case "${1:-build}" in
build)
  mkdir -p .linux
  cp persona.js room-windows.js room-main.mjs room-preload.cjs build.cjs desktop.cjs test.cjs verify.cjs microphone.js pro.js .linux/
  cd .linux
  if [[ ! -e node_modules ]];then ln -s ../node_modules;fi
  for archive in app.asar webapp.asar;do ln -sfn "/opt/Element/resources/$archive" "$archive";done
  node verify.cjs
  node build.cjs
  node desktop.cjs
  node test.cjs
  mkdir -p stage
  cp -a /opt/Element/. stage/
  mv stage/element-desktop stage/element-pro
  cp release/*.asar stage/resources/
  ;;
install)
  test ! -e "$dest" || { echo "Installation already exists";exit 1; }
  mkdir -p "$HOME/.local/opt" "$HOME/.local/share/applications"
  cp -a .linux/stage "$dest"
  cat > "$HOME/.local/share/applications/element-pro.desktop" <<DESKTOP
[Desktop Entry]
Type=Application
Name=Element Pro
Exec="$dest/element-pro" --class=element-pro %u
Icon=$dest/resources/build/icon.png
StartupWMClass=element-pro
Categories=Network;InstantMessaging;
MimeType=x-scheme-handler/io.element.pro;x-scheme-handler/element-pro;
DESKTOP
  ;;
*) exit 2;;
esac
