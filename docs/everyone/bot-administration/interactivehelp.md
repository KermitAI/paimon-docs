# InteractiveHelp

**Permission category:** Member · Bot administration

## helpmenu

Edit and publish the bot-wide help menu.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu`

## helpmenu assign

Assign a command to a category and set its minimum help access.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu assign <category_id> <group> <command_name>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `category_id` | Yes | str | — | — |
| `group` | Yes | str | — | — |
| `command_name` | Yes | str | — | — |

## helpmenu category

Add a category or change its label and pinned state.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu category <category_id> <pinned> <label>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `category_id` | Yes | str | — | — |
| `pinned` | Yes | bool | — | — |
| `label` | Yes | str | — | — |

## helpmenu colour

Set the draft accent colour.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu colour <colour>`

**Aliases:** `color`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `colour` | Yes | str | — | — |

## helpmenu export

Send the published menu or draft as an editable JSON file by DM.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu export [source=published]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `source` | No | str | "published" | — |

## helpmenu import

Validate an attached JSON file and save it as a draft.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu import`

## helpmenu intro

Set or clear the draft introduction.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu intro [intro]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `intro` | No | str | "" | — |

## helpmenu migrate

Stage a legacy server menu as the global draft.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu migrate [source=published]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `source` | No | str | "published" | — |

## helpmenu preview

Review the draft home screen in a DM.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu preview`

## helpmenu publish

Make the current draft live.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu publish`

## helpmenu rollback

Restore the previous published menu.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu rollback`

## helpmenu title

Set the draft title.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.helpmenu title <title>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | Yes | str | — | — |

