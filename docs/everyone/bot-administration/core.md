# Core

**Permission category:** Member · Bot administration

## contact

Sends a message to the owner.  This is limited to one message every 60 seconds per person.  **Example:** - `[p]contact Help! The bot has become sentient!`  **Arguments:** - `[message]` - The message to send to the owner.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.contact <message>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `message` | Yes | str | — | — |

## embedset

Commands for toggling embeds on or off.  This setting determines whether or not to use embeds as a response to a command (for commands that support it). The default is to use embeds.  The embed settings are checked until the first True/False in this order:  - In guild context:   1. Channel override - `[p]embedset channel`   2. Server command override - `[p]embedset command server`   3. Server override - `[p]embedset server`   4. Global command override - `[p]embedset command global`   5. Global setting  -`[p]embedset global`  - In DM context:   1. User override - `[p]embedset user`   2. Global command override - `[p]embedset command global`   3. Global setting - `[p]embedset global`

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.embedset`

## embedset showsettings

Show the current embed settings.  Provide a command name to check for command specific embed settings.  **Examples:** - `[p]embedset showsettings` - Shows embed settings. - `[p]embedset showsettings info` - Also shows embed settings for the 'info' command. - `[p]embedset showsettings "ignore list"` - Checking subcommands requires quotes.  **Arguments:** - `[command]` - Checks this command for command specific embed settings.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.embedset showsettings [command]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `command` | No | CommandConverter | — | — |

## embedset user

Sets personal embed setting for DMs.  If set, this is used instead of the global default to determine whether or not to use embeds. This is used for all commands executed in a DM with the bot.  If enabled is left blank, the setting will be unset and the global default will be used instead.  To see full evaluation order of embed settings, run `[p]help embedset`.  **Examples:** - `[p]embedset user False` - Disables embeds in your DMs. - `[p]embedset user` - Resets value to use global default.  **Arguments:** - `[enabled]` - Whether to use embeds in your DMs. Leave blank to reset to default.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.embedset user [enabled]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `enabled` | No | bool | — | — |

## info

Shows info about [botname].

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.info`

## licenseinfo

Get info about Red's licenses.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.licenseinfo`

**Aliases:** `licenceinfo`

## mydata

Commands which interact with the data [botname] has about you.  More information can be found in the [End User Data Documentation.](https://docs.discord.red/en/stable/red_core_data_statement.html)

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.mydata`

## mydata 3rdparty

View the End User Data statements of each 3rd-party module.  This will send an attachment with the End User Data statements of all loaded 3rd party cogs.  **Example:** - `[p]mydata 3rdparty`

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.mydata 3rdparty`

## mydata forgetme

Have [botname] forget what it knows about you.  This may not remove all data about you, data needed for operation, such as command cooldowns will be kept until no longer necessary.  Further interactions with [botname] may cause it to learn about you again.  **Example:** - `[p]mydata forgetme`

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.mydata forgetme`

## mydata getmydata

[Coming Soon] Get what data [botname] has about you.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.mydata getmydata`

## mydata whatdata

Find out what type of data [botname] stores and why.  **Example:** - `[p]mydata whatdata`

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.mydata whatdata`

## set

Commands for changing [botname]'s settings.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.set`

## set showsettings

Show the current settings for [botname].  Accepts optional server parameter to allow prefix recovery.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.set showsettings [server]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `server` | No | Guild | — | — |

## uptime

Shows [botname]'s uptime.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.uptime`

