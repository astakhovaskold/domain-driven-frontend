# 2. Project structure

::: info
This section shows how the principles map to directories and files.
:::

## Target top-level structure

```plain text
src/
  app/
  pages/
  flows/      # optional
  domains/
  entities/
  shared/
```

`flows` is optional and may be absent.

## Top-level directories

### `src/app` - global setup

```plain text
app/
  bootstrap/
  providers/
  router/
  store/
  config/
  styles/
```

Application startup, root providers, routing, global state, environment configuration, styles and themes.

### `src/pages` - route entry points

Responsible for route-level screen composition. For CRUD routes, use unified names: `list/`, `item/`, `create/`, `update/`.

### `src/flows` - cross-domain orchestration

Used only when a reusable process connects several domains or `entities`.

### `src/domains` - main business slices

Each domain owns its user scenario and local business logic.

### `src/entities` - stable cross-domain capabilities

`entities` appear only when real reuse exists. They are not a mirror of all domains.

### `src/shared` - universal code without business ownership

```plain text
shared/
  ui/
  hooks/
  libs/
  typings/
  assets/
```

## Minimal slice structure

```plain text
domains/
  orders/
    ui/
    model/
    api/      # optional
    lib/      # optional
```

## Extended slice structure

::: warning
This is the upper boundary, not a checklist. A slice should contain only the folders it actually needs.
:::

```plain text
domains/
  orders/
    ui/
      components/
      sections/
    model/
      selectors/
      use-cases/
      permissions/
      validation/
      store/
      rules/
      types.ts
    api/
      queries.ts
      mutations/
      endpoints.ts
      keys.ts
    lib/
      constants/
      helpers/
      formatters/
    tests/
      integration/
      component/
```

Additional folders that are not default standards: `model/mappers/`, `api/dto/`, `api/adapters/`.

## Entity slice

```plain text
entities/
  order/
    model/
      selectors/
      rules/
      types.ts
    api/
      queries/
      mutations/
      endpoints.ts
      keys.ts
    ui/
      OrderStatusTag.tsx
      OrderBadge.tsx
    lib/
      constants/
      helpers/
    tests/
      integration/
```

`entities` are usually lighter than `domains`: less UI orchestration, more stable data contracts and more reusable rules.

## Hook placement

Hooks are not a separate architectural layer and should not be grouped only because they start with `use`.

- in a compact slice, `model/hooks`, `api/hooks`, `ui/hooks` are acceptable;
- in a mature structure, hooks should live in more specific subfolders;
- `shared/hooks` is for universal technical hooks.

## Mature project example

```plain text
src/
  app/
    bootstrap/  config/  providers/  router/  store/  styles/
  pages/
    auth/  dashboard/  orders/  error/
  flows/
    order-cancellation/
  domains/
    orders/
      index.ts  ui/  model/  api/  lib/  tests/
    billing/
      ui/  model/  api/
    profile/
      ui/  model/
  entities/
    session/    model/  api/
    customer/   model/  api/  ui/
    permission/ model/
  shared/
    ui/  hooks/  libs/  typings/
```
