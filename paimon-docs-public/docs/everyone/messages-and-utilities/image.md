# Image

**Permission category:** Member · Messages and utilities

## imgur

Retrieve pictures from Imgur.  Make sure to set the Client ID using `[p]imgurcreds`.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.imgur`

## imgur search

Search Imgur for the specified term.  - `[count]`: How many images should be returned (maximum 5). Defaults to 1. - `&lt;terms...&gt;`: The terms used to search Imgur.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.imgur search [count] <terms...>`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `count` | No | Optional | 1 | — |
| `term` | Yes | str | — | — |

## imgur subreddit

Get images from a subreddit.  - `&lt;subreddit&gt;`: The subreddit to get images from. - `[count]`: The number of images to return (maximum 5). Defaults to 1. - `[sort_type]`: New, or top results. Defaults to top. - `[window]`: The timeframe, can be the past day, week, month, year or all. Defaults to day.

**Platform:** discord_prefix · **Declared tier:** everyone

**Syntax:** `.imgur subreddit <subreddit> [count=1] [sort_type=top] [window=day]`

| Argument | Required | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `subreddit` | Yes | str | — | — |
| `count` | No | Optional | 1 | — |
| `sort_type` | No | str | "top" | — |
| `window` | No | str | "day" | — |

