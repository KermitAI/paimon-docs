# Forms

**Staff Help group:** Administrator. Discord and bot checks determine whether you can run each command.

## forms

Create, list, resume building, and attach forms.

**Syntax:** `.forms`

## forms attach

Attach a form: forms attach &lt;id&gt; &lt;message link&gt; button label.

**Syntax:** `.forms attach <form_id> <message> [label=Open form]`

| Argument | Required | Type |
| --- | --- | --- |
| `form_id` | Yes | str |
| `message` | Yes | str |
| `label` | No | str |

## forms create

Interactively create a form.

**Syntax:** `.forms create`

## forms delete

Delete a saved form and remove all its attached launch buttons.

**Syntax:** `.forms delete <form_id>`

| Argument | Required | Type |
| --- | --- | --- |
| `form_id` | Yes | str |

## forms edit

Resume adding questions to a saved form.

**Syntax:** `.forms edit <form_id>`

| Argument | Required | Type |
| --- | --- | --- |
| `form_id` | Yes | str |

## forms list

List saved form IDs.

**Syntax:** `.forms list`

