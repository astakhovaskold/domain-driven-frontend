# 3. Layers and slices

::: tip
This section combines top-level layer responsibilities and internal folder semantics inside a slice.
:::

## Layer responsibilities

### `app` - global configuration and startup

Application startup, providers, routing, global state store, configuration, theme, global styles and application-level initialization.

### `pages` - route-level composition

Pages compose screens from domains, `flows` and infrastructure, but must not become a second business layer.

| Responsibility | Should not live in `pages` |
| --- | --- |
| Route entry points | Cross-domain business orchestration |
| Layout composition | Reusable user scenarios |
| Route guards | Logic outside a specific route |
| Page loading and error states | Domain business rules |

### `flows` - cross-domain scenarios and orchestration

Optional layer used only when several domains or `entities` need coordination. It does not contain a stable domain model or logic of a single domain.

### `domains` - main product units

Describe user contexts and business scenarios. They may contain UI, scenario orchestration, local business logic and local data access.

### `entities` - stable system capabilities and shared contracts

Exist only when something becomes a reusable application block for several domains.

Examples: `entities/session`, `entities/customer`, `entities/permission`, `entities/attachment`.

### `shared` - technical universal code

Base UI components, universal hooks, infrastructure libraries, shared helpers, UI primitives and technical constants.

## Internal folder semantics

Short rules:

- rule, scenario, access, validation, behavior - `model`;
- read, write, DTO, endpoint, query key - `api`;
- small helper without behavioral meaning - `lib`;
- rendering - `ui`.

### `ui` - presentation

Components, sections, presentation hooks, route fragments and presentation composition.

### `model` - slice behavior

`model` means behavior, not data schema. It can contain state, business rules, use cases, derived data, selectors, UI data orchestration, form schemas, validation, permission checks and pure behavior functions.

Typical folders: `selectors/`, `use-cases/`, `permissions/`, `validation/`, `rules/`, `store/`, `mappers/`.

### `api` - external contracts and data access

Endpoint factories, query key factories, DTO, mutations and transport adapters.

Typical folders: `queries/`, `mutations/`, `dto/`, `adapters/`.

::: warning
If a slice gets too many `mappers`, `adapters` and `formatters`, check the system contract and backend boundary.
:::

### `lib` - local helper code

Constants, formatters, small helpers and local utilities. If the code expresses a business rule, it belongs in `model`.

### `tests` - slice-level tests

Integration tests, component tests and scenario tests. See [Testing](./testing.md).

## Code promotion rules

- belongs to one domain - stays in the domain;
- needed by several domains as a stable application block - `entities`;
- needed by several domains as a process or coordination - `flows`.

## Export rules

Barrel files like `export * from './'` are forbidden. If a slice uses `index.ts`, exports must remain explicit.

Good:

```ts
export { OrderList } from './ui/OrderList';
export { orderQueries } from './api/queries';
```

Bad:

```ts
export * from './ui';
export * from './model';
```

## Business logic and components

Simple local business logic may stay inside a component. When behavior becomes meaningful, reusable or separately testable, move it to `model`.
