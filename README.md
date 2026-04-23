# REACT_PRO_final_project_base

Интернет-магазин на React + TypeScript с архитектурой в стиле Feature-Sliced Design (FSD): авторизация, каталог, избранное, карточка товара, отзывы, корзина.

## Технологии

- React 18
- TypeScript
- React Router v6 (`createBrowserRouter`)
- Redux Toolkit + RTK Query
- React Hook Form + Yup
- Material UI (MUI)
- CSS Modules
- Webpack 5
- Esbuild (альтернативная сборка)
- ESLint + Prettier + Stylelint + Husky + lint-staged

## Архитектура проекта

Проект организован по слоям FSD:

- `app` — точка входа приложения, глобальные провайдеры, роутер, store
- `pages` — страницы маршрутов
- `widgets` — крупные композиционные блоки страницы (Header, Footer, списки)
- `features` — пользовательские сценарии (auth, лайк, поиск, рейтинг, корзина)
- `entities` — бизнес-сущности и их базовая логика (user, product, cart)
- `shared` — переиспользуемая инфраструктура и UI (api, hooks, utils, базовые компоненты)

### Структура `src`

```text
src/
  app/
    providers/
      router/
      store/
  pages/
    HomePage/
    ProductPage/
    CartPage/
    FavoritesPage/
    SignInPage/
    SignUpPage/
    ProfilePage/
    NotFoundPage/
  widgets/
    Header/
    Footer/
    CardList/
    ReviewList/
  features/
    auth/
      model/
      sign-in/
      sign-up/
    cart/
    product-card/
    product-like/
    rating/
    review/
    search/
  entities/
    user/
    product/
    cart/
  shared/
    api/
    assets/
    hooks/
    store/
    types/
    ui/
      Button/
      Input/
      Loader/
      Modal/
      ...
    utils/
```

## Установка и запуск

### Требования

- Node.js 18+
- npm

### Локальный запуск (dev)

```bash
npm install
npm run start
```

Dev-сервер запускается через Webpack Dev Server.

## Сборка

### Основная сборка (Webpack)

```bash
npm run build
```

Результат: папка `dist/`.

### Альтернативная сборка (Esbuild)

```bash
npm run build:esbuild
```

Результат: папка `dist-esbuild/`.

Конфиг альтернативной сборки: `esbuild.config.js`.

## Проверка качества кода

```bash
npm run lint
npm run stylelint
npm run format
```

Комплексная проверка перед коммитом:

```bash
npm run test
```

## Полезные npm-скрипты

- `npm run start` — запуск dev-сервера
- `npm run build` — production-сборка через Webpack
- `npm run build:esbuild` — production-сборка через Esbuild
- `npm run lint` — ESLint
- `npm run stylelint` — Stylelint
- `npm run format` — Prettier
- `npm run test` — stylelint + lint + format

## Какие изменения были сделаны

### 1) Рефакторинг архитектуры под FSD

- Создана и актуализирована структура слоев `app / pages / widgets / features / entities / shared`.
- Перенесены провайдеры в `app/providers`:
  - `router`
  - `store`
  - `rootReducer`
- Из `shared/ui` вынесена бизнес-логика в соответствующие слои:
  - `Rating`, `Search`, `Sort` перенесены в `features`.
  - `ReviewForm` перенесена в `features/review/add-review`.
  - `Card` перенесена в `entities/product`.
- Формы авторизации перенесены из `widgets` в `features/auth`:
  - `features/auth/sign-in`
  - `features/auth/sign-up`
- `authApi` перенесен из `shared/api/queries` в `features/auth/model`.
- Сущность корзины (`cart`) приведена к entity-уровню данных, а пользовательские действия/счетчики вынесены в `features/cart`.

### 2) Модальное окно через Portal

- В `public/index.html` добавлен контейнер портала: `<div id="modal-root"></div>`.
- Реализован `shared/ui/Modal` через `ReactDOM.createPortal`.
- Реализовано закрытие модалки:
  - по кнопке-крестику
  - по клику вне области модалки
  - по клавише `Esc`
- Добавлена корректная работа с фокусом:
  - при открытии фокус ставится на кнопку закрытия
  - при закрытии фокус возвращается на элемент-триггер

### 3) Логика авторизации через модалку

- В `SignInForm` добавлен дополнительный шаг подтверждения:
  - при нажатии `Sign In` открывается модалка с вопросом «Вы любите собак?»
  - ответ «Да» выполняет вход
  - ответ «Нет» закрывает модалку и оставляет пользователя на странице авторизации

### 4) Оптимизация рендеров

- Добавлены `React.memo` для компонентов, получающих стабильные props.
- В местах со списками и вычислениями добавлены `useMemo`/`useCallback`:
  - списки товаров
  - списки корзины
  - обработчики и вычисления в связанных UI-блоках

### 5) Альтернативная сборка

- Добавлен альтернативный конфиг: `esbuild.config.js`.
- Добавлен npm-скрипт: `npm run build:esbuild`.
- Результат альтернативной сборки складывается в `dist-esbuild/`.

## Примечания

- Для порталов модальных окон в `public/index.html` добавлен контейнер `<div id="modal-root"></div>`.
- В проекте используется RTK Query для сетевых запросов (`productsApi`, `authApi`).
