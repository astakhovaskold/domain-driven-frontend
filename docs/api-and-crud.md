# 4. API and CRUD naming

::: info
This section explains why `api/` is part of a slice and what belongs there. Specific implementation patterns depend on the team.
:::

## Why `api/` is part of a slice

Endpoints and data contracts are tied to a domain or entity in the same way as UI and business logic. Keep them inside the slice: external code should not know how the domain fetches data.

This means:

- base transport infrastructure can live in `shared`;
- resource-specific endpoints are encapsulated inside the slice;
- `shared` does not become a registry of all application endpoints.

## Responsibility of `api/`

Typical content:

- endpoint factories;
- query key factories;
- mutations;
- DTO and adapters if the external contract cannot be used directly.

Typical folders: `queries/`, `mutations/`, `dto/`, `adapters/`.

::: warning
If there are many adapters and DTOs, it signals system contract inconsistency, not a need to expand client-side transformation layers.
:::

## CRUD naming convention

Unified names reduce cognitive load: the same types of screens, queries and scenarios are named the same way across the project.

| Scenario | Name |
| --- | --- |
| General list | `list` |
| Detail view | `item` |
| Creation | `create` |
| Editing | `update` |

Applied to `ui` subfolders, query key factories and `pages` structure:

```plain text
domains/orders/ui/        pages/orders/
  list/                     list/
  item/                     item/
  create/                   create/
  update/                   update/
```
