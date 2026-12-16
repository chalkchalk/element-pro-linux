# Element Pro for Linux

Independent Ubuntu customization of Element Desktop. Math is protected before Markdown parsing and rendered locally with KaTeX.

## Ubuntu x86-64

Requires the official Element Desktop 1.12.32 package under /opt/Element, Node 24 and npm. The desktop and web archives are pinned by SHA-256.

    npm ci
    ./ubuntu.sh build
    .linux/stage/element-pro --profile-dir "$PWD/.linux/test-profile"
    ./ubuntu.sh install

Run the preview in your GNOME desktop session and quit it before installing. The build runs the renderer tests. Installation is per user under ~/.local/opt/element-pro and creates the Element Pro application menu entry. The official client stays installed. Sign in separately. The installer refuses to overwrite an existing installation. Quit Pro and move its program directory aside before upgrading. Keep the profile and encryption recovery information private. This custom build needs manual security updates.

The customization is GPL-3.0-only. See LICENSE. Upstream [Element Desktop](https://github.com/element-hq/element-desktop) and [Element Web](https://github.com/element-hq/element-web) and third-party components retain their own licenses. No upstream app binaries are distributed here.
