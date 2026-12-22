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

## Microphone diagnostics

The embedded Element Call preview and active call show a device selector and input meter. Element Call stores the input preference. The meter samples the preview or published microphone track locally without opening another capture device. Five seconds below the quiet threshold displays a warning. The meter indicates local input only. A default entry can point to the same hardware as a named device.

The build checks the pinned Element Call bundle and both integration points. When updating upstream, check preview, input switching, mute, call teardown and the active audio track before releasing.

## Ubuntu 独立房间窗口

双击已加入的房间，或从房间菜单选择“在独立窗口打开”。再次打开同一房间时激活已有窗口。窗口右上可置顶，Ctrl+W 可关闭当前子窗口。单击立即导航，不等待双击。双击时主界面也会切到该房间。若要保留主界面当前房间，可从菜单打开独立窗口。普通文本草稿按房间区分主界面和独立窗口。

子窗口使用主界面的 React 上下文与 Matrix 客户端。退出账号或重载主界面会清理子窗口。位置和大小记录在当前 profile 的 room-windows.json 中，键由账号和房间 ID 的组合生成摘要。仅为主窗口一次性申请的空白窗口开放创建权限，禁止子窗口另开网页和导航。

构建需匹配 verify.cjs 固定的桌面资源和前端资源。打包时检查前端补丁定位，升级上游后重新核对窗口、输入法、上传确认、弹窗和快捷键。使用独立图形测试目录运行 room-test.cjs，工作目录下须有 stage/element-pro 和 runs/，用 Node 24 启动。测试为每轮创建独立 profile，使用模拟服务器和合成房间，禁止用生产 profile。仍需实测加密房间、语音通话及多屏窗口管理器行为。

## 房间人设

在设置 → 房间人设中启用或关闭，修改后保存并从托盘退出重启。默认按账号本地部分或昵称包含 agent 匹配，忽略大小写，跳过自己。每行一条规则，含冒号时检查完整账号，带 * 或 ? 时匹配整串。关闭简化可保留状态符号和模型版本。

主窗口和独立窗口的消息、引用、通知与内置通话共用 persona.js。没有房间图片时使用名称占位。设置存在本地，身份和消息数据保持原样。显示名可重复，核对身份请查看 Matrix ID。
