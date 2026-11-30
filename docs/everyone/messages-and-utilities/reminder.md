# Reminder

**Permission category:** Member · Messages and utilities

## remind

Remind yourself of something in a specific amount of time  Examples for time: `5d`, `10m`, `10m30s`, `1h`, `1y1mo2w5d10h30m15s` Abbreviations: `s` for seconds, `m` for minutes, `h` for hours, `d` for days, `w` for weeks, `mo` for months, `y` for years Any longer abbreviation is accepted. `m` assumes minutes instead of months. One month is counted as exact 365/12 days. Ignores all invalid abbreviations.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.remind <time> <reminder_text>`

**Aliases:** `remindme`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `time` | Yes | str | — | — |
| `reminder_text` | Yes | str | — | — |

## remind forget

Forget your reminders

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.remind forget`

## remind forget all

Forget **all** of your reminders

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.remind forget all`

## remind forget one

Forget one of your reminders  Use `[p]remind list` to find the index number of the reminder you wish to forget.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.remind forget one <index_number_of_reminder>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `index_number_of_reminder` | Yes | int | — | — |

## remind list

List your reminders

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.remind list`

## remind offset

Set a basic timezone offset from the default of UTC for use in [p]remindme list.  This command accepts number values from `-23.75` to `+23.75`. You can look up your timezone offset on https://en.wikipedia.org/wiki/List_of_UTC_offsets

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.remind offset <offset_time_in_hours>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `offset_time_in_hours` | Yes | str | — | — |

