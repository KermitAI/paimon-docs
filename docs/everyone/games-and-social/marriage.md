# Marriage

**Permission category:** Member · Games and social

Declared access is based on exported command checks. Server settings, role hierarchy and additional runtime rules may restrict access.

## gift

View gift shop and inventory commands.

**Syntax:** `.gift`

**Context:** Server only.

## gift buy

Buy for later or buy and send immediately by selecting a recipient.

**Syntax:** `.gift buy <item> [member] [note]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `item` | Yes | str | — |
| `member` | No | Optional | — |
| `note` | No | str | — |

## gift inventory

View your stock and received gifts privately.

**Syntax:** `.gift inventory [page=1]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `page` | No | int | — |

## gift send

Send a gift from your inventory to another member.

**Syntax:** `.gift send <item> <member> [note]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `item` | Yes | str | — |
| `member` | Yes | Member | — |
| `note` | No | str | — |

## gift settings

Choose whether to accept gifts and get gift DMs.

**Syntax:** `.gift settings <accept_gifts> [gift_alerts=True]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `accept_gifts` | Yes | bool | — |
| `gift_alerts` | No | bool | — |

## gift shop

Browse gifts and see your current bank balance.

**Syntax:** `.gift shop`

**Context:** Server only.

## marry

View marriage commands.

**Syntax:** `.marry`

**Context:** Server only.

## marry accept

Accept a proposal from this member.

**Syntax:** `.marry accept <member>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |

## marry cancel

Withdraw a proposal you sent.

**Syntax:** `.marry cancel <member>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |

## marry decline

Decline an incoming proposal privately.

**Syntax:** `.marry decline <member>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |

## marry divorce

End a marriage privately. Set confirm to true to complete it.

**Syntax:** `.marry divorce <spouse> [confirm=False]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `spouse` | Yes | Member | — |
| `confirm` | No | bool | — |

## marry edit

Set a shared couple name and bio.

**Syntax:** `.marry edit <spouse> <name> [bio]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `spouse` | Yes | Member | — |
| `name` | Yes | str | — |
| `bio` | No | str | — |

## marry keepsake

Feature a gift you received from your spouse. Omit the item to clear it.

**Syntax:** `.marry keepsake <spouse> [item]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `spouse` | Yes | Member | — |
| `item` | No | Optional | — |

## marry profile

View your marriages or another member's public marriages.

**Syntax:** `.marry profile [member] [spouse]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | No | Optional | — |
| `spouse` | No | Optional | — |

## marry proposals

List incoming proposals or read a specific proposal.

**Syntax:** `.marry proposals [member]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | No | Optional | — |

## marry propose

Propose to a member. Ring is an optional item code from the shop.

**Syntax:** `.marry propose <member> [open_marriage=False] [public=False] [ring] [note]`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `member` | Yes | Member | — |
| `open_marriage` | No | bool | — |
| `public` | No | bool | — |
| `ring` | No | Optional | — |
| `note` | No | str | — |

## marry style

Request a style change. Your spouse confirms by requesting the same style.

**Syntax:** `.marry style <spouse> <open_marriage>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `spouse` | Yes | Member | — |
| `open_marriage` | Yes | bool | — |

## marry visibility

Make a profile private or ask your spouse to make it public.

**Syntax:** `.marry visibility <spouse> <public>`

**Context:** Server only.

| Argument | Required | Type | Description |
| --- | --- | --- | --- |
| `spouse` | Yes | Member | — |
| `public` | Yes | bool | — |

