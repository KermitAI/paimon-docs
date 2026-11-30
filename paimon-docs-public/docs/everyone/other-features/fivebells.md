# fivebells

**Permission category:** Member · Other features

## fivebells

No description supplied by the command registry.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells`

**Aliases:** `fb`, `bells`

## fivebells addfeed

Adds an RSS feed and assigns it to a Discord channel.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells addfeed <rss_url> <channel>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `rss_url` | Yes | str | — | — |
| `channel` | Yes | TextChannel | — | — |

## fivebells forcepost

Forces a post from the specified RSS feed by index.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells forcepost <index>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `index` | Yes | int | — | — |

## fivebells listfeeds

Lists all stored RSS feeds and their assigned channels.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells listfeeds`

## fivebells removefeed

Removes a tracked RSS feed by its index.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells removefeed <index>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `index` | Yes | int | — | — |

## fivebells setcolor

Sets the embed color for posts.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells setcolor <color>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `color` | Yes | Colour | — | — |

## fivebells setinterval

Sets how often the bot fetches new RSS updates (in minutes).

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells setinterval <minutes>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `minutes` | Yes | int | — | — |

## fivebells setrole

Sets a role to tag when posting RSS updates.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.fivebells setrole <role>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `role` | Yes | Role | — | — |

