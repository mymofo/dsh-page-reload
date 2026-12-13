# dsh-page-reload

桌面端没有刷新入口？这个插件在**会话标题栏**最右侧的图标组里加一个「↻ 刷新」按钮：点一下 `window.location.reload()`，会话列表、工作区、插件状态全部从磁盘重扫一遍。

A tiny plugin for DeepSeek Harness that puts a **↻ Refresh** button in the session header. Clicking it reloads the whole UI so session lists and workspace state are re-scanned from disk.

## 截图

![刷新按钮在标题栏](docs/images/header.png)

## 为什么需要

DSH 桌面端没有「刷新页面」菜单，F5 / Ctrl+R 也没有绑定：插件或会话状态改完，界面往往要等下一次自然重绘才更新。原生重启又要关整个应用（会断掉正在跑的 Host 会话）。这个按钮只重载界面、不动 Host 进程，几秒完成。

## 行为

- 位置：`conversation.session.header.utilities` 槽位，`order: -20`，排在搜索、会话面板、任务图标左侧。
- 点击后按钮短暂置灰（220ms，防连点）再执行 `window.location.reload()`。
- 尊重 `prefers-reduced-motion`。
- 工具提示：「刷新页面（重新加载界面与会话列表）」。
- 中英双语（`locale/zh.json` / `locale/en.json`）。
- Host 半是空的（`apply()` 不做事）：纯客户端装饰，不需要任何 Host 能力。

## 安装

```
plugin_manager install_bundle dsh-page-reload
```

或手动：`npm i dsh-page-reload` 后在 profile 的 `cordis.patch.yml` 加

```yaml
- insert:
    - id: dsh-page-reload
      name: dsh-page-reload
      config: {}
```

安装后在「设置 → 插件」里能看到「刷新按钮」，可随时禁用。

## 卸载

```
plugin_manager remove_bundle dsh-page-reload
```

## 兼容性

- 需要 DSH `>= 0.3.0-rc.1`（`conversation.session.header.utilities` 槽位从 0.3 起提供）。
- 只在有会话的页面显示；空白「新会话」页没有那排图标，按钮也不在。

## 更新日志

### 最新变更

- **1.0.3**（2026-12-14）悬停提示跟随应用语言（修 `locale` 注入与字典注册），中文环境显示中文。
- **1.0.2**（2026-12-13）上架插件市场：`dsh.bundle`、图标、截图（含悬停实拍）。
- **1.0.1**（2026-12-13）客户端 id 与包名对齐，修 bundle 后按钮消失。

完整历史见 [CHANGELOG.md](CHANGELOG.md) 与 [Releases](https://github.com/mymofo/dsh-page-reload/releases)。

## License

MIT


## 截图 / Screenshots

会话标题栏最左侧那枚刷新键，就在搜索图标的左边。

![screenshot](assets/screenshot-1.png)
![screenshot](assets/screenshot-2.png)
