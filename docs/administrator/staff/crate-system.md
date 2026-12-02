# Crate System

**Staff Help group:** Administrator. Discord and bot checks determine whether you can run each command.

## crateset

Configure this server's crates. Starts with no tiers or items.

**Syntax:** `.crateset`

## crateset channel

Restrict crate commands to a channel; omit the channel to allow anywhere.

**Syntax:** `.crateset channel [channel]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | No | Optional |

## crateset cooldown

Set time between pulls: 1m, 3h, 1d, 2w, 1h 30m, or plain seconds.

**Syntax:** `.crateset cooldown <duration>`

| Argument | Required | Type |
| --- | --- | --- |
| `duration` | Yes | str |

## crateset cooldownmode

Select user, global, or daily HH:MM timezone.

**Syntax:** `.crateset cooldownmode <mode> [clock] [zone=UTC]`

| Argument | Required | Type |
| --- | --- | --- |
| `mode` | Yes | str |
| `clock` | No | Optional |
| `zone` | No | str |

## crateset cratecooldown

Choose cratecooldown &lt;crate&gt; shared\|own.

**Syntax:** `.crateset cratecooldown <crate_name> <scope>`

| Argument | Required | Type |
| --- | --- | --- |
| `crate_name` | Yes | str |
| `scope` | Yes | str |

## crateset enabled

Enable or disable pulls: crateset enabled &lt;true\|false&gt;.

**Syntax:** `.crateset enabled <enabled>`

| Argument | Required | Type |
| --- | --- | --- |
| `enabled` | Yes | bool |

## crateset export

Export all configured crates and items as a portable JSON attachment.

**Syntax:** `.crateset export`

## crateset import

Import a crates.json attachment, skipping existing crate names.

**Syntax:** `.crateset import`

## crateset item

Add/update an item: crateset item &lt;tier&gt; &lt;weight&gt; &lt;value&gt; &lt;item name&gt;.

**Syntax:** `.crateset item <tier> <weight> <value> <name>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `weight` | Yes | float |
| `value` | Yes | int |
| `name` | Yes | str |

## crateset itememoji

Set an item's reel emoji: itememoji &lt;crate&gt; &lt;emoji&gt; &lt;item name&gt;.

**Syntax:** `.crateset itememoji <tier> <emoji> <name>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `emoji` | Yes | str |
| `name` | Yes | str |

## crateset itemempty

Mark a reward as an empty pull: tier true\|false item name.

**Syntax:** `.crateset itemempty <tier> <empty> <name>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `empty` | Yes | bool |
| `name` | Yes | str |

## crateset itemimage

Set an item's image URL, or use 'none' to clear: tier URL item name.

**Syntax:** `.crateset itemimage <tier> <url> <name>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `url` | Yes | str |
| `name` | Yes | str |

## crateset luck

Set a role's rare-item weight bonus: crateset luck @role 25.

**Syntax:** `.crateset luck <role> <percent>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |
| `percent` | Yes | float |

## crateset luckremove

Remove a role's rarity bonus.

**Syntax:** `.crateset luckremove <role>`

| Argument | Required | Type |
| --- | --- | --- |
| `role` | Yes | Role |

## crateset luckshow

Preview item odds: luckshow member crate name.

**Syntax:** `.crateset luckshow [member] [crate_name]`

| Argument | Required | Type |
| --- | --- | --- |
| `member` | No | Optional |
| `crate_name` | No | Optional |

## crateset removeitem

Remove an item from a tier's future pulls. Collected items remain.

**Syntax:** `.crateset removeitem <tier> <name>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `name` | Yes | str |

## crateset removetier

Remove a tier from future pulls. Collected items remain.

**Syntax:** `.crateset removetier <tier>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |

## crateset resetglobalcooldown

Clear the server-wide crate cooldown for Discord and Twitch.

**Syntax:** `.crateset resetglobalcooldown`

## crateset sharedcooldown

Share the cooldown between linked Discord/Twitch accounts (default: true).

**Syntax:** `.crateset sharedcooldown <shared>`

| Argument | Required | Type |
| --- | --- | --- |
| `shared` | Yes | bool |

## crateset show

Show settings, items, and effective tier/item chances.

**Syntax:** `.crateset show`

## crateset tier

Add/update a tier: crateset tier &lt;tier&gt; &lt;weight&gt; emoji.

**Syntax:** `.crateset tier <tier> <weight> [emoji]`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `weight` | Yes | float |
| `emoji` | No | Optional |

## crateset tieremoji

Set an existing tier's emoji: crateset tieremoji bronze :emoji:.

**Syntax:** `.crateset tieremoji <tier> <emoji>`

| Argument | Required | Type |
| --- | --- | --- |
| `tier` | Yes | str |
| `emoji` | Yes | str |

## crateset twitchcommand

Set the exact Twitch chat command. Default: !crate pull.

**Syntax:** `.crateset twitchcommand <command>`

| Argument | Required | Type |
| --- | --- | --- |
| `command` | Yes | str |

## crateset twitchmode

Choose Twitch pulls: points, command, both, or off. Default: points.

**Syntax:** `.crateset twitchmode <mode>`

| Argument | Required | Type |
| --- | --- | --- |
| `mode` | Yes | str |

