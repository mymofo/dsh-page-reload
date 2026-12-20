# 更新日志 / Changelog

> 约定：每个版本都必须列出全部改动；发版时把改动并入新版本号，文档 / 图标 / 截图这类修复也照记。

## 1.0.6 — 2026-12-20
- 版本与兼容性：包版本升到 1.0.6；`engines.dsh` 从无上限的 `>=0.3.0-rc.1` 收紧为 `^0.3.0-rc.4`，并声明测试脚本与开发依赖；新增 `.gitattributes`，统一文本文件为 LF。
- 文案与风险提示：README、`docs/DETAIL.md`、中英文 locale 市场和插件包描述统一改准。删去“从磁盘重扫”“不丢会话”“桌面端没有刷新键”等超出实现或不准确的承诺，明确只重载 Client、不重启 Host 或 Host 侧插件，未提交输入与未持久化附件可能丢失。
- 点击行为：移除 220ms 假等待、转圈状态、旋转动画与 `setTimeout`；点击立即调用 `window.location.reload()`。用时间戳合并一秒内的极快重复点击，不保留定时器；同步重载报错时写入 `[dsh-page-reload]` 控制台日志并允许重试。
- 无障碍：新增随语言切换的 `aria-description`，由辅助技术读出重载范围和丢失风险；保留原生按钮、主题焦点环；删除旋转动画并在 `prefers-reduced-motion: reduce` 下关闭悬停颜色过渡；图标 SVG 明确隐藏。
- 清理与维护：删除 `fallbackTranslate`、重复的 `locale.bind` 包装、`wide` 透传和冗余的 `ctx.get` 兜底，改用 DSH 槽位自带的 locale 席位；补回归测试与开发说明。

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
