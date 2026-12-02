# Moderation

**Staff Help group:** Moderator. Discord and bot checks determine whether you can run each command.

## cleanup after

Delete all messages after a specified message.

**Syntax:** `.cleanup after [message_id] [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `message_id` | Yes | Optional |
| `delete_pinned` | No | bool |

## cleanup before

Deletes X messages before the specified message.

**Syntax:** `.cleanup before [message_id] <number> [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `message_id` | Yes | Optional |
| `number` | Yes | Rangeint, 0, None |
| `delete_pinned` | No | bool |

## cleanup between

Delete the messages between Message One and Message Two, providing the messages IDs.

**Syntax:** `.cleanup between <one> <two> [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `one` | Yes | RawMessageIds |
| `two` | Yes | RawMessageIds |
| `delete_pinned` | No | bool |

## cleanup bot

Clean up command messages and messages from the bot in the current channel.

**Syntax:** `.cleanup bot <number> [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `number` | Yes | Rangeint, 0, None |
| `delete_pinned` | No | bool |

## cleanup duplicates

Deletes duplicate messages in the channel from the last X messages and keeps only one copy.

**Syntax:** `.cleanup duplicates [number=50]`

**Aliases:** `spam`

| Argument | Required | Type |
| --- | --- | --- |
| `number` | No | Rangeint, 0, None |

## cleanup messages

Delete the last X messages in the current channel.

**Syntax:** `.cleanup messages <number> [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `number` | Yes | Rangeint, 0, None |
| `delete_pinned` | No | bool |

## cleanup text

Delete the last X messages matching the specified text in the current channel.

**Syntax:** `.cleanup text <text> <number> [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `text` | Yes | str |
| `number` | Yes | Rangeint, 0, None |
| `delete_pinned` | No | bool |

## cleanup user

Delete the last X messages from a specified user in the current channel.

**Syntax:** `.cleanup user <user> <number> [delete_pinned=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | Union |
| `number` | Yes | Rangeint, 0, None |
| `delete_pinned` | No | bool |

## lockdown

Enables lockdown for this server

**Syntax:** `.lockdown <profile>`

| Argument | Required | Type |
| --- | --- | --- |
| `profile` | Yes | str |

## lockdownset

Settings for lockdown

**Syntax:** `.lockdownset`

## lockdownset listprofiles

List all lockdown profiles for the guild.

**Syntax:** `.lockdownset listprofiles`

## modnote

Create a note for a user. This user cannot be a bot.

**Syntax:** `.modnote <user> <note>`

**Aliases:** `mnote`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | NonBotMember |
| `note` | Yes | str |

## modnote edit

Edit a note on a user. This user cannot be a bot.

**Syntax:** `.modnote edit <user> <index> <note>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | NonBotStrict |
| `index` | Yes | PositiveInt |
| `note` | Yes | str |

## modnote list

List the notes on a certain user.

**Syntax:** `.modnote list <user>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | NonBotStrict |

## modnote listall

List all the members with notes in this guild

**Syntax:** `.modnote listall`

## modnote remove

Remove a note from a user. This user cannot be a bot.

**Syntax:** `.modnote remove <user> <index>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | NonBotStrict |
| `index` | Yes | PositiveInt |

## tag add

Add a tag with TagScript.

**Syntax:** `.tag add <tag_name> <tagscript>`

**Aliases:** `create`, `+`

| Argument | Required | Type |
| --- | --- | --- |
| `tag_name` | Yes | &lt;tags.converters.TagName object at 0x7052fb644cd0&gt; |
| `tagscript` | Yes | TagScriptConverter |

## tag alias

        Add an alias for a tag.

**Syntax:** `.tag alias <tag> <alias>`

| Argument | Required | Type |
| --- | --- | --- |
| `tag` | Yes | &lt;tags.converters.TagConverter object at 0x7052fb689f50&gt; |
| `alias` | Yes | TagName |

## tag append

Add text to a tag's TagScript.

**Syntax:** `.tag append <tag> <tagscript>`

| Argument | Required | Type |
| --- | --- | --- |
| `tag` | Yes | &lt;tags.converters.TagConverter object at 0x7052fb689f50&gt; |
| `tagscript` | Yes | TagScriptConverter |

## tag edit

Edit a tag's TagScript.

**Syntax:** `.tag edit <tag> <tagscript>`

**Aliases:** `e`

| Argument | Required | Type |
| --- | --- | --- |
| `tag` | Yes | &lt;tags.converters.TagConverter object at 0x7052fb689f50&gt; |
| `tagscript` | Yes | TagScriptConverter |

## tag pastebin

Add a tag with a Pastebin link.

**Syntax:** `.tag pastebin <tag_name> <link>`

**Aliases:** `++`

| Argument | Required | Type |
| --- | --- | --- |
| `tag_name` | Yes | &lt;tags.converters.TagName object at 0x70531330d3d0&gt; |
| `link` | Yes | PastebinConverter |

## tag remove

Permanently delete a tag.

**Syntax:** `.tag remove <tag>`

**Aliases:** `delete`, `-`

| Argument | Required | Type |
| --- | --- | --- |
| `tag` | Yes | &lt;tags.converters.TagConverter object at 0x7052fb689f50&gt; |

## tag unalias

Remove an alias for a tag.

**Syntax:** `.tag unalias <tag> <alias>`

| Argument | Required | Type |
| --- | --- | --- |
| `tag` | Yes | &lt;tags.converters.TagConverter object at 0x7052fb689f50&gt; |
| `alias` | Yes | &lt;tags.converters.TagName object at 0x7052fb6aec50&gt; |

## unlockdown

Ends the lockdown for this server

**Syntax:** `.unlockdown`

