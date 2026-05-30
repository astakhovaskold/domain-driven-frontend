# 7. Path to micro-frontends

::: info
The architecture is designed to keep the path to micro-frontends open. It records decisions that avoid blocking that scenario in the future.
:::

## What the architecture already solves

The main problem in projects moving to micro-frontends is not Module Federation. The real problem is blurred boundaries: domains depend on each other, `shared` contains business logic, public APIs are not explicit.

| What micro-frontends need | What already exists |
| --- | --- |
| Clear domain boundaries | Isolated `domains/` without cross-domain imports |
| Explicit public API of every slice | `index.ts` with explicit exports |
| `shared` without business logic | `shared/` contains only technical code |
| API classes with overridable settings | Domain API can override base settings |
| Stable cross-domain layer | `entities/` as a place for host contracts |

## Decisions still required

### 1. `contract/` folder

`shared/` remains technical and domain-neutral. A new root layer appears:

```plain text
contract/
  session/      # user session types and access hook
  permissions/  # permission types and check utilities
  query/        # QueryClient singleton
  router/       # route registration contract
```

A remote imports only from `contract/`, never directly from host `entities/`.

### 2. Singletons through Module Federation `shared`

```ts
federation({
  shared: {
    react: { singleton: true, requiredVersion: '^18' },
    'react-dom': { singleton: true, requiredVersion: '^18' },
    '@tanstack/react-query': { singleton: true },
    zustand: { singleton: true },
  },
});
```

`QueryClient` is a singleton in the host and is passed through `contract/query`. Otherwise caches are isolated and cross-domain invalidation does not work.

### 3. Routing contract

Host controls top-level routes. Remote exposes one lazy component through its `index.ts`.

```ts
// host: app/router/routes.ts
{
  path: '/orders',
  component: React.lazy(() => import('orders_remote/OrdersApp')),
}

// remote: domains/orders/index.ts
export { OrdersApp } from './ui/OrdersApp';
```

## Structure after extracting a remote

```plain text
# host application
src/
  app/
  contract/
  pages/
  entities/
  shared/

# orders remote application
src/
  domains/orders/
  entities/
  shared/
```

## What does not change

- domains do not depend on each other;
- `index.ts` remains the public API of the slice;
- `shared/` contains no business logic;
- CRUD naming and slice structure remain the same.
