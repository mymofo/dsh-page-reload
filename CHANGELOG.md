# 更新日志 / Changelog

> 约定：每个版本都必须列出全部改动；发版时把改动并入新版本号，文档 / 图标 / 截图这类修复也照记。

## 1.0.5 — 2026-12-14
- 文档：README 的「更新日志 / Changelog」补齐 1.0.4，npm 包同步最新 README 与 CHANGELOG。

## 1.0.4 — 2026-12-14
- 补齐 npm 包内容：`files` 增加 `screenshots.json`、`assets/`（README 截图）与 `CHANGELOG.md`（README 链接目标）。

## 1.0.3 — 2026-12-14
- 修复语言：`inject` 补 `locale`，改用 `ctx.locale`，注册字典改为 `register(NS, { zh, en })`，并用 `bind(NS)` 取文案。
- 悬停提示与 `aria-label` 现在跟随 DSH 当前语言（中文环境显示中文）。

## 1.0.2 — 2026-12-13
- 上架插件市场：`dsh.bundle`、图标、截图。

## 1.0.1 — 2026-12-13
- 客户端模块 id 与包名对齐，修 bundle 后按钮消失。

## 1.0.0 — 2026-12-13
- 首个版本：会话标题栏刷新按钮（搜索左边），点击 `window.location.reload()`。
