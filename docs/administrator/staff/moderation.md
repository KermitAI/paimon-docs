# Moderation

**Staff Help group:** Administrator. Discord and bot checks determine whether you can run each command.

## bancheck

Check if user is on a ban list.

**Syntax:** `.bancheck [member]`

| Argument | Required | Type |
| --- | --- | --- |
| `member` | No | Union |

## bancheckset

Configure BanCheck for this server.

**Syntax:** `.bancheckset`

## bancheckset autoban

Manage which services are allowed to ban users automatically.

**Syntax:** `.bancheckset autoban`

## bancheckset autoban disable

Disable a service from banning users automatically.

**Syntax:** `.bancheckset autoban disable <service>`

| Argument | Required | Type |
| --- | --- | --- |
| `service` | Yes | str |

## bancheckset autoban enable

Enable a service to ban users automatically.

**Syntax:** `.bancheckset autoban enable <service>`

| Argument | Required | Type |
| --- | --- | --- |
| `service` | Yes | str |

## bancheckset autocheck

Automatically perform BanChecks on new users.

**Syntax:** `.bancheckset autocheck`

## bancheckset autocheck disable

Disable automatically checking new users against ban lists.

**Syntax:** `.bancheckset autocheck disable`

## bancheckset autocheck set

Set the channel you want AutoCheck notifications to go to.

**Syntax:** `.bancheckset autocheck set [channel]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | No | Optional |

## bancheckset service

Manage the services BanCheck will use to lookup users.

**Syntax:** `.bancheckset service`

## bancheckset service api

Set (or delete) an API key for a service.

**Syntax:** `.bancheckset service api <service> [api_key]`

| Argument | Required | Type |
| --- | --- | --- |
| `service` | Yes | str |
| `api_key` | No | Optional |

## bancheckset service disable

Disable a service.

**Syntax:** `.bancheckset service disable <service>`

| Argument | Required | Type |
| --- | --- | --- |
| `service` | Yes | str |

## bancheckset service enable

Enable a service.

**Syntax:** `.bancheckset service enable <service>`

| Argument | Required | Type |
| --- | --- | --- |
| `service` | Yes | str |

## bancheckset service settings

Display current settings.

**Syntax:** `.bancheckset service settings`

## bancheckset settings

Display current settings.

**Syntax:** `.bancheckset settings`

## lockdownset addprofile

Adds a lockdown profile.

**Syntax:** `.lockdownset addprofile <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## lockdownset removeprofile

Removes the lockdown profile with the specified IDs

**Syntax:** `.lockdownset removeprofile <profile_id>`

| Argument | Required | Type |
| --- | --- | --- |
| `profile_id` | Yes | int |

## modlog

Toggle various extended modlog notifications

**Syntax:** `.modlog`

**Aliases:** `modlogtoggle`, `modlogs`

## modlog all

Turn all logging options on or off.

**Syntax:** `.modlog all <true_or_false>`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | Yes | bool |

## modlog bot

Bot filter settings.

**Syntax:** `.modlog bot`

**Aliases:** `bots`

## modlog bot change

Toggle bots from being logged in user updates.

**Syntax:** `.modlog bot change`

## modlog bot deletes

Toggle message delete notifications for bot users.

**Syntax:** `.modlog bot deletes`

**Aliases:** `delete`

## modlog bot edits

Toggle message edit notifications for bot users.

**Syntax:** `.modlog bot edits`

**Aliases:** `edit`

## modlog bot voice

Toggle bots from being logged in voice state updates.

**Syntax:** `.modlog bot voice`

## modlog channel

    Set the channel for modlogs.

**Syntax:** `.modlog channel <channel> [events...]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | Yes | TextChannel |
| `events` | Yes | EventChooser |

## modlog colour

    Set custom colours for modlog events

**Syntax:** `.modlog colour <colour> [events...]`

**Aliases:** `color`

| Argument | Required | Type |
| --- | --- | --- |
| `colour` | Yes | Colour |
| `events` | Yes | EventChooser |

## modlog commandlevel

Set the level of commands to be logged.

**Syntax:** `.modlog commandlevel [level...]`

**Aliases:** `commandslevel`

| Argument | Required | Type |
| --- | --- | --- |
| `level` | Yes | CommandPrivs |

## modlog delete

Delete logging settings.

**Syntax:** `.modlog delete`

## modlog delete bulkdelete

Toggle bulk message delete notifications.

**Syntax:** `.modlog delete bulkdelete`

## modlog delete cachedonly

Toggle message delete notifications for non-cached messages.

**Syntax:** `.modlog delete cachedonly`

## modlog delete ignorecommands

Toggle message delete notifications for valid bot command messages.

**Syntax:** `.modlog delete ignorecommands`

## modlog delete individual

Toggle individual message delete notifications for bulk message delete.

**Syntax:** `.modlog delete individual`

## modlog embeds

    Set modlog events to use embeds or text

**Syntax:** `.modlog embeds <true_or_false> [events...]`

**Aliases:** `embed`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | Yes | bool |
| `events` | Yes | EventChooser |

## modlog emojiset

    Set the emoji used in text modlogs.

**Syntax:** `.modlog emojiset <emoji> [events...]`

| Argument | Required | Type |
| --- | --- | --- |
| `emoji` | Yes | Union |
| `events` | Yes | EventChooser |

## modlog ignore

Commands for setting things to ignore

**Syntax:** `.modlog ignore`

## modlog ignore channel

Ignore a channel from message delete/edit events and bot commands.

**Syntax:** `.modlog ignore channel <channel>`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | Yes | Union |

## modlog ignore mod

Ignore a mod who appears to have performed an action.

**Syntax:** `.modlog ignore mod <user>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | Union |

