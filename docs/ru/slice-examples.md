# 6. Примеры наполнения срезов

::: tip
Ориентиры по структуре и примеры чистой логики.
:::

## Структура `model/`

Компактный вариант:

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

Развёрнутый вариант:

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

## Примеры кода `model/`

### `selectors/` - производные данные

```ts
export function getVisibleOrders(orders: Order[], filters: OrderFilters): Order[] {
  return orders.filter(order => {
    if (filters.status && order.status !== filters.status) return false;
    if (filters.search && !order.number.includes(filters.search)) return false;
    return true;
  });
}
```

### `use-cases/` - функции сценариев

```ts
export async function submitOrderCancellation(params: {
  order: Order;
  reason: string;
  cancel: (payload: CancelOrderPayload) => Promise<void>;
}) {
  if (!canCancelOrder(params.order)) {
    throw new Error('Заказ нельзя отменить');
  }

  await params.cancel({ orderId: params.order.id, reason: params.reason });
}
```

### `permissions/` и `rules/` - чистые функции поведения

```ts
export function canEditOrder(user: SessionUser, order: Order): boolean {
  if (user.role === 'admin') return true;
  return user.role === 'manager' && order.status === 'draft';
}

export function isOrderCancelable(order: Order): boolean {
  return order.status === 'draft' || order.status === 'pending';
}

export function validateOrderDateRange(startDate: string, endDate: string): boolean {
  return new Date(startDate).getTime() <= new Date(endDate).getTime();
}
```

### React-обёртки над логикой

```ts
export function useOrderAccess(user: SessionUser, order: Order) {
  return {
    canEdit: canEditOrder(user, order),
    canCancel: canCancelOrder(user, order),
    canViewPrices: canViewOrderPrices(user),
  };
}
```

Если это просто чтение данных - `api`. Если чистая функция без React - `rules`, `selectors` или `validation`.

## Структура `api/`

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

`api/dto` используется только если внешний контракт нельзя использовать напрямую.

```ts
export interface OrderDto {
  id: string;
  number: string;
  status_code: 'draft' | 'pending' | 'done';
  total_amount: number;
}

export function mapOrderDto(dto: OrderDto): Order {
  return {
    id: dto.id,
    number: dto.number,
    status: dto.status_code,
    totalAmount: dto.total_amount,
  };
}
```

## Структура среза `flows`

```plain text
flows/
  order-cancellation/
    index.ts
    model/
      use-cases/
        runOrderCancellation.ts
```

## Структура среза `entities`

```plain text
entities/customer/
  model/
    rules/
      canArchiveCustomer.ts
    selectors/
      getCustomerDisplayName.ts
  api/
    dto/
      CustomerDto.ts
      mapCustomerDto.ts
    queries/
      customerQueries.ts
    endpoints.ts
```

Отличие от `domains`: меньше сценарной оркестрации, меньше UI-логики, больше стабильных контрактов и переиспользуемых правил.

## Публичный API среза

```ts
// допустимо
import { OrderItem } from '@/domains/orders';

// недопустимо
import { OrderItem } from '@/domains/orders/ui/item/OrderItem';
```

```ts
// index.ts среза - явный, не barrel
export { OrderItem } from './ui/item/OrderItem';
export { orderQueries } from './api/queries';
```

## Пример сборки страницы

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

`pages` собирает блоки из доменов, не содержит бизнес-логику.
