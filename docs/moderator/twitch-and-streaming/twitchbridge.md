# TwitchBridge

**Permission category:** Moderator · Twitch and streaming

Declared access is based on exported command checks. Server settings, role hierarchy and additional runtime rules may restrict access.

## tstream

Moderator controls for this server's Twitch title/category/tags/language.

**Syntax:** `.tstream`

**Context:** Server only.

## tstream category

Show/set a game or category by name or Twitch ID.

**Syntax:** `.tstream category [category]`

**Aliases:** `game`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `category` | No | str | — |

## tstream language

Show/set a supported two-letter stream language.

**Syntax:** `.tstream language [language]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `language` | No | str | — |

## tstream tags

Show/set tags, or use clear to remove them.

**Syntax:** `.tstream tags [tags]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `tags` | No | str | — |

## tstream title

Show the title, or set it when text is provided.

**Syntax:** `.tstream title [title]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `title` | No | str | — |

## twitchstreak

No description supplied by the command registry.

**Syntax:** `.twitchstreak`

**Context:** Server only.

## twitchstreak add

No description supplied by the command registry.

**Syntax:** `.twitchstreak add <username> <value>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `username` | Yes | str | — |
| `value` | Yes | int | — |

## twitchstreak breakonmiss

No description supplied by the command registry.

**Syntax:** `.twitchstreak breakonmiss <enabled>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `enabled` | Yes | bool | — |

## twitchstreak enabled

No description supplied by the command registry.

**Syntax:** `.twitchstreak enabled <enabled>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `enabled` | Yes | bool | — |

## twitchstreak forget

No description supplied by the command registry.

**Syntax:** `.twitchstreak forget <username>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `username` | Yes | str | — |

## twitchstreak greeting

Enable a separate first-message-per-stream streak greeting.

**Syntax:** `.twitchstreak greeting <enabled>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `enabled` | Yes | bool | — |

## twitchstreak message

View the streak response template, or replace it with new text.

**Syntax:** `.twitchstreak message [message]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | No | str | — |

## twitchstreak set

No description supplied by the command registry.

**Syntax:** `.twitchstreak set <username> <value>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `username` | Yes | str | — |
| `value` | Yes | int | — |

## twitchstreak status

No description supplied by the command registry.

**Syntax:** `.twitchstreak status`

**Context:** Server only.

## twitchstreak view

No description supplied by the command registry.

**Syntax:** `.twitchstreak view <username>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `username` | Yes | str | — |

## twitchtimer

No description supplied by the command registry.

**Syntax:** `.twitchtimer`

**Context:** Server only.

## twitchtimer add

No description supplied by the command registry.

**Syntax:** `.twitchtimer add <name> <seconds> <message>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `seconds` | Yes | int | — |
| `message` | Yes | str | — |

## twitchtimer edit

Edit an interval and optionally its message without resetting timer flags.

**Syntax:** `.twitchtimer edit <name> <seconds> [message]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `seconds` | Yes | int | — |
| `message` | No | str | — |

## twitchtimer enabled

No description supplied by the command registry.

**Syntax:** `.twitchtimer enabled <name> <enabled>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `enabled` | Yes | bool | — |

## twitchtimer interval

Change only an existing timer's interval in seconds.

**Syntax:** `.twitchtimer interval <name> <seconds>`

**Aliases:** `time`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `seconds` | Yes | int | — |

## twitchtimer list

No description supplied by the command registry.

**Syntax:** `.twitchtimer list`

**Context:** Server only.

## twitchtimer liveonly

No description supplied by the command registry.

**Syntax:** `.twitchtimer liveonly <name> <enabled>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `enabled` | Yes | bool | — |

## twitchtimer message

Change only an existing timer's message.

**Syntax:** `.twitchtimer message <name> <message>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `message` | Yes | str | — |

## twitchtimer perstream

Run once at the saved offset from each stream's actual start time.

**Syntax:** `.twitchtimer perstream <name> <enabled>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |
| `enabled` | Yes | bool | — |

## twitchtimer remove

No description supplied by the command registry.

**Syntax:** `.twitchtimer remove <name>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |

## twitchtimer view

No description supplied by the command registry.

**Syntax:** `.twitchtimer view <name>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Yes | str | — |

