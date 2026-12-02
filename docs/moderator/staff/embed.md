# Embed

**Staff Help group:** Moderator. Discord and bot checks determine whether you can run each command.

## embed

Post a simple embed with a color, a title and a description.

**Syntax:** `.embed [channel_or_message] [color] <title> <description>`

**Aliases:** `embedutils`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | Yes | Optional |
| `color` | Yes | Optional |
| `title` | Yes | str |
| `description` | Yes | str |

## embed dashboard

Get the link to the Dashboard.

**Syntax:** `.embed dashboard ["json"|"fromjson"|"fromdata"|"yaml"|"fromyaml"|"fromfile"|"jsonfile"|"fromjsonfile"|"fromdatafile"|"yamlfile"|"fromyamlfile"|"gist"|"pastebin"|"hastebin"|"message"|"frommessage"|"msg"|"frommsg"] [data]`

| Argument | Required | Type |
| --- | --- | --- |
| `conversion_type` | No | Optional |
| `data` | No | str |

## embed download

Download a JSON file for a message's embed(s).

**Syntax:** `.embed download [message] [index] [include_content]`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | No | Message |
| `index` | No | int |
| `include_content` | No | Optional |

## embed downloadstored

Download a JSON file for a stored embed.

**Syntax:** `.embed downloadstored [global_level=False] <name>`

**Aliases:** `downloadstoredembed`

| Argument | Required | Type |
| --- | --- | --- |
| `global_level` | Yes | Optional |
| `name` | Yes | str |

## embed edit

Edit a message sent by botname.

**Syntax:** `.embed edit <message> <json|yaml|jsonfile|yamlfile|pastebin|message> [data]`

| Argument | Required | Type |
| --- | --- | --- |
| `message` | Yes | MyMessageConverter |
| `conversion_type` | Yes | Literal |
| `data` | No | str |

## embed fromfile

Post an embed from a valid JSON file (upload it).

**Syntax:** `.embed fromfile [channel_or_message]`

**Aliases:** `jsonfile`, `fromjsonfile`, `fromdatafile`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | No | MessageableOrMessageConverter |

## embed info

Get info about a stored embed.

**Syntax:** `.embed info [global_level=False] <name>`

**Aliases:** `infostored`, `infostoredembed`

| Argument | Required | Type |
| --- | --- | --- |
| `global_level` | Yes | Optional |
| `name` | Yes | str |

## embed json

Post embeds from valid JSON.

**Syntax:** `.embed json [channel_or_message] [data]`

**Aliases:** `fromjson`, `fromdata`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | No | Optional |
| `data` | No | &lt;embedutils.converters.ListStringToEmbed object at 0x7052df70ce50&gt; |

## embed list

Get info about a stored embed.

**Syntax:** `.embed list [global_level=False]`

**Aliases:** `liststored`, `liststoredembeds`

| Argument | Required | Type |
| --- | --- | --- |
| `global_level` | No | bool |

## embed message

Post embed(s) from an existing message.

**Syntax:** `.embed message [channel_or_message] [message] [index] [include_content]`

**Aliases:** `frommessage`, `msg`, `frommsg`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | Yes | Optional |
| `message` | No | Message |
| `index` | No | int |
| `include_content` | No | Optional |

## embed pastebin

Post embeds from a GitHub/Gist/Pastebin/Hastebin link containing valid JSON.

**Syntax:** `.embed pastebin [channel_or_message] <data>`

**Aliases:** `frompastebin`, `gist`, `fromgist`, `hastebin`, `fromhastebin`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | No | Optional |
| `data` | Yes | &lt;embedutils.converters.PastebinListConverter object at 0x7052df70d890&gt; |

## embed poststored

Post stored embeds.

**Syntax:** `.embed poststored [channel_or_message=<CurrentChannel>] [global_level=False] <names>`

**Aliases:** `poststoredembed`, `post`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | Yes | Optional |
| `global_level` | Yes | Optional |
| `names` | Yes | GreedyStrConverter |

## embed postwebhook

Post stored embeds with a webhook.

**Syntax:** `.embed postwebhook [channel_or_message=<CurrentChannel>] <username> <avatar_url> [global_level=False] <names>`

**Aliases:** `webhook`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | Yes | Optional |
| `username` | Yes | Rangestr, 1, 80 |
| `avatar_url` | Yes | str |
| `global_level` | Yes | Optional |
| `names` | Yes | GreedyStrConverter |

## embed store

Store an embed.

**Syntax:** `.embed store [global_level=False] [locked=False] <name> <json|yaml|jsonfile|yamlfile|pastebin|message> [data]`

**Aliases:** `storeembed`

| Argument | Required | Type |
| --- | --- | --- |
| `global_level` | Yes | Optional |
| `locked` | Yes | Optional |
| `name` | Yes | str |
| `conversion_type` | Yes | Literal |
| `data` | No | str |

## embed unstore

Remove a stored embed.

**Syntax:** `.embed unstore [global_level=False] <name>`

**Aliases:** `unstoreembed`

| Argument | Required | Type |
| --- | --- | --- |
| `global_level` | Yes | Optional |
| `name` | Yes | str |

## embed yaml

Post embeds from valid YAML.

**Syntax:** `.embed yaml [channel_or_message] [data]`

**Aliases:** `fromyaml`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | No | Optional |
| `data` | No | &lt;embedutils.converters.ListStringToEmbed object at 0x7052df70d4d0&gt; |

## embed yamlfile

Post an embed from a valid YAML file (upload it).

**Syntax:** `.embed yamlfile [channel_or_message]`

**Aliases:** `fromyamlfile`

| Argument | Required | Type |
| --- | --- | --- |
| `channel_or_message` | No | MessageableOrMessageConverter |

