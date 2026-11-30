# Crates

**Help visibility:** Moderator. Execution remains subject to Discord permissions and runtime checks.

## crate give

Moderators: give &lt;member&gt; &lt;tier&gt; &lt;quantity&gt; &lt;item name&gt;.

**Syntax:** `.crate give <member> <tier> <quantity> <name>`

**Declared Discord permission checks:** `manage_messages`. Role-based alternatives may apply.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |
| `tier` | Yes | str | — |
| `quantity` | Yes | int | — |
| `name` | Yes | str | — |

## crate remove

Moderators: remove &lt;member&gt; &lt;quantity&gt; &lt;item name&gt;.

**Syntax:** `.crate remove <member> <quantity> <name>`

**Declared Discord permission checks:** `manage_messages`. Role-based alternatives may apply.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |
| `quantity` | Yes | int | — |
| `name` | Yes | str | — |

## crate resetcooldown

Moderators: resetcooldown [member]; defaults to yourself.

**Syntax:** `.crate resetcooldown [member]`

**Aliases:** `resetcd`

**Declared Discord permission checks:** `manage_messages`. Role-based alternatives may apply.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | No | Optional | — |

