# Stream Alerts

**Staff Help group:** Moderator. Discord and bot checks determine whether you can run each command.

## streamalert

Manage automated stream alerts.

**Syntax:** `.streamalert`

## streamalert list

List all active stream alerts in this server.

**Syntax:** `.streamalert list`

## streamalert picarto

Toggle alerts in this channel for a Picarto stream.

**Syntax:** `.streamalert picarto <channel_name> [discord_channel=<this channel>]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_name` | Yes | str |
| `discord_channel` | No | Union |

## streamalert stop

Disable all stream alerts in this channel or server.

**Syntax:** `.streamalert stop [disable_all=No]`

| Argument | Required | Type |
| --- | --- | --- |
| `_all` | No | bool |

## streamalert twitch

Manage Twitch stream notifications.

**Syntax:** `.streamalert twitch <channel_name> [discord_channel=<this channel>]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_name` | Yes | str |
| `discord_channel` | No | Union |

## streamalert twitch channel

Toggle alerts in this or the given channel for a Twitch stream.

**Syntax:** `.streamalert twitch channel <channel_name> [discord_channel=<this channel>]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_name` | Yes | str |
| `discord_channel` | No | Union |

## streamalert youtube

Toggle alerts in this channel for a YouTube stream.

**Syntax:** `.streamalert youtube <channel_name_or_id> [discord_channel=<this channel>]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_name_or_id` | Yes | str |
| `discord_channel` | No | Union |

## streamset

Manage stream alert settings.

**Syntax:** `.streamset`

## streamset autodelete

Toggle alert deletion for when streams go offline.

**Syntax:** `.streamset autodelete <on_off>`

| Argument | Required | Type |
| --- | --- | --- |
| `on_off` | Yes | bool |

## streamset ignorereruns

Toggle excluding rerun streams from alerts.

**Syntax:** `.streamset ignorereruns`

## streamset ignoreschedule

Toggle excluding YouTube streams schedules from alerts.

**Syntax:** `.streamset ignoreschedule`

## streamset mention

Manage mention settings for stream alerts.

**Syntax:** `.streamset mention`

## streamset mention all

Toggle the `@​everyone` mention.

**Syntax:** `.streamset mention all`

**Aliases:** `everyone`

## streamset mention online

Toggle the `@​here` mention.

**Syntax:** `.streamset mention online`

**Aliases:** `here`

## streamset mention role

Toggle a role mention.

**Syntax:** `.streamset mention role <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## streamset message

Manage custom messages for stream alerts.

**Syntax:** `.streamset message`

## streamset message clear

Reset the stream alert messages in this server.

**Syntax:** `.streamset message clear`

## streamset message mention

Set stream alert message when mentions are enabled.

**Syntax:** `.streamset message mention <message>`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | str |

## streamset message nomention

Set stream alert message when mentions are disabled.

**Syntax:** `.streamset message nomention <message>`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | str |

## streamset usebuttons

Toggle whether to use buttons for stream alerts.

**Syntax:** `.streamset usebuttons`

