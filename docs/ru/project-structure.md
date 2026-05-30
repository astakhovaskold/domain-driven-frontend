# 2. Структура проекта

::: info
Раздел показывает, как правила из принципов отображаются в каталогах и файлах.
:::

## Целевая верхнеуровневая структура

```plain text
src/
  app/
  pages/
  flows/      # optional
  domains/
  entities/
  shared/
```

`flows` является опциональным слоем и может отсутствовать в проекте.

## Верхнеуровневые каталоги

### `src/app` - глобальная настройка

```plain text
app/
  bootstrap/
  providers/
  router/
  store/
  config/
  styles/
```

Запуск приложения, корневые провайдеры, маршрутизация, глобальное состояние, конфигурация окружения, стили и темы.

### `src/pages` - точки входа маршрутов

Отвечают за маршрут и композицию экрана. Для CRUD-маршрутов рекомендуется единое именование: `list/`, `item/`, `create/`, `update/`.

### `src/flows` - междоменная оркестрация

Появляются только тогда, когда нужен переиспользуемый процесс, связывающий несколько доменов или `entities`.

### `src/domains` - главные бизнес-срезы

Каждый домен владеет своим пользовательским сценарием и локальной бизнес-логикой.

### `src/entities` - стабильные междоменные возможности

`entities` появляются только при реальном переиспользовании. Это не зеркало всех доменов.

### `src/shared` - универсальный код без бизнес-владельца

```plain text
shared/
  ui/
  hooks/
  libs/
  typings/
  assets/
```

## Минимальная структура среза

```plain text
domains/
  orders/
    ui/
    model/
    api/      # optional
    lib/      # optional
```

## Расширенная структура среза

::: warning
Это верхняя граница, а не обязательный чеклист. Срез должен содержать только нужные папки.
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

Дополнительные подпапки, которые не являются стандартом по умолчанию: `model/mappers/`, `api/dto/`, `api/adapters/`.

## Entity-срез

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

`entities` обычно легче, чем `domains`: меньше UI-оркестрации, более стабильные контракты данных, больше переиспользуемых правил.

## Размещение хуков

Хуки не являются отдельным архитектурным слоем и не должны группироваться только потому, что начинаются с `use`.

- в компактном срезе допустимы `model/hooks`, `api/hooks`, `ui/hooks`;
- в развитой структуре хуки лежат в более конкретных подпапках;
- `shared/hooks` - для универсальных технических хуков.

## Пример зрелого проекта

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
