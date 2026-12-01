# Bang & Olufsen — адаптивний лендінг (лабораторна робота №10)

Фінальний проєкт курсу: лендінг **Bang & Olufsen** за макетом Figma, зверстаний на **Vite + Pug + SCSS** (збірка з лабораторної №9) за методологією **BEM + SMACSS**, без JavaScript і без фреймворків.

- **Варіант:** 1 — Bang & Olufsen, методологія BEM + SMACSS
- **Макет:** [Figma — BOSE New Version, сторінка `v2 B&O`](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6817-432)
- **Демо (GitHub Pages):** https://chopykliliia-glitch.github.io/landing-bang-olufsen/

## Вимоги до середовища

Node.js **20 або новіший** (LTS) і npm. Перевірити: `node -v`, `npm -v`.

## Команди

| Команда           | Що робить                                                                      |
| ----------------- | ------------------------------------------------------------------------------ |
| `npm install`     | Встановлює залежності й вмикає git-хуки (скрипт `prepare` → husky)             |
| `npm run dev`     | Dev-сервер Vite, зазвичай http://localhost:5173                                |
| `npm run build`   | Продакшн-збірка в `dist/` (мініфікований CSS, хешовані імена, префікси)        |
| `npm run preview` | Перегляд зібраного `dist/` (http://localhost:4173/landing-bang-olufsen/)       |
| `npm run lint`    | Stylelint для SCSS + `prettier --check` для всього проєкту                     |
| `npm run format`  | Форматує проєкт Prettier-ом                                                    |
| `npm run images`  | Генерує AVIF / WebP / JPEG у кількох ширинах з `src/assets/images-src` (sharp) |

## Структура проєкту

```
landing-bang-olufsen/
├── .github/workflows/deploy.yml   # збірка, лінт і публікація на GitHub Pages
├── .husky/pre-commit              # npx lint-staged
├── docs/                          # скриншоти для звіту (накладання на макет, W3C, PageSpeed)
├── scripts/images.mjs             # sharp: вихідники → AVIF/WebP/JPEG у 2–3 ширинах
├── src/
│   ├── assets/
│   │   ├── images-src/            # експорт з Figma у 2x (кадри як у макеті)
│   │   ├── images/                # згенеровані файли: product-beoplay-hx-600.avif …
│   │   └── favicon.svg            # монограма B&O з макета
│   ├── components/                # header, menu, footer, sections/*.pug
│   ├── data/                      # масиви об'єктів: site (меню, контакти), products, categories
│   ├── includes/                  # head, fonts, sprite.svg (логотип та іконки)
│   ├── layouts/main.pug           # базовий макет з блоками meta, title, styles, content, scripts
│   ├── mixins/                    # icon, burger, button, picture, section-title, product-card, category, field
│   ├── pages/index.pug            # сторінка, успадковує макет
│   └── styles/                    # BEM + SMACSS (див. нижче)
├── postcss.config.js              # Autoprefixer
├── vite.config.js                 # base для GitHub Pages, assetsInlineLimit: 0
└── package.json                   # browserslist, lint-staged, скрипти
```

## Декомпозиція сторінки на BEM-блоки

```
body
├── skip-link                       — «Skip to content», видно лише у фокусі
├── l-header                        — область шапки поверх hero
│   └── topbar                      — рядок: логотип + дії (той самий блок і в меню)
│       ├── logo (+ logo__img)
│       ├── phone-link              — іконка, номер з'являється при hover / focus
│       └── icon-button + burger    — мікс: розмір кнопки-іконки + лінії бургера
├── menu (nav, :target)             — оверлей Menu 320 / 744 / 1260
│   ├── topbar → logo, icon-button (закрити)
│   ├── menu__list / menu__link
│   └── menu__contacts → menu__phone, menu__cta
├── main
│   ├── hero                        — перший екран, h1, art direction
│   ├── recommended (l-section)     — section-title + список product-card
│   │   └── product-card            — picture, title, text, price
│   ├── categories (l-section)      — section-title + список category + button
│   │   └── category                — 2 зображення + назва
│   └── about (l-section)           — banner + section-title + текст на кремовому фоні
└── contact (footer, l-footer)      — section-title, contact-form, contacts
    ├── contact-form → field × 3, button
    └── contacts                    — телефон, email, адреса
```

Однакові за виглядом елементи — один блок: усі заголовки секцій — `section-title`, обидві кнопки — `button` (модифікатор `button--block` для кнопки форми), шапка сторінки й шапка меню — `topbar`, усі поля форми — `field` (модифікатор `field--textarea`).

## Архітектура стилів (BEM + SMACSS)

```
src/styles/
├── abstracts/   # токени (map-и), mq(), rem(), grid(), міксини — CSS не генерують
├── theme/       # :root — CSS custom properties, згенеровані з токенів через @each
├── base/        # reset і типографіка — лише селектори елементів, жодного класу
├── layout/      # l-container, l-grid (+ l-grid--debug, l-grid__sub), l-header, l-section, l-footer
├── modules/     # BEM-блоки: один блок — один файл (_product-card.scss, _menu.scss …)
├── state/       # глобальні стани: is-visually-hidden, стан «меню відкрите»
└── main.scss    # єдина точка входу
```

**Правила іменування**

- модулі — BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`;
- layout — префікс `l-` (`.l-grid`, `.l-section--spaced`);
- стани — префікс `is-` / `has-` (`.is-visually-hidden`); стани, що належать одному модулю, описані в самому модулі (`.menu:target`, `.button:active`, `.field__control:user-invalid`);
- зовнішні відступи й положення блоку задає батьківський блок через мікс: `article.product-card` лежить у `li.recommended__item`, заголовок — `h2.section-title.about__title`, кнопка — `a.button.categories__more`;
- без `id` у селекторах, без тегових селекторів поза `base/`, вкладеність ≤ 3, без `!important`.

Stylelint перевіряє це автоматично (`.stylelintrc.json`): `selector-class-pattern` під BEM з префіксами `l-` / `is-` / `has-`, `selector-max-id: 0`, `selector-max-type: 0` (крім `base/`, де навпаки `selector-max-class: 0`), `max-nesting-depth: 3`, `declaration-no-important`.

**Порядок каскаду** (`main.scss`): `theme → base → layout → modules → state`. Від загального до конкретного: спершу змінні, потім стилі елементів, великі області, модулі і в кінці стани, які мають перемагати модулі за рівної специфічності. `abstracts` підключається в кожному файлі через `@use '../abstracts' as *` і нічого не виводить у CSS.

## Дизайн-токени (з Figma Inspect)

| Група             | Значення                                                                                                                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Шрифти            | Manrope 400 / 700 (увесь текст), Inter 700 (номер телефону в hover шапки)                                                                                                                            |
| Кольори           | текст `#1B2129`, акцент `#F98921`, pressed `#010810`, фон полів `#F9F9F9`, кремовий `#FCFAEF`, placeholder `#7E7E83`, підпис `#9393A3`, контакти `#191919`, рамка hover `#DBDBDB`, помилка `#FC4646` |
| Заголовки h1 / h2 | 36 / 48 / 56 та 32 / 40 / 48px, bold, line-height 1                                                                                                                                                  |
| Текст             | 16 / 22px, letter-spacing 0.15px; підписи 14 / 20px; назва картки 18px bold; меню 22px bold                                                                                                          |
| Радіуси           | 4px (зображення), 8px (кнопки, поля)                                                                                                                                                                 |
| Висоти            | кнопка 56px, поле 48px, textarea 148px; шапка 72 / 96px; hero 568 / 993 / 720px                                                                                                                      |
| Вертикальний ритм | секції 64–96 / 120px, заголовок → вміст 48 / 56px, картки 40 / 56px                                                                                                                                  |
| Брейкпоінти       | 744px (`md`), 1260px (`lg`) — ширини фреймів макета; база — 320px                                                                                                                                    |

Токени живуть у `abstracts/_tokens.scss` як map-и, у `theme/_root.scss` перетворюються на custom properties (`--color-accent`, `--grid-columns`, `--section-gap` …), а на брейкпоінтах через `mq()` змінюються лише значення змінних.

## Модульна сітка

| Фрейм | Колонки | Колонка | Gutter | Поля  | Контент           |
| ----- | ------- | ------- | ------ | ----- | ----------------- |
| 320   | 2       | 130px   | 20px   | 20px  | 280px             |
| 744   | 6       | 80px    | 24px   | 72px  | 600px             |
| 1260  | 12      | 63px    | 24px   | 120px | 1020px (max 1260) |

> У фреймі `Info` для 744 написано «Gutter width: 64px», але фрейм `Grid` поруч має колонки 80px з кроком 104px, тобто gutter 24px (72 + 6 × 80 + 5 × 24 + 72 = 744). Реалізовано за фреймом `Grid`.

`.l-grid` — `display: grid; grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr))`, `column-gap: var(--grid-gutter)`, поля — `padding-inline: var(--grid-margin)`, `max-width: 1260px` і центрування. Параметри — у токенах, перемикаються лише через `mq()`.

Елементи стоять по колонках:

- картки Recommended: `span 2` / `span 6` / `span 4` (список — `l-grid__sub` з `grid-template-columns: subgrid`);
- категорії: два зображення по половині колонок — 1 + 1 / 3 + 3 / 6 + 6;
- кнопка View all: `span 2` / `span 6` / `span 4`;
- «Timeless»: заголовок `1 / span 3` (744) і `1 / span 6` (1260), текст `4 / span 3` і `8 / span 5`;
- контакти: форма `1 / span 6`, контакти `8 / span 5` на десктопі.

Hero, банер і кремовий фон секції «Timeless» — на всю ширину viewport (поза сіткою). Режим налагодження: додайте клас `l-grid--debug` до будь-якого `.l-grid` — колонки підсвітяться через `repeating-linear-gradient`.

## Зображення та кадрування (Image logic)

- **Hero:** десктоп — `FILL WIDTH`, по центру вертикально; мобільний і планшет — `FILL HEIGHT` з кадром, зсунутим як у макеті. Зроблено через `<picture>` з art direction: `hero-landscape` для `(min-width: 1260px)` і портретний кадр `hero-portrait` для вужчих екранів, плюс `object-fit: cover` і `object-position`. Hero-зображення без `lazy`, з `fetchpriority="high"`.
- **Банер:** `FILL WIDTH`, фіксована висота блоку 200 / 400 / 460px, положення кадру по вертикалі з макета (`object-position: 50% 72% / 70% / 79%`).
- **Картки й категорії:** продукти на світлому фоні `#F9F9F9`; кадр (масштаб і зсув) узято з макета. На 320 для двох карток і всіх категорій — окремий кадр (`-sm`), підключений через `<source media>`.
- Усі зображення — AVIF + WebP + JPEG, `srcset` / `sizes`, `width` / `height`, `loading="lazy"` нижче першого екрана. `npm run images` генерує їх з `src/assets/images-src`.
- Логотип і іконки (телефон, закрити) — SVG у спрайті з `<use>`, колір через `currentColor`. Бургер — інлайн-SVG із трьох ліній: стан hover (коротші верхня і нижня лінії) задано стилями, окремої картинки немає.

## Стани та доступність

- Меню без JavaScript: бургер — посилання на `#menu`, оверлей показується через `:target`, хрестик веде на `#top`. Перехід за пунктом меню теж закриває оверлей. Закрите меню має `visibility: hidden`, тож його посилання не потрапляють у Tab. Обмеження підходу: змінюється адреса (`#menu`), а фокус після закриття не повертається на бургер автоматично.
- Hover телефону (з'являється номер), hover бургера, кнопка default / hover / pressed (`:active`), поля default / hover / focus / filled (`:not(:placeholder-shown)`) / помилка (`:user-invalid`).
- `:focus-visible` для всіх інтерактивних елементів — помаранчева рамка 2px у стилі акцентного кольору макета.
- Кнопки-іконки мають `aria-label`, декоративні SVG — `aria-hidden`, змістовні фото — змістовний `alt`. Підписи полів візуально приховані (`is-visually-hidden`), поля мають `type`, `name`, `autocomplete`, `required`.
- Телефон і email — посилання `tel:` / `mailto:`.

## Pug

| Можливість           | Де використано                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------- |
| `extends` / `block`  | `layouts/main.pug` (блоки `meta`, `title`, `styles`, `content`, `scripts`) ← `pages/index.pug`           |
| `append` / `prepend` | `append meta` — description і Open Graph; `prepend styles` — шрифти перед основним стилем                |
| `include`            | шапка, меню, футер, кожна секція, SVG-спрайт, дані й міксини                                             |
| дані + `each`        | `data/*.pug`: пункти меню, товари, категорії (з вкладеними масивами зображень), рядки адреси             |
| міксини              | `+icon`, `+burger-icon`, `+button`, `+picture`, `+section-title`, `+product-card`, `+category`, `+field` |
| `block` у міксині    | `+button` — вкладений вміст замість тексту                                                               |
| `&attributes`        | `+icon(...)(class=…)`, `+button(...)(class=…, type='submit')`, `+section-title(...)(class=…)`            |
| `if` / `else`        | `+picture` (art direction, `eager`), `+button` (`<a>` чи `<button>`), `+field` (input чи textarea)       |
| `case` / `when`      | `+icon` — розміри для логотипа й іконок                                                                  |
| інтерполяція         | `#{…}` у ціні, `` `${…}` `` в атрибутах, умовний клас `class={ 'field--textarea': … }`                   |

## Якість

| Перевірка                                   | Результат                                                     |
| ------------------------------------------- | ------------------------------------------------------------- |
| `npm run lint` (Stylelint + Prettier)       | 0 помилок                                                     |
| W3C Validator (Nu Html Checker) для `dist/` | 0 помилок, 0 попереджень                                      |
| Lighthouse, Mobile                          | Performance 99, Accessibility 96, Best Practices 100, SEO 100 |
| Lighthouse, Desktop                         | Performance 99, Accessibility 96, Best Practices 100, SEO 100 |

Accessibility 96, а не 100, через кольори макета: білий текст на помаранчевій кнопці `#F98921` (контраст 2.4:1) і сірі підписи `#9393A3` (3:1). Це кольори з Figma, тож вони збережені.

Скриншоти перевірок опублікованої сторінки (з видимою адресою):

- W3C Validator: `docs/w3c.png`
- PageSpeed Insights Mobile / Desktop: `docs/pagespeed-mobile.png`, `docs/pagespeed-desktop.png`

## Pixel perfect

Звірка накладанням скриншота макета (50 % прозорості) на сторінку в трьох ширинах:

| 320                                | 744                                | 1260                                 |
| ---------------------------------- | ---------------------------------- | ------------------------------------ |
| ![320](docs/pixel-perfect-320.jpg) | ![744](docs/pixel-perfect-744.jpg) | ![1260](docs/pixel-perfect-1260.jpg) |

Відхилення позицій блоків — до 3px на 320 і 1260. На 744 усе до першої картки збігається до 1px, далі сторінка вища за макет на ~24px: у макеті під текстом першої картки відступ до ціни 34px, а в двох інших — 12px. Це неточність макета; у верстці відступ однаковий (12px) для всіх карток.

Ще одна неточність макета: email у фреймах 744 і 1260 — `hello@nothing.com`, у фреймі 320 — `hello@bang&olufsen.com` (невалідна адреса). Використано варіант з 744 / 1260.

## Публікація

GitHub Actions (`.github/workflows/deploy.yml`) на кожен push у `main` виконує `npm ci`, `npm run lint`, `npm run build` і публікує `dist/` на GitHub Pages. `base: '/landing-bang-olufsen/'` задано у `vite.config.js`. Папки `dist` і `node_modules` у репозиторій не потрапляють.
