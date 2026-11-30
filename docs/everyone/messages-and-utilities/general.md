# General

**Permission category:** Member · Messages and utilities

## 8

Ask 8 ball a question.  Question must end with a question mark.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.8 <question>`

**Aliases:** `8ball`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `question` | Yes | str | — | — |

## choose

Choose between multiple options.  There must be at least 2 options to pick from. Options are separated by spaces.  To denote options which include whitespace, you should enclose the options in double quotes.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.choose <first> <second> [others...]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `choices` | Yes | str | — | — |

## flip

Flip a coin... or a user.  Defaults to a coin.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.flip [user]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `user` | No | Member | — | — |

## lmgtfy

Create a lmgtfy link.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.lmgtfy <search_terms>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `search_terms` | Yes | str | — | — |

## roll

Roll a random number.  The result will be between 1 and `&lt;number&gt;`.  `&lt;number&gt;` defaults to 100.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.roll [number=100]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `number` | No | int | 100 | — |

## rps

Play Rock Paper Scissors.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.rps <your_choice>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `your_choice` | Yes | RPSParser | — | — |

## stopwatch

Start or stop the stopwatch.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.stopwatch`

**Aliases:** `sw`

## urban

Search the Urban Dictionary.  This uses the unofficial Urban Dictionary API.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.urban <word>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `word` | Yes | str | — | — |

