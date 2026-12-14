# dsh-page-reload

在 DSH 会话标题栏加一个「↻ 刷新」（搜索左边）：点一下重载界面，会话与插件状态从磁盘重扫。

One click to reload the DSH UI: sessions and plugin state are re-read from disk.

![标题栏里的刷新键 · the button](assets/screenshot-1.png)
![悬停提示 · tooltip](assets/screenshot-2.png)

## 更新日志 / Changelog

- **1.0.5**（12-14）README 更新日志补齐到 1.0.4
- **1.0.4**（12-14）npm 包补齐 `screenshots.json`、`assets/` 与 `CHANGELOG.md`
- **1.0.3**（12-14）悬停提示跟随应用语言
- **1.0.2**（12-13）上架插件市场：`dsh.bundle`、图标、截图
- **1.0.1**（12-13）客户端模块 id 与包名对齐，修 bundle 后按钮消失

*1.0.5 — README changelog synced through 1.0.4. 1.0.4 — npm package now includes screenshots.json, assets/ and CHANGELOG.md. 1.0.3 — tooltip follows the app language. 1.0.2 — marketplace listing. 1.0.1 — client module id matches the package name, fixing a missing button.*

[完整日志 / Full changelog →](CHANGELOG.md)

## 为什么需要 / Why it exists

浏览器有刷新键，桌面端没有。改了插件、换了主题、连接卡住时只能关掉应用再开——十秒起步。这个插件把那个键补回来。

Browsers have a reload button; the desktop app doesn't. After changing a plugin or a theme, or when the connection stalls, the only option is restarting the app. This puts the button back.

## 行为 / Behaviour

- 位置：会话标题栏右侧图标组，搜索左边。
- 动作：`window.location.reload()`。
- 不丢会话：会话在服务端，重载后自动恢复。
- 文案跟随语言：中文「刷新页面（重新加载界面与会话列表）」，英文「Reload the page…」。
- 纯前端，不改宿主代码；需要 DSH 0.3.x 的 `conversation.session.header.utilities` 槽位。

*Sits in the session header icon row, left of search. Reloads the page, keeps sessions (they live on the server), follows the app language, and touches no host code.*

## 安装 / 卸载 · Install / Remove

左侧栏「插件市场」搜 `dsh-page-reload`；在「插件 → 已安装」里可禁用或移除，无残留文件。

*Search `dsh-page-reload` in the plugin marketplace; disable or remove it under Plugins → Installed.*

## 开发 / Development

```bash
git clone https://github.com/mymofo/dsh-page-reload
# 改 client.js 刷页面即可，改 index.js 需重启 DSH
```

## License

MIT · [@mymofo](https://github.com/mymofo)
