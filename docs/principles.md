# 1. Principles and philosophy

::: tip
This section explains why the architecture is structured this way. If there is a dispute about code placement or boundaries, the answer should usually come from these principles, not from a single example.
:::

## Purpose

The document describes the target frontend application architecture. The goal is to define a stable standard for future enterprise applications:

- domain-oriented decomposition instead of feature-oriented decomposition;
- isolated domains with explicit dependency rules;
- shared infrastructure in predictable places;
- testable business logic outside UI where possible;
- a structure that can be further decomposed.

## Core principles

### 1. Domains are the center of the application

The architecture is oriented around domains, not features. For enterprise applications, business domains are more important than isolated features. The main decomposition unit is the domain because domains reflect product language, ownership boundaries and the path to further scaling.

Examples: `domains/orders`, `domains/customers`, `domains/invoices`.

### 2. Domain isolation is mandatory

Domains must not depend on each other directly. If two domains need shared business logic or a shared data contract, it should not be moved to `shared` and should not be imported from one domain into another.

Instead:

- logic owned by one domain stays inside that domain;
- logic used by several domains can be promoted to `entities`;
- long cross-domain orchestration can be moved to `flows`.

### 3. `shared` is not a business layer

`shared` exists only for code without domain meaning.

| Good candidates for `shared` | Bad candidates for `shared` |
| --- | --- |
| Universal UI | Order-specific rules |
| Technical hooks | Customer-specific selectors |
| Transport helpers | Invoice-specific permission checks |
| Date and string utilities | Domain scenario orchestration |
| Common infrastructure | Product business logic |

### 4. Code should stay close to its owner

Do not move code to `entities` or `shared` too early.

- if logic belongs to one domain, it stays in that domain;
- promote it only after a second real consumer appears or after a stable system contract emerges.

### 5. The architecture should remain decomposable

You do not have to build micro-frontends now, but the architecture should keep that path open.

- `domains` are the main decomposition units;
- `entities` should stay small and stable;
- cross-domain imports are forbidden;
- orchestration should stay explicit.

### 6. The client should not compensate for system inconsistency

Normalization, mapping, adapters and extra client-side transformations should be minimized. If frontend has to heavily transform data between several internal forms, it often indicates inconsistent system contracts.

Additional transformations are acceptable for isolating an external contract, preparing data for a specific form or representing local UI state. Heavy normalization without a reason, several sequential transformations of the same entity and shifting contract consistency responsibility to frontend are undesirable.

## Dependency rules

The main goal is to preserve domain isolation and prevent architecture erosion through convenient but unmanaged imports.

```plain text
app      -> pages, flows, domains, entities, shared
pages    -> flows, domains, entities, shared
flows    -> domains, entities, shared
domains  -> entities, shared
entities -> shared
shared   -> no domain layers
```

Forbidden dependencies:

```plain text
domains  -> domains
entities -> domains
entities -> pages
flows    -> pages
shared   -> entities, domains, pages, app
```

## Public API of slices

Each slice must have an explicit public API.

- external code can import only explicitly published entry points;
- deep imports into another slice are forbidden;
- internal slice files can use relative imports between each other.

Allowed:

```ts
import { OrderDetails } from '@/domains/orders';
import { orderQueries } from '@/entities/order';
```

Forbidden:

```ts
import { canEditOrder } from '@/domains/orders/model/permissions/canEditOrder';
import { orderKeys } from '@/entities/order/api/keys';
```

A slice can have one entry point or several explicit entry points: `index.ts`, `api.ts`, `testing.ts`.

## Data flow

```plain text
page
  -> page composition
  -> flow/domain ui
  -> flow/domain model
  -> entity/api or domain/api
  -> transport layer
  -> backend

backend response
  -> entity/api or domain/api
  -> entity/model and/or flow/domain model
  -> flow/domain ui
  -> page
```

Each layer works only with its neighbor. `pages` do not call `api` directly. `shared` does not know about `domains`. The implementation tool does not change the data flow.
