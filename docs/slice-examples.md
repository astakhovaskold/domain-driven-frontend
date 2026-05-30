# 6. Slice population examples

::: tip
Structure guidelines and examples of pure logic.
:::

## `model/` structure

Compact version:

```plain text
domains/orders/model/
  hooks/
    useOrderFilters.ts
    useOrderForm.ts
  selectors/
    getVisibleOrders.ts
  validation/
    orderFormSchema.ts
```

Expanded version:

```plain text
domains/orders/model/
  selectors/
    getVisibleOrders.ts
    getOrderSummary.ts
  use-cases/
    submitOrderCancellation.ts
    prepareOrderDetails.ts
    hooks/
      useOrderForm.ts
  permissions/
    canEditOrder.ts
    canCancelOrder.ts
    canViewOrderPrices.ts
    hooks/
      useOrderAccess.ts
  validation/
    orderFormSchema.ts
    validateOrderDateRange.ts
  rules/
    isOrderEditable.ts
    isOrderCancelable.ts
  store/
    orderFiltersStore.ts
  types.ts
```

## `model/` code examples

### `selectors/` - derived data

```ts
export function getVisibleOrders(orders: Order[], filters: OrderFilters): Order[] {
  return orders.filter(order => {
    if (filters.status && order.status !== filters.status) return false;
    if (filters.search && !order.number.includes(filters.search)) return false;
    return true;
  });
}
```

### `use-cases/` - scenario functions

```ts
export async function submitOrderCancellation(params: {
  order: Order;
  reason: string;
  cancel: (payload: CancelOrderPayload) => Promise<void>;
}) {
  if (!canCancelOrder(params.order)) {
    throw new Error('Order cannot be cancelled');
  }

  await params.cancel({ orderId: params.order.id, reason: params.reason });
}
```

### `permissions/` and `rules/` - pure behavior functions

```ts
export function canEditOrder(user: SessionUser, order: Order): boolean {
  if (user.role === 'admin') return true;
  return user.role === 'manager' && order.status === 'draft';
}

export function isOrderCancelable(order: Order): boolean {
  return order.status === 'draft' || order.status === 'pending';
}
```

## `api/` structure

```plain text
domains/orders/api/
  dto/
    OrderDto.ts
    mapOrderDto.ts
  queries.ts
  mutations/
    create.ts
    cancelOrder.ts
    updateOrder.ts
  endpoints.ts
  keys.ts
```

`api/dto` is used only when the external contract cannot be used directly.

## Public API of a slice

```ts
// allowed
import { OrderItem } from '@/domains/orders';

// forbidden
import { OrderItem } from '@/domains/orders/ui/item/OrderItem';
```

```ts
// explicit index.ts, not a barrel
export { OrderItem } from './ui/item/OrderItem';
export { orderQueries } from './api/queries';
```

## Page composition example

```tsx
export function OrderItemPage() {
  return (
    <PageLayout>
      <OrderHeader />
      <OrderItem />
      <OrderHistory />
    </PageLayout>
  );
}
```

`pages` compose blocks from domains and do not contain business logic.
