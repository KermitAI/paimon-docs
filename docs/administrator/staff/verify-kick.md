# Verify Kick

**Staff Help group:** Administrator. Discord and bot checks determine whether you can run each command.

## verifykickset

Configure automatic kicks for members missing a required role.

**Syntax:** `.verifykickset`

## verifykickset channel

Set the kick notification channel, or omit it to turn notifications off.

**Syntax:** `.verifykickset channel [channel]`

| Argument | Required | Type |
| --- | --- | --- |
| `channel` | No | TextChannel |

## verifykickset days

Legacy shortcut for setting a waiting period in days (1–365).

**Syntax:** `.verifykickset days <days>`

| Argument | Required | Type |
| --- | --- | --- |
| `days` | Yes | int |

## verifykickset disable

Stop timed kicks. Use instant disable to stop channel kicks.

**Syntax:** `.verifykickset disable`

## verifykickset enable

Enable automatic kicks, giving existing members a full grace period.

**Syntax:** `.verifykickset enable`

## verifykickset preview

Count members currently due for a kick without kicking anyone.

**Syntax:** `.verifykickset preview`

## verifykickset roles

Replace accepted roles. Having ANY listed role prevents a kick.

**Syntax:** `.verifykickset roles [roles...]`

**Aliases:** `role`

| Argument | Required | Type |
| --- | --- | --- |
| `roles` | Yes | Role |

## verifykickset settings

Show the current configuration.

**Syntax:** `.verifykickset settings`

## verifykickset time

Set the waiting period, e.g. 3m, 1h, or 5d; disables enforcement.

**Syntax:** `.verifykickset time <duration>`

| Argument | Required | Type |
| --- | --- | --- |
| `duration` | Yes | str |

