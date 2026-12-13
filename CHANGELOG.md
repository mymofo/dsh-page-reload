# 更新日志

## 1.0.3 — 2026-12-14
- 修复语言：`inject` 补 `locale`，改用 `ctx.locale`，注册字典改为 `register(NS, { zh, en })`，并用 `bind(NS)` 取文案。
- 悬停提示与 `aria-label` 现在跟随 DSH 当前语言（中文环境显示中文）。

## 1.0.2 — 2026-12-13
- 上架插件市场：补 `dsh.bundle` 与 `cordis.patch.yml`，加图标与截图（含悬停 tooltip 实拍）。
- README 增截图段。

## 1.0.1 — 2026-12-13
- 修复：客户端模块 id 与包名对齐（`dsh-page-reload`），修正 bundle 后按钮消失的问题。

## 1.0.0 — 2026-12-12
- 首个版本：会话标题栏刷新键（搜索左边），点击整页重载。
