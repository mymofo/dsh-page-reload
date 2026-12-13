# Refresh button

The desktop app ships no refresh entry: `F5` and `Ctrl+R` are unbound in the main window, and the application menu only registers the developer-tools shortcut. When a session was deleted on disk, the open window keeps showing it until the page itself reloads.

This plugin adds one button in the Session header's utility cluster, at the right
end of the title bar (first icon of that group, before the search and panel
buttons).

## What it does

- Click: shows a spinning arrow for a moment, then calls `window.location.reload()`.
- The reload re-boots the Client: the session list, workspaces, and settings are fetched again, exactly like pressing `F5` in a browser tab pointed at the same host.
- The button follows the theme (inherits the surrounding label and hover colors) and sits in the same 28px icon rhythm as its neighbours.
- It is Session-scoped: it appears once a Session is open, because that is where
  the header utilities live.
- Localized title: Chinese for the `zh` locale, English otherwise.

## Limitations

- Reloading drops in-page transient state (open menus, unsent composer attachments that were never persisted).
- A reload does not restart the Host; it only reloads the Client. Changes that need a new Host process (an installed plugin's Host half, for example) still need an app restart.
- Nothing else in DSH is modified; removing this bundle removes the button.
