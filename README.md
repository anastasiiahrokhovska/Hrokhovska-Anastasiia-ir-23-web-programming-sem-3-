# Веб-програмування — лабораторні роботи 1–10 (варіант 6)

**Студентка:** Гроховська А. М., група ІР-23
**Викладач:** Іваськів Р. Р.
**Тема проєкту:** Trafalgar — сервіс онлайн-запису до лікарів

Кожна лабораторна — окремий коміт і гілка (`lab-1` … `lab-10`), тому зміни між роботами видно у вкладці **Commits** або через `git diff lab-1 lab-2`.

## Лабораторні роботи

| № | Тема | Папка | Гілка |
|---|------|-------|-----|
| 1 | Simple landing page | `landing/` | `lab-1` |
| 2 | Advanced landing (адаптивність, анімації) | `landing/` | `lab-2` |
| 3 | CRUD JS App: View page (sort, search, count) | `crud-app/` | `lab-3` |
| 4 | CRUD JS App: Create/Edit pages, валідація, модальне вікно | `crud-app/` | `lab-4` |
| 5 | CRUD JS App: Backend (REST API, fetch) | `crud-app/, server/` | `lab-5` |
| 6 | React.js: Home page | `react-app/` | `lab-6` |
| 7 | React.js: Catalog page, routing | `react-app/` | `lab-7` |
| 8 | React.js: Item page, стан, фільтри, пошук | `react-app/` | `lab-8` |
| 9 | React.js: підключення до REST API (axios, Loader) | `react-app/, server/` | `lab-9` |
| 10 | React.js: Redux, сторінка кошика | `react-app/` | `lab-10` |

## Лабораторна 1 — Simple landing page

Статичний лендинг Trafalgar: семантичні теги (`header`, `nav`, `main`, `section`, `footer`, `figure`), іменування класів за BEM, CSS-змінні для палітри. Адаптивність на цьому етапі не потрібна.

**Запуск:** відкрити `landing/index.html` у браузері.

## Лабораторна 2 — Advanced landing

- Повна адаптивність від 320px (iPhone 5s) до 2560px (4K): брейкпоінти 1100px, 768px, 360px у `css/responsive.css`.
- На малих екранах шапка згортається в «гамбургер» (`css/components/burger.css`, `js/menu.js`).
- П'ять анімацій у `css/animations.css`: поява hero-блоку, «плаваюча» ілюстрація, підняття карток при наведенні, плавна зміна кольору кнопок і посилань, поява секцій під час прокручування.
- CSS розбито на логічні файли: `base.css`, `components/`, `layout/`, `sections/`, `animations.css`, `responsive.css`.

**Запуск:** відкрити `landing/index.html` у браузері й змінювати ширину вікна.

## Лабораторна 3 — CRUD JavaScript App: View Page

