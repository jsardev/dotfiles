# Rex

Rex reads one Lua file per account: `~/.config/rex/init.lua`. This directory is
symlinked there by dotbot (`default.conf.yaml`), so every change lands in this
repository.

## Layout

- `init.lua` loads the rest. Rex runs `require` against this directory.
- `keys.lua` holds keybindings.
- `projects.lua` holds the `open_project` action and the `cmd+p` binding target.
- `plugins/init.lua` lists plugin modules. A plugin is a Lua file in
  `plugins/`; add its name to the list to load it.

## Reloading

Rex does not watch the file. After editing, run:

```sh
rex config check
rex config reload
```

`rex config check` reads `~/.config/rex/init.lua`, validates it and prints the
bindings, actions and settings it found. Pass a path to check a rewrite before
it is linked.

## New machine

`./install` recreates the symlink:

```
~/.config/rex -> ~/dotfiles/src/rex
```

Rex itself is not in Homebrew; install the app from
https://www.superlogical.com/rex and the CLI comes with it.
