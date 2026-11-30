# Permissions

**Permission category:** Member · Bot administration

## permissions

Command permission management tools.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.permissions`

## permissions canrun

Check if a user can run a command.  This will take the current context into account, such as the server and text channel.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.permissions canrun <user> <command>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `user` | Yes | Member | — | — |
| `command` | Yes | str | — | — |

## permissions explain

Explain how permissions works.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.permissions explain`

