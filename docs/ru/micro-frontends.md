# 7. Путь к микрофронтам

::: info
Архитектура спроектирована так, чтобы оставлять путь к микрофронтам открытым. Это фиксация решений, которые не закрывают такой сценарий в будущем.
:::

## Что уже решено архитектурой

Главная проблема перехода к микрофронтам - не Module Federation, а размытые границы: домены зависят друг от друга, `shared` набит бизнес-логикой, нет явных публичных API.

| Что нужно для микрофронтов | Что уже есть |
| --- | --- |
| Чёткие границы между доменами | Изолированные `domains/` без междоменных импортов |
| Явный публичный API каждого среза | `index.ts` с явным экспортом |
| `shared` без бизнес-логики | `shared/` содержит только технический код |
| API-классы с переопределением настроек | Доменный API может переопределить базовые настройки |
| Стабильный междоменный слой | `entities/` как место для host-контракта |

## Что потребует решений

### 1. Папка `contract/`

`shared/` остаётся техническим, доменно-нейтральным кодом. В корне появляется новый слой:

```plain text
contract/
  session/      # типы и хук доступа к сессии пользователя
  permissions/  # типы прав и утилиты проверки
  query/        # синглтон QueryClient
  router/       # контракт регистрации маршрутов
```

Remote импортирует только из `contract/`, никогда напрямую из `entities/` хоста.

### 2. Синглтоны через Module Federation `shared`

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

`QueryClient` - синглтон в host, передаётся через `contract/query`. Иначе кэши изолированы и инвалидация между доменами не работает.

### 3. Контракт роутинга

Host управляет верхним уровнем маршрутов. Remote отдаёт один lazy-компонент через свой `index.ts`.

```ts
// host: app/router/routes.ts
{
  path: '/orders',
  component: React.lazy(() => import('orders_remote/OrdersApp')),
}

// remote: domains/orders/index.ts
export { OrdersApp } from './ui/OrdersApp';
```

## Структура после выделения remote

```plain text
# host-приложение
src/
  app/
  contract/
  pages/
  entities/
  shared/

# remote-приложение orders
src/
  domains/orders/
  entities/
  shared/
```

## Что не меняется

- домены не зависят друг от друга;
- `index.ts` остаётся публичным API среза;
- `shared/` не содержит бизнес-логику;
- CRUD-именование и структура срезов не меняются.
