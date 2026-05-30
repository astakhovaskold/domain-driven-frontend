# 5. Testing

::: info
This section defines recommendations for test placement. Testing approach, distribution, stack and infrastructure remain team conventions.
:::

## Placement rules

Use a hybrid approach: a test lives where it makes the most sense.

## Co-located tests

Best for unit tests of pure logic: the test stays next to the file it tests.

```plain text
domains/orders/model/rules/
  canCancelOrder.ts
  canCancelOrder.test.ts
```

Good candidates: `rules/`, `selectors/`, `validation/`, `permissions/`, isolated `use-cases/` and pure helpers.

## Local `tests/` folder

For tests wider than one file: integration tests, component tests and slice-level scenario tests.

```plain text
domains/orders/tests/
  integration/
  component/
```

## E2E tests

Top-level directory outside `src/`:

```plain text
tests/e2e/
```

or

```plain text
e2e/
```
