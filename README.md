# dsh-page-reload

在 DSH 会话标题栏加一个「↻ 刷新」按钮（搜索左边）：点一下重载整个界面，会话列表、工作区、插件状态从磁盘重扫一遍，不用关掉应用再开。

A tiny plugin that adds a refresh button to the DSH session header. One click reloads the UI so sessions, workspace and plugin state are re-scanned from disk.

## 更新日志

- **1.0.3**（2026-12-14）悬停提示跟随应用语言（补 `locale` 注入、修正字典注册签名）。
- **1.0.2**（2026-12-13）上架插件市场：`dsh.bundle`、图标、截图（含悬停实拍）。
- **1.0.1**（2026-12-13）客户端模块 id 与包名对齐，修 bundle 后按钮消失。

完整历史见 [CHANGELOG.md](CHANGELOG.md) 与 [Releases](https://github.com/mymofo/dsh-page-reload/releases)。

## 截图

![标题栏里的刷新键](assets/screenshot-1.png)
![悬停提示](assets/screenshot-2.png)

## 为什么需要

浏览器有刷新键，DSH 桌面端没有。改了插件、换了主题、连接卡住时，只能关掉应用再开——十秒起步，还会丢掉当前窗口位置。这个插件把那个键补回来。

## 行为

- 位置：会话标题栏右侧图标组，搜索图标左边。
- 动作：`window.location.reload()`，整页重载。
- 不丢会话：会话存在服务端，重载后列表与当前会话都会恢复。
- 提示语言：跟随 DSH 当前语言（中文环境显示「刷新页面（重新加载界面与会话列表）」）。

## 安装

左侧栏「插件市场」搜 `dsh-page-reload`，或 `dsh plugin add dsh-page-reload`；装好后在「插件 → 已安装」里可随时禁用。

## 卸载

「插件 → 已安装」里禁用或移除即可，无残留文件。

## 兼容性

- 需要 DSH 0.3.x（使用 `conversation.session.header.utilities` 槽位）。
- 纯前端插件，不改宿主代码。

## License

MIT
