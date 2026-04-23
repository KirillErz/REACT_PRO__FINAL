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

## Примечания

- Для порталов модальных окон в `public/index.html` добавлен контейнер `<div id="modal-root"></div>`.
- В проекте используется RTK Query для сетевых запросов (`productsApi`, `authApi`).