## modlog ignore user

Ignore a user from any update event where they have been updated.

**Syntax:** `.modlog ignore user <user>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | Union |

## modlog member

Toggle individual member update settings.

**Syntax:** `.modlog member`

**Aliases:** `members`, `memberchanges`

## modlog member all

Set all member update settings.

**Syntax:** `.modlog member all <set_to>`

| Argument | Required | Type |
| --- | --- | --- |
| `set_to` | Yes | bool |

## modlog member avatar

Toggle avatar updates for member changes.

**Syntax:** `.modlog member avatar`

## modlog member flags

Toggle flags updates for members.

**Syntax:** `.modlog member flags`

## modlog member nickname

Toggle nickname updates for member changes.

**Syntax:** `.modlog member nickname`

**Aliases:** `nicknames`

## modlog member pending

Toggle pending updates for members.

**Syntax:** `.modlog member pending`

## modlog member roles

Toggle role updates for members.

**Syntax:** `.modlog member roles`

**Aliases:** `role`

## modlog member settings

Show the current settings on member updates.

**Syntax:** `.modlog member settings`

## modlog member timeout

Toggle timeout updates for members.

**Syntax:** `.modlog member timeout`

## modlog resetchannel

    Reset the modlog event to the default modlog channel.

**Syntax:** `.modlog resetchannel [events...]`

| Argument | Required | Type |
| --- | --- | --- |
| `events` | Yes | EventChooser |

## modlog settings

Show the servers current ExtendedModlog settings

**Syntax:** `.modlog settings`

## modlog toggle

    Turn on and off specific modlog actions

**Syntax:** `.modlog toggle <true_or_false> [events...]`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | Yes | bool |
| `events` | Yes | EventChooser |

## modlog unignore

Commands to unignore things

**Syntax:** `.modlog unignore`

## modlog unignore mod

Ignore a mod who appears to have performed an action.

**Syntax:** `.modlog unignore mod <user>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | Union |

## modlog unignore unignore_channel

Unignore a channel from message delete/edit events and bot commands.

**Syntax:** `.modlog unignore unignore_channel <channel>`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | Yes | Union |

## modlog unignore user

Ignore a user from any update event where they have been updated.

**Syntax:** `.modlog unignore user <user>`

| Argument | Required | Type |
| --- | --- | --- |
| `user` | Yes | Union |

## nitrorole

Settings for NitroRole cog.

**Syntax:** `.nitrorole`

## nitrorole addmessage

Add new booster message.

**Syntax:** `.nitrorole addmessage <message>`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | str |

## nitrorole autoassignrole

Set role that will be autoassigned after someone boosts server.

**Syntax:** `.nitrorole autoassignrole [role]`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | No | Role |

## nitrorole channel

Set channel for new booster messages. Leave empty to disable.

**Syntax:** `.nitrorole channel [channel]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | No | Union |

## nitrorole listmessages

List new booster message templates.

**Syntax:** `.nitrorole listmessages`

## nitrorole removemessage

Remove new booster message.

**Syntax:** `.nitrorole removemessage`

**Aliases:** `deletemessage`

## nitrorole setimage

Set image for new booster message.

**Syntax:** `.nitrorole setimage`

## nitrorole settings

Shows the current NitroRole settings for the server.

**Syntax:** `.nitrorole settings`

**Aliases:** `show`, `showsettings`, `setting`

## nitrorole unassignonboostend

Set if booster role should be unassigned when someone stops boosting server.

**Syntax:** `.nitrorole unassignonboostend [enabled]`

| Argument | Required | Type |
| --- | --- | --- |
| `enabled` | No | bool |

## nitrorole unsetimage

Unset image for new booster message.

**Syntax:** `.nitrorole unsetimage`

## pollclose

Close a poll immediately and post results. Supply its message ID or link.

**Syntax:** `.pollclose <poll>`

| Argument | Required | Type |
| --- | --- | --- |
| `poll` | Yes | str |

## pollcreate

Open a poll builder. Only the creator can operate its controls.

**Syntax:** `.pollcreate`

## polldelete

Delete a poll and its results copy without publishing new results.

**Syntax:** `.polldelete <poll>`

| Argument | Required | Type |
| --- | --- | --- |
| `poll` | Yes | str |

## quoteset

Configure the quotes system.

**Syntax:** `.quoteset`

## quoteset addrole

Add a role that can use the quote command when anyone_can_use is False.

**Syntax:** `.quoteset addrole <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## quoteset anyone

