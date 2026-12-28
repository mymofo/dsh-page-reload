# dsh-page-reload

在 DSH 会话标题栏加一个「↻ 刷新」快捷入口（搜索左边）：点击后重新加载当前前端界面并重新连接 Host，重新拉取会话列表、工作区、设置等前端状态。**不会重启 Host，也不会重新加载 Host 侧插件；未提交的输入或未持久化的附件可能丢失。**

A reload shortcut in the DSH session header (left of search). Clicking reloads the current Client, reconnects to the Host, and fetches front-end state such as sessions, workspaces and settings again. **It does not restart the Host or reload host-side plugins. Unsent input and unpersisted attachments may be lost.**

![标题栏里的刷新键 · the button](assets/screenshot-1.png)
![悬停提示 · tooltip](assets/screenshot-2.png)

## 更新日志 / Changelog

- **1.0.7**（12-28）兼容 DSH `0.4.x`：`engines.dsh` 放宽为 `>=0.3.0-rc.4 <0.5.0-0`，覆盖 `0.4.0-rc.1`、整个 `0.4.x` 与正式版 `0.4.0`，保留原兼容下限，不包含 `0.5.x`；在真实 `0.4.0-rc.1` 宿主中完成入口与重载回归，功能不变。
- **1.0.6**（12-20）文案与风险提示改准；点击改为同步重载，移除假等待、转圈和定时器；补充无障碍描述与减少动效支持；收紧版本范围；清理死代码，补回归测试与换行规范。
- **1.0.5**（12-14）README 更新日志补齐到 1.0.4
- **1.0.4**（12-14）npm 包补齐 `screenshots.json`、`assets/` 与 `CHANGELOG.md`
- **1.0.3**（12-14）悬停提示跟随应用语言
- **1.0.2**（12-13）上架插件市场：`dsh.bundle`、图标、截图
- **1.0.1**（12-13）客户端模块 id 与包名对齐，修 bundle 后按钮消失

*1.0.6 — accurate scope and risk copy; synchronous reload without fake delay, spinner or timers; accessible description and reduced-motion support; tighter version range; dead-code cleanup, regression tests and line-ending rules. Earlier releases are listed above and in the full changelog.*

[完整日志 / Full changelog →](CHANGELOG.md)

## 为什么需要 / Why it exists

DSH 是长时间运行的桌面工作台。改了纯前端的外观或插件、想重新拉取界面状态，或者视图连接卡住时，重新加载当前页面通常比退出再打开整个应用更轻便。它只治前端这一层：Host 侧的变化仍需按 DSH 的正常方式重启。不同版本和平台对 `F5` / `Ctrl+R` 的绑定可能不同，这个插件提供一个明确的可见入口。

DSH is a long-running desktop workspace. After a front-end-only plugin or theme change, or when the view connection stalls, reloading the page is lighter than quitting and reopening the whole app. It only refreshes the Client layer; Host-side changes still need the normal restart path for your DSH version. `F5` / `Ctrl+R` bindings vary by version and platform, so this plugin provides an explicit visible entry.

## 行为 / Behaviour

- **位置**：会话标题栏右侧图标组，搜索左边；只在打开会话后出现。
- **动作**：点击立即调用 `window.location.reload()`，不播放假转圈、不人为等待。极快连点会合并为一次；若浏览器同步拒绝重载，会在控制台记录错误并允许再次尝试。
- **范围**：重载的是前端 Client。已由 Host 保存的会话记录不会被前端重载删除，但当前页的临时状态会消失；Host 进程和 Host 侧插件继续运行。
- **风险**：未提交的输入、未持久化的附件和未保存的界面临时状态可能丢失。重载前请先发送消息或保存重要内容。
- **无障碍**：原生 `button`，悬停提示与 `aria-label` 跟随 DSH 语言，`aria-description` 说明范围与丢失风险；保留主题焦点环，并在 `prefers-reduced-motion: reduce` 下关闭悬停颜色过渡。
- **兼容性**：纯前端插件，不修改 DSH 内置文件或 Host 代码。要求 DSH `>=0.3.0-rc.4 <0.5.0-0`、Node.js `>=20`；已回归 `0.4.0-rc.1`，声明覆盖整个 `0.4.x` 与正式版 `0.4.0`。

## 安装 / 卸载 · Install / Remove

左侧栏「插件市场」搜 `dsh-page-reload`；在「插件 → 已安装」里可禁用或移除，也可以直接卸载这个 bundle。安装、升级或移除 Host 侧 bundle 后，是否需要重启 DSH 以 DSH 的插件管理提示为准。

*Search `dsh-page-reload` in the plugin marketplace; disable or remove it under Plugins → Installed, or uninstall the bundle. Follow DSH's plugin-manager instructions if a Host-side change requires an app restart.*

## 开发 / Development

```bash
npm install
npm test
```

测试使用 Node 内置测试运行器、jsdom 和 React，覆盖语言席位注册、中英文标签与风险描述、同步重载、极快连点合并、同步失败后重试、卸载后无悬挂定时器、减少动效、字体图标隐藏、版本声明、文档口径和换行规范。

修改 `client.js` 后重新加载页面即可验证前端行为；修改 `index.js`（Host 半部）则需要重启 DSH。

## License

MIT · [@mymofo](https://github.com/mymofo)
