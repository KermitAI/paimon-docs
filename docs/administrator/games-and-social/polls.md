# Polls

**Permission category:** Administrator · Games and social

Declared access is based on exported command checks. Server settings, role hierarchy and additional runtime rules may restrict access.

## pollclose

Close a poll immediately and post results. Supply its message ID or link.

**Syntax:** `.pollclose <poll>`

**Declared Discord permission checks:** `manage_guild` (role-based alternatives may apply).

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `poll` | Yes | str | — |

## pollcreate

Open a poll builder. Only the creator can operate its controls.

**Syntax:** `.pollcreate`

**Declared Discord permission checks:** `manage_guild` (role-based alternatives may apply).

**Bot permissions:** `embed_links`

**Context:** Server only.

## polldelete

Delete a poll and its results copy without publishing new results.

**Syntax:** `.polldelete <poll>`

**Declared Discord permission checks:** `manage_guild` (role-based alternatives may apply).

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `poll` | Yes | str | — |

