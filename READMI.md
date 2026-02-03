# SPA Router на чистом JavaScript

Лёгковесный SPA-роутер с динамической подгрузкой HTML, CSS и JS, поддержкой layout (header/footer) и навигацией без перезагрузки страницы.


## Структура проекта

src/
├─ layout/
│ ├─ header.html
│ ├─ footer.html
│ └─ header.js
├─ pages/
│ ├─ home.html
│ └─ 404.html
├─ pages-js/
│ ├─ home.js
│ └─ 404.js
├─ pages-css/
│ ├─ home.css
│ └─ 404.css



## Пример маршрутов

```js
const routes = {
  "/": {
    page: () => import("./pages/home.html?raw"),
    js: () => import("./pages-js/home.js"),
    css: () => import("./pages-css/home.css")
  },
  "/404": {
    page: () => import("./pages/404.html?raw"),
    js: () => import("./pages-js/404.js"),
    css: () => import("./pages-css/404.css")
  }
}




---

## 4. Использование

```markdown
## Как использовать

1. Загружаем layout (header/footer):

```js
await loadLayout()


loadPage(location.pathname)


<a href="/about" data-link>О нас</a>




---

## 5. Советы по стилям

```markdown
## Стили

- Header и footer можно стилизовать как обычные элементы CSS
- CSS страниц можно подключать отдельно
- Чтобы стили страниц не ломали layout, оборачивайте страницы в `div.page`



## Добавление новой страницы

1. Создать файлы:
pages/about.html
pages-js/about.js
pages-css/about.css

2. Добавить роут в `main.js`:
```js
"/about": {
  page: () => import("./pages/about.html?raw"),
  js: () => import("./pages-js/about.js"),
  css: () => import("./pages-css/about.css")
}


