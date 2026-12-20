# Refresh button

This plugin adds a reload button to the Session header's utility cluster, at the right end of the title bar (first icon of that group, before search and panel buttons). It is a visible shortcut for reloading the Client; it is not a process manager or a Host restart button.

## What it does

- Clicking calls `window.location.reload()` synchronously. There is no fake spinner, artificial delay, `setTimeout`, or pending indicator.
- Reload attempts within one second are coalesced, which prevents a rapid double-click from scheduling duplicate reloads. The cooldown is a timestamp, not a timer. If `reload()` throws synchronously, the error is logged with the `[dsh-page-reload]` prefix and the next click may retry.
- The browser reloads the Client and reconnects to the Host. Front-end state such as the session list, workspaces and settings is fetched from the Host again. Saved session history is not deleted by the reload.
- The control uses the native `button` element and the surrounding DSH theme tokens for its label, hover and `:focus-visible` outline.
- The plugin registers under the session header utilities slot once per open Session. Its styles are bundled with the component.
- Labels use the DSH framework locale seat (`locale: 'dsh-page-reload'`). The dictionaries include Chinese (`zh`) and English (`en`): both `title`/`aria-label` and a longer risk description are localized. Other languages follow DSH's normal locale fallback.
- `prefers-reduced-motion: reduce` removes the short hover color transition. There is no spinner or keyframe animation to disable.
- Removing or disabling the bundle removes the button. The plugin does not modify DSH's built-in files or register Host-side services.

## Scope and risks

- **Client only.** A reload does not restart the Host process. Host-side plugin installation, upgrades, enablement, configuration or other Host-process changes still require whatever restart or reload action DSH documents for that change.
- **Transient state can be lost.** Unsent composer text, attachments that were never persisted, open menus, and other in-page state can disappear when the document reloads. Save or send important work first.
- **Saved sessions are separate.** Session history already persisted by the Host is not erased merely because this button reloads the page. This is narrower than promising that no session data or in-progress work can ever be lost.
- **No universal shortcut claim.** Whether a particular DSH build binds `F5` or `Ctrl+R` varies. This plugin supplies an explicit button in the Session header and does not claim the desktop shell universally lacks refresh shortcuts.
- **Compatibility is declared, not all-version support.** The package declares DSH `^0.3.0-rc.4` and Node.js `>=20`. It relies on the `conversation.session.header.utilities` slot, the `slots` and `locale` services, and a renderer that supplies `t` for a registered `locale` namespace.

## Development and verification

Run `npm install` and `npm test` from the plugin directory. The zero-build CommonJS test harness loads the browser module through its real module-loader wrapper, renders it with React 18 into jsdom, and checks the DSH slot and locale integration seams. It is a unit/regression suite, not a screenshot or full DSH end-to-end test. Released screenshots remain the visual reference for the button and its theme-aware styling.