Set whether anyone can use the quote command.

**Syntax:** `.quoteset anyone <allowed>`

| Argument | Required | Type |
| --- | --- | --- |
| `allowed` | Yes | bool |

## quoteset channel

Set the channel where quotes will be sent.

**Syntax:** `.quoteset channel [channel]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | No | TextChannel |

## quoteset listroles

List all roles that can use the quote command when anyone_can_use is False.

**Syntax:** `.quoteset listroles`

## quoteset removerole

Remove a role from being able to use the quote command.

**Syntax:** `.quoteset removerole <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## quoteset settings

Show the current quote settings.

**Syntax:** `.quoteset settings`

## roletools atomic

Set the atomicity of role assignment.

**Syntax:** `.roletools atomic [true_or_false]`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | No | Union |

## roletools autorole

Set a role to be automatically applied when a user joins the server.

**Syntax:** `.roletools autorole [true_or_false] <role>`

**Aliases:** `auto`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | No | Optional |
| `role` | Yes | RoleHierarchyConverter |

## roletools buttons

Setup role buttons

**Syntax:** `.roletools buttons`

**Aliases:** `button`

## roletools buttons cleanup

Check each button that has registered a message still exists and remove buttons with

**Syntax:** `.roletools buttons cleanup`

## roletools buttons create

Create a role button

**Syntax:** `.roletools buttons create <name> <role> [extras]`

| Argument | Required | Type |
| --- | --- | --- |
| `name` | Yes | str |
| `role` | Yes | RoleHierarchyConverter |
| `extras` | Yes | ButtonFlags |

## roletools buttons delete

Delete a saved button.

**Syntax:** `.roletools buttons delete <name>`

**Aliases:** `del`, `remove`

| Argument | Required | Type |
| --- | --- | --- |
| `name` | Yes | str |

## roletools buttons view

View current buttons setup for role assign in this server.

**Syntax:** `.roletools buttons view`

## roletools cost

Set the cost to acquire a role.

**Syntax:** `.roletools cost [cost] <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `cost` | No | Optional |
| `role` | Yes | RoleHierarchyConverter |

## roletools exclude add

Add role exclusion (This will remove if the designated role is acquired

**Syntax:** `.roletools exclude add <role> [exclude]...`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `exclude` | Yes | GreedyRoleHierarchyConverter |

## roletools exclude mutual

Allow setting roles mutually exclusive to eachother

**Syntax:** `.roletools exclude mutual [roles...]`

| Argument | Required | Type |
| --- | --- | --- |
| `roles` | Yes | RoleHierarchyConverter |

## roletools exclude remove

Remove role exclusion

**Syntax:** `.roletools exclude remove <role> [exclude]...`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `exclude` | Yes | GreedyRoleHierarchyConverter |

## roletools forcerole

Force a sticky role on one or more users.

**Syntax:** `.roletools forcerole [users]... <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `users` | Yes | GreedyUnion |
| `role` | Yes | RoleHierarchyConverter |

## roletools forceroleremove

Force remove sticky role on one or more users.

