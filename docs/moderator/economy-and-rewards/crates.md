# Crates

**Permission category:** Moderator · Economy and rewards

Declared access is based on exported command checks. Server settings, role hierarchy and additional runtime rules may restrict access.

## crate give

Moderators: give &lt;member&gt; &lt;tier&gt; &lt;quantity&gt; &lt;item name&gt;.  Adds items and their configured value, without counting as pulls or affecting cooldowns. Gifts count toward leaderboard inventory value.

**Syntax:** `.crate give <member> <tier> <quantity> <name>`

**Declared Discord permission checks:** `manage_messages` (role-based alternatives may apply).

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |
| `tier` | Yes | str | — |
| `quantity` | Yes | int | — |
| `name` | Yes | str | — |

## crate remove

Moderators: remove &lt;member&gt; &lt;quantity&gt; &lt;item name&gt;.  Deducts items and their current catalog value (minimum total value: zero). Items removed from the catalog can still be removed, with no value deduction. Pull counts and cooldowns stay unchanged.

**Syntax:** `.crate remove <member> <quantity> <name>`

**Declared Discord permission checks:** `manage_messages` (role-based alternatives may apply).

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |
| `quantity` | Yes | int | — |
| `name` | Yes | str | — |

## crate resetcooldown

Moderators: resetcooldown \[member\]; defaults to yourself.  Clears Discord and linked Twitch cooldowns. Inventory, value, pull counts, and duplicate-event receipts remain unchanged.

**Syntax:** `.crate resetcooldown [member]`

**Aliases:** `resetcd`

**Declared Discord permission checks:** `manage_messages` (role-based alternatives may apply).

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | No | Optional | — |

