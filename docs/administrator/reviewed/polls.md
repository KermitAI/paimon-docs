# Polls

**Help visibility:** Administrator. Execution remains subject to Discord permissions and runtime checks.

## pollclose

Close a poll immediately and post results. Supply its message ID or link.

**Syntax:** `.pollclose <poll>`

**Declared Discord permission checks:** `manage_guild`. Role-based alternatives may apply.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `poll` | Yes | str | — |

## pollcreate

Open a poll builder. Only the creator can operate its controls.

**Syntax:** `.pollcreate`

**Declared Discord permission checks:** `manage_guild`. Role-based alternatives may apply.

## polldelete

Delete a poll and its results copy without publishing new results.

**Syntax:** `.polldelete <poll>`

**Declared Discord permission checks:** `manage_guild`. Role-based alternatives may apply.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `poll` | Yes | str | — |

