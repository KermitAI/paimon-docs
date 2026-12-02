# Autoroom

**Staff Help group:** Administrator. Discord and bot checks determine whether you can run each command.

## autoroomset

Configure the AutoRoom cog.

**Syntax:** `.autoroomset`

## autoroomset access

Control access to all AutoRooms.

**Syntax:** `.autoroomset access`

## autoroomset access admin

Allow Admins to join locked/private AutoRooms.

**Syntax:** `.autoroomset access admin`

## autoroomset access bot

Automatically allow bots into AutoRooms.

**Syntax:** `.autoroomset access bot`

## autoroomset access bot add

Allow a bot role into every AutoRoom.

**Syntax:** `.autoroomset access bot add <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## autoroomset access bot remove

Disallow a bot role from joining every AutoRoom.

**Syntax:** `.autoroomset access bot remove <role>`

**Aliases:** `delete`, `del`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## autoroomset access mod

Allow Moderators to join locked/private AutoRooms.

**Syntax:** `.autoroomset access mod`

## autoroomset create

Create an AutoRoom Source.

**Syntax:** `.autoroomset create <source_voice_channel> <dest_category>`

**Aliases:** `enable`, `add`

| Argument | Required | Type |
| --- | --- | --- |
| `source_voice_channel` | Yes | VoiceChannel |
| `dest_category` | Yes | CategoryChannel |

## autoroomset modify

Modify an existing AutoRoom Source.

**Syntax:** `.autoroomset modify`

**Aliases:** `edit`

## autoroomset modify category

Set the category that AutoRooms will be created in.

**Syntax:** `.autoroomset modify category <autoroom_source> <dest_category>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |
| `dest_category` | Yes | CategoryChannel |

## autoroomset modify defaults

Learn how AutoRoom defaults are set.

**Syntax:** `.autoroomset modify defaults`

**Aliases:** `bitrate`, `memberrole`, `other`, `perms`, `users`

## autoroomset modify legacytextchannel

Manage if a legacy text channel should be created as well.

**Syntax:** `.autoroomset modify legacytextchannel`

## autoroomset modify legacytextchannel disable

Disable creating a legacy text channel with the AutoRoom.

**Syntax:** `.autoroomset modify legacytextchannel disable <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify legacytextchannel enable

Enable creating a legacy text channel with the AutoRoom.

**Syntax:** `.autoroomset modify legacytextchannel enable <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify legacytextchannel topic

Manage the legacy text channel topic.

**Syntax:** `.autoroomset modify legacytextchannel topic`

## autoroomset modify legacytextchannel topic disable

Disable setting a legacy text channel topic.

**Syntax:** `.autoroomset modify legacytextchannel topic disable <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify legacytextchannel topic set

Set the legacy text channel topic.

**Syntax:** `.autoroomset modify legacytextchannel topic set <autoroom_source> <topic_text>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |
| `topic_text` | Yes | str |

## autoroomset modify name

Set the default name format of an AutoRoom.

**Syntax:** `.autoroomset modify name`

## autoroomset modify name custom

A custom channel name.

**Syntax:** `.autoroomset modify name custom <autoroom_source> <template>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |
| `template` | Yes | str |

## autoroomset modify name game

The users current playing game, otherwise the username format.

**Syntax:** `.autoroomset modify name game <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify name username

Default format: PhasecoreX's Room.

**Syntax:** `.autoroomset modify name username <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify specialperms

Modify special AutoRoom permissions.

**Syntax:** `.autoroomset modify specialperms`

## autoroomset modify specialperms ownermodify

Allow AutoRoom Owners to have the Manage Channels permission on their AutoRoom.

**Syntax:** `.autoroomset modify specialperms ownermodify <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify specialperms sendmessage

Allow users to send messages in the AutoRoom built in text channel.

**Syntax:** `.autoroomset modify specialperms sendmessage <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify text

Configure sending an introductory message to the AutoRoom text channel.

**Syntax:** `.autoroomset modify text`

## autoroomset modify text disable

Disable sending a message to the newly generated AutoRoom text channel.

**Syntax:** `.autoroomset modify text disable <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify text set

Send a message to the newly generated AutoRoom text channel.

**Syntax:** `.autoroomset modify text set <autoroom_source> <hint_text>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |
| `hint_text` | Yes | str |

## autoroomset modify type

Choose what type of AutoRoom is created.

**Syntax:** `.autoroomset modify type`

## autoroomset modify type locked

Rooms will be visible to all, but not joinable. AutoRoom Owner can allow users in.

**Syntax:** `.autoroomset modify type locked <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify type private

Rooms will be hidden. AutoRoom Owner can allow users in.

**Syntax:** `.autoroomset modify type private <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify type public

Rooms will be open to all. AutoRoom Owner has control over room.

**Syntax:** `.autoroomset modify type public <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset modify type server

Rooms will be open to all, but the server owns the AutoRoom (so they can't be modified).

**Syntax:** `.autoroomset modify type server <autoroom_source>`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset permissions

Check that the bot has all needed permissions.

**Syntax:** `.autoroomset permissions`

**Aliases:** `perms`

## autoroomset remove

Remove an AutoRoom Source.

**Syntax:** `.autoroomset remove <autoroom_source>`

**Aliases:** `disable`, `delete`, `del`

| Argument | Required | Type |
| --- | --- | --- |
| `autoroom_source` | Yes | VoiceChannel |

## autoroomset settings

Display current settings.

**Syntax:** `.autoroomset settings`