Сторінка перегляду списку лікарів (сутність `Doctor`: ім'я, спеціальність, стаж, ціна консультації) на чистому JavaScript.

- **Сортування** за ціною консультації — `Array.sort()` (перемикач «Sort by consultation price»).
- **Пошук** за іменем — `Array.filter()`.
- **Підрахунок** сумарної ціни показаних лікарів — `Array.reduce()`.
- Робота з DOM винесена в `js/dom.js` (`querySelector`, `insertAdjacentHTML`), дані — у `js/data.js`, логіка — у `js/app.js`.

**Запуск:** відкрити `crud-app/index.html` у браузері.

## Лабораторна 4 — CRUD JavaScript App: Create/Edit Pages

- Додано сторінки `create.html` та `edit.html` з однією спільною логікою `js/form.js`.
- Валідація задана **HTML-атрибутами** (`required`, `minlength`, `maxlength`, `pattern`, `min`, `max`, `step`); JavaScript читає `ValidityState` кожного поля і формує зрозумілі повідомлення.
- Про помилки користувача інформує **стилізоване модальне вікно** (`js/modal.js`, `css/form.css`) замість `alert()` — закривається кнопкою, кліком по фону або клавішею Esc.
- До появи бекенду дані зберігаються в `localStorage` (`js/storage.js`).

**Запуск:** відкрити `crud-app/index.html`, далі «Create doctor» або «Edit» на картці.

## Лабораторна 5 — CRUD JavaScript App: Backend

- REST API на **Node.js + Express** (`server/index.js`), дані зберігаються у файлі `server/doctors.json`, CORS увімкнено пакетом `cors`.
- Усі операції CRUD виконуються відповідними HTTP-методами:

| Операція | Метод | URL |
|----------|-------|-----|
| Отримати всіх лікарів | `GET` | `/api/doctors` |
| Отримати одного лікаря | `GET` | `/api/doctors/:id` |
| Створити | `POST` | `/api/doctors` |
| Оновити | `PUT` | `/api/doctors/:id` |
| Видалити | `DELETE` | `/api/doctors/:id` |

- На фронтенді всі запити зібрані в `crud-app/js/api.js` (функція `baseFetch` на основі `fetch()`); `localStorage` більше не використовується.
- Сервер перевіряє дані й повертає `400` з описом помилок або `404`, якщо лікаря не знайдено.

**Запуск:**

```bash
cd server
npm install
npm start          # http://localhost:5000
```

Після цього відкрити <http://localhost:5000/> (сервер сам роздає `crud-app/`) або файл `crud-app/index.html`.

## Лабораторна 6 — React.js: Home page

- Проєкт створено через **create-react-app**; `public/index.html` не змінювався — уся розмітка написана на React.
- Лише **функціональні компоненти**, кожен в окремому файлі зі своїм CSS: `Header`, `Navigation`, `Hero`, `Tile`, `Footer` та сторінка `containers/Home`.
- Сторінка повторює wireframe: шапка з навігацією, hero-блок, три плитки, кнопка «View more», футер.

**Запуск:**

```bash
cd react-app
npm install
npm start          # http://localhost:3000
```

## Лабораторна 7 — React.js: Catalog page

- Додано сторінку каталогу `containers/Catalog`; список лікарів рендериться через `array.map()` з `src/data/doctors.js`.
- Маршрутизація на **react-router-dom**: `BrowserRouter`, `Routes`, `Route`, у навігації — `NavLink` з підсвіткою активної сторінки.
- Кожен UI-елемент має власний компонент: `PrimaryButton.jsx`, `Select.jsx`, `DoctorCard.jsx`, `CatalogFilters.jsx`.
- Фільтри, пошук і «View more» поки що лише відображаються (функціональність — у лабораторній 8).

## Лабораторна 8 — React.js: Item page

- Лікарі зберігаються в **контексті** `context/DoctorsContext.jsx` (`createContext` + `useState`), компоненти читають їх хуком `useContext` (обгортка `useDoctors`).
- **Home:** кнопка «View more» показує додаткові плитки на тій самій сторінці (`useState`).
- **Catalog:** працюють фільтри за спеціальністю, стажем і ціною (кнопка «Apply») та пошук за іменем.
- **Item:** нова сторінка `/catalog/:id` (`useParams`); «View more» на картці веде на сторінку відповідного лікаря, дані беруться з контексту. Ціна перераховується залежно від кількості консультацій.

## Лабораторна 9 — React.js: Connecting to REST API

- Усі HTTP-запити виконуються бібліотекою **axios** і зібрані в одному файлі `react-app/src/api/doctorsApi.js`.
- **Catalog:** список лікарів отримується з бекенду методом `GET /api/doctors`; фільтри передаються як URL-параметри, наприклад `GET /api/doctors?experience=10&price=60`. Пошук за іменем залишено на клієнті.
- **Item:** дані одного лікаря — `GET /api/doctors/:id`.
- Поки відповідь не отримана, показується компонент **`Loader`** (CSS-спінер). Щоб його було видно локально, сервер відповідає із затримкою 600 мс (`DELAY_MS`).
- Бекенд із лабораторної 5 розширено: фільтрація за query-параметрами та поле `description`.

**Запуск (два термінали):**

```bash
cd server && npm install && npm start        # API: http://localhost:5000
cd react-app && npm install && npm start     # SPA: http://localhost:3000
```

## Лабораторна 10 — React.js: Redux, Cart page

- Підключено **Redux** і **react-redux**; усі частини лежать в окремих файлах у `react-app/src/redux/`: `actionTypes.js`, `actions.js`, `reducers.js`, `store.js`, `selectors.js`.
- **Item:** «Add to cart» відправляє action `addToCart` через хук **`useDispatch`** — консультація потрапляє в redux store.
- **Cart:** товари беруться зі store хуком **`useSelector`** (без `connect()`); кнопки «+», «−» і «Remove» працюють через actions `incrementCount`, `decrementCount`, `removeFromCart` та reducer.
- У шапці біля «Cart» показується кількість доданих консультацій, на сторінці — загальна сума.

## Структура репозиторію

```
landing/      лабораторні 1–2 — лендинг (HTML, CSS, трохи JS)
crud-app/     лабораторні 3–5 — CRUD-застосунок на чистому JavaScript
server/       лабораторні 5 і 9 — REST API (Node.js + Express)
react-app/    лабораторні 6–10 — SPA на React (router, axios, redux)
```