**Syntax:** `.roletools forceroleremove [users]... <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `users` | Yes | GreedyUnion |
| `role` | Yes | RoleHierarchyConverter |

## roletools giverole

Gives a role to designated members.

**Syntax:** `.roletools giverole <role> [who...]`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `who` | Yes | Union |

## roletools include add

Add role inclusion (This will add roles if the designated role is acquired

**Syntax:** `.roletools include add <role> [include]...`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `include` | Yes | GreedyRoleHierarchyConverter |

## roletools include mutual

Allow setting roles mutually inclusive to eachother

**Syntax:** `.roletools include mutual [roles...]`

| Argument | Required | Type |
| --- | --- | --- |
| `roles` | Yes | RoleHierarchyConverter |

## roletools include remove

Remove role inclusion

**Syntax:** `.roletools include remove <role> [include]...`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `include` | Yes | GreedyRoleHierarchyConverter |

## roletools reaction bulk

Create multiple roles reactions for a single message

**Syntax:** `.roletools reaction bulk <message> [role_emoji...]`

**Aliases:** `bulkcreate`, `bulkmake`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | Message |
| `role_emoji` | Yes | RoleEmojiConverter |

## roletools reaction cleanup

Cleanup old/missing reaction roles and settings.

**Syntax:** `.roletools reaction cleanup`

## roletools reaction clearreact

Clear the reactions for reaction roles. This will remove

**Syntax:** `.roletools reaction clearreact <message> [emojis...]`

**Aliases:** `clearreacts`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | Message |
| `emojis` | Yes | Union |

## roletools reaction create

Create a reaction role

**Syntax:** `.roletools reaction create <message> <emoji> <role>`

**Aliases:** `make`, `setup`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | Message |
| `emoji` | Yes | Union |
| `role` | Yes | RoleHierarchyConverter |

## roletools reaction reactroles

View current bound roles in the server

**Syntax:** `.roletools reaction reactroles`

**Aliases:** `reactionroles`, `reactrole`

## roletools reaction remove

Remove a reaction role

**Syntax:** `.roletools reaction remove <message> <role_or_emoji>`

**Aliases:** `rem`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | Message |
| `role_or_emoji` | Yes | Union |

## roletools removerole

Removes a role from the designated members.

**Syntax:** `.roletools removerole <role> [who...]`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `who` | Yes | Union |

## roletools required add

Add role requirements

**Syntax:** `.roletools required add <role> [required]...`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `required` | Yes | GreedyRole |

## roletools required any

Set the required roles to require any of the roles instead of all of them

**Syntax:** `.roletools required any <role> <require_any>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `require_any` | Yes | bool |

## roletools required remove

Remove role requirements

**Syntax:** `.roletools required remove <role> [required]...`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `required` | Yes | GreedyRole |

## roletools select

Setup role select menus

**Syntax:** `.roletools select`

**Aliases:** `selects`

## roletools select cleanup

Check each select menu that has registered a message still exists and remove buttons with

**Syntax:** `.roletools select cleanup`

## roletools select create

Create a select menu

**Syntax:** `.roletools select create <name> <options...> [extras]`

| Argument | Required | Type |
| --- | --- | --- |
| `name` | Yes | str |
| `options` | Yes | GreedySelectOptionRoleConverter |
| `extras` | Yes | SelectMenuFlags |

## roletools select createoption

Create a select menu option

**Syntax:** `.roletools select createoption <name> <role> [extras]`

**Aliases:** `addoption`

| Argument | Required | Type |
| --- | --- | --- |
| `name` | Yes | str |
| `role` | Yes | RoleHierarchyConverter |
| `extras` | Yes | SelectOptionFlags |

## roletools select delete

Delete a saved select menu.

**Syntax:** `.roletools select delete <name>`

**Aliases:** `del`, `remove`

| Argument | Required | Type |
| --- | --- | --- |
| `name` | Yes | str |

## roletools select deleteoption

Delete a saved option.

**Syntax:** `.roletools select deleteoption <name>`

**Aliases:** `deloption`, `removeoption`, `remoption`

| Argument | Required | Type |
| --- | --- | --- |
| `name` | Yes | str |

## roletools select view

View current select menus setup for role assign in this server.

**Syntax:** `.roletools select view`

**Aliases:** `list`

## roletools select viewoptions

View current select menus setup for role assign in this server.

**Syntax:** `.roletools select viewoptions`

**Aliases:** `listoptions`, `viewoption`, `listoption`

## roletools selfassignable

Set whether or not a user can apply the role to themselves.

**Syntax:** `.roletools selfassignable [true_or_false] <role>`

**Aliases:** `selfadd`, `selfassign`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | No | Optional |
| `role` | Yes | RoleHierarchyConverter |

## roletools selfremovable

Set whether or not a user can remove the role from themselves.

**Syntax:** `.roletools selfremovable [true_or_false] <role>`

**Aliases:** `selfrem`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | No | Optional |
| `role` | Yes | RoleHierarchyConverter |

## roletools sticky

Set whether or not a role will be re-applied when a user leaves and rejoins the server.

**Syntax:** `.roletools sticky [true_or_false] <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `true_or_false` | No | Optional |
| `role` | Yes | RoleHierarchyConverter |

## roletools temporary set

Set the duration the role will last before being removed.

**Syntax:** `.roletools temporary set <role> [duration]`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | RoleHierarchyConverter |
| `duration` | No | &lt;redbot.core.commands.converter.RelativedeltaConverter object at 0x7052fadd76d0&gt; |

## tag backup

Backup all the tag data for your server.

**Syntax:** `.tag backup`

## tag restore

Restore all tag data for your server.

**Syntax:** `.tag restore <message>`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | MessageConverter |

