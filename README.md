# dsh-page-reload

在 DSH 会话标题栏加一个「↻ 刷新」（搜索左边）：点一下重载界面，会话与插件状态从磁盘重扫，不用关掉应用。

One click to reload the DSH UI — sessions, workspace and plugin state are re-read from disk.

![标题栏里的刷新键](assets/screenshot-1.png)
![悬停提示](assets/screenshot-2.png)

## 更新日志

- **1.0.3**（12-14）悬停提示跟随应用语言
- **1.0.2**（12-13）上架插件市场：`dsh.bundle`、图标、截图
- **1.0.1**（12-13）客户端模块 id 与包名对齐，修 bundle 后按钮消失

[完整日志 →](CHANGELOG.md)

## 为什么需要

浏览器有刷新键，桌面端没有。改了插件、换了主题、连接卡住时只能关掉应用再开——十秒起步。这个插件把那个键补回来：一次点击，界面和连接状态一起重来。

## 行为

- 位置：会话标题栏右侧图标组，搜索左边。
- 动作：`window.location.reload()`。
- 不丢会话：会话在服务端，重载后自动恢复。
- 文案跟随语言：中文「刷新页面（重新加载界面与会话列表）」，英文「Reload the page…」。
- 纯前端，不改宿主代码；需要 DSH 0.3.x 的 `conversation.session.header.utilities` 槽位。

## 安装 / 卸载

左侧栏「插件市场」搜 `dsh-page-reload`；在「插件 → 已安装」里可禁用或移除，无残留文件。

## 开发

```bash
git clone https://github.com/mymofo/dsh-page-reload
# 改 client.js 刷页面即可，改 index.js 需重启 DSH
```

## License

MIT · [@mymofo](https://github.com/mymofo)
