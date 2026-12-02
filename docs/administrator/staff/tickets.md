# Tickets

**Staff Help group:** Administrator. Discord and bot checks determine whether you can run each command.

## tickets

Base support ticket settings

**Syntax:** `.tickets`

**Aliases:** `tset`

## tickets addmessage

Add a message embed to be sent when a ticket is opened

**Syntax:** `.tickets addmessage <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

## tickets addmodal

Add a modal field a ticket panel

**Syntax:** `.tickets addmodal <panel_name> <field_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `field_name` | Yes | str |

## tickets addpanel

Add a support ticket panel

**Syntax:** `.tickets addpanel <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

## tickets altchannel

Set an alternate channel that tickets will be opened under for a panel

**Syntax:** `.tickets altchannel <panel_name> <channel>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `channel` | Yes | Union |

## tickets autoadd

(Toggle) Auto-add support and panel roles to thread tickets

**Syntax:** `.tickets autoadd`

## tickets blacklist

Add/Remove users or roles from the blacklist

**Syntax:** `.tickets blacklist <user_or_role>`

| Argument | Required | Type |
| --- | --- | --- |
| `user_or_role` | Yes | Union |

## tickets buttoncolor

Set the button color for a support ticket panel

**Syntax:** `.tickets buttoncolor <panel_name> <button_color>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `button_color` | Yes | str |

## tickets buttonemoji

Set the button emoji for a support ticket panel

**Syntax:** `.tickets buttonemoji <panel_name> <emoji>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `emoji` | Yes | Union |

## tickets buttontext

Set the button text for a support ticket panel

**Syntax:** `.tickets buttontext <panel_name> <button_text>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `button_text` | Yes | str |

## tickets category

Set the category ID for a ticket panel

**Syntax:** `.tickets category <panel_name> <category>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `category` | Yes | CategoryChannel |

## tickets channel

Set the channel ID where a ticket panel is located

**Syntax:** `.tickets channel <panel_name> <channel>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `channel` | Yes | TextChannel |

## tickets cleanup

Cleanup tickets that no longer exist

**Syntax:** `.tickets cleanup`

## tickets closemodal

Throw a modal when the close button is clicked to enter a reason

**Syntax:** `.tickets closemodal <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

## tickets dm

(Toggle) The bot sending DM's for ticket alerts

**Syntax:** `.tickets dm`

## tickets embed

Create an embed for ticket panel buttons to be added to

**Syntax:** `.tickets embed [color] [channel] <title> <description>`

| Argument | Required | Type |
| --- | --- | --- |
| `color` | Yes | Optional |
| `channel` | Yes | Optional |
| `title` | Yes | str |
| `description` | Yes | str |

## tickets getlink

Refetch the transcript link for a ticket

**Syntax:** `.tickets getlink <message>`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | Message |

## tickets interactivetranscript

(Toggle) Interactive transcripts

**Syntax:** `.tickets interactivetranscript`

**Aliases:** `intertrans`, `itrans`, `itranscript`

## tickets logchannel

Set the logging channel for each panel's tickets

**Syntax:** `.tickets logchannel <panel_name> <channel>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `channel` | Yes | TextChannel |

## tickets maxclaims

Set how many staff members can claim/join a ticket before the join button is disabled (If using threads)

**Syntax:** `.tickets maxclaims <panel_name> <amount>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `amount` | Yes | Rangeint, 0, None |

## tickets maxtickets

Set the max tickets a user can have open at one time of any kind

**Syntax:** `.tickets maxtickets <amount>`

| Argument | Required | Type |
| --- | --- | --- |
| `amount` | Yes | int |

## tickets modaltitle

Set a title for a ticket panel's modal

**Syntax:** `.tickets modaltitle <panel_name> [title]`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `title` | No | str |

## tickets noresponse

Auto-close ticket if opener doesn't say anything after X hours of opening

**Syntax:** `.tickets noresponse <hours>`

| Argument | Required | Type |
| --- | --- | --- |
| `hours` | Yes | int |

## tickets openrole

Add/Remove roles required to open a ticket for a specific panel

**Syntax:** `.tickets openrole <panel_name> <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `role` | Yes | Role |

## tickets overview

Set a channel for the live overview message

**Syntax:** `.tickets overview [channel]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | No | Optional |

## tickets overviewmention

Toggle whether channels are mentioned in the active ticket overview

**Syntax:** `.tickets overviewmention`

## tickets panelmessage

Set the message ID of a ticket panel

**Syntax:** `.tickets panelmessage <panel_name> <message>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `message` | Yes | Message |

## tickets panelrole

Add/Remove roles for a specific panel

**Syntax:** `.tickets panelrole <panel_name> <role> [mention=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `role` | Yes | Role |
| `mention` | No | Optional |

## tickets panels

View/Delete currently configured support ticket panels

**Syntax:** `.tickets panels`

## tickets priority

Set the priority order of a panel's button

**Syntax:** `.tickets priority <panel_name> <priority>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `priority` | Yes | int |

## tickets row

Set the row of a panel's button (0 - 4)

**Syntax:** `.tickets row <panel_name> <row>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `row` | Yes | int |

## tickets selfclose

(Toggle) If users can close their own tickets

**Syntax:** `.tickets selfclose`

## tickets selfmanage

(Toggle) If users can manage their own tickets

**Syntax:** `.tickets selfmanage`

## tickets selfrename

(Toggle) If users can rename their own tickets

**Syntax:** `.tickets selfrename`

## tickets setuphelp

Ticket Setup Guide

**Syntax:** `.tickets setuphelp`

## tickets supportrole

Add/Remove ticket support roles (one at a time)

**Syntax:** `.tickets supportrole <role> [mention=False]`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |
| `mention` | No | Optional |

## tickets suspend

Suspend the ticket system

**Syntax:** `.tickets suspend [message]`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | No | Optional |

## tickets threadclose

(Toggle) Thread tickets being closed &amp; archived instead of deleted

**Syntax:** `.tickets threadclose`

## tickets ticketname

Set the default ticket channel name for a panel

**Syntax:** `.tickets ticketname <panel_name> <ticket_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |
| `ticket_name` | Yes | str |

## tickets toggle

Toggle a panel on/off

**Syntax:** `.tickets toggle <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

## tickets transcript

(Toggle) Ticket transcripts

**Syntax:** `.tickets transcript`

## tickets updatemessage

Update a message with another message (Target gets updated using the source)

**Syntax:** `.tickets updatemessage <source> <target>`

| Argument | Required | Type |
| --- | --- | --- |
| `source` | Yes | Message |
| `target` | Yes | Message |

## tickets usethreads

Toggle whether a certain panel uses threads or channels

**Syntax:** `.tickets usethreads <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

## tickets view

View support ticket settings

**Syntax:** `.tickets view`

## tickets viewmessages

View/Delete a ticket message for a support ticket panel

**Syntax:** `.tickets viewmessages <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

## tickets viewmodal

View/Delete a ticket message for a support ticket panel

**Syntax:** `.tickets viewmodal <panel_name>`

| Argument | Required | Type |
| --- | --- | --- |
| `panel_name` | Yes | str |

