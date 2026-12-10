# Владислава Новак — Face Therapist

Односторінковий сайт для косметології та букально-скульптурного масажу
обличчя у Львові. HTML + CSS + JavaScript без збірки, готовий до GitHub Pages.

**Живий сайт:** <https://des3uct0r.github.io/vladyslava-cosmetology/>

## Запуск локально

Відкрийте `index.html` у браузері або підніміть простий сервер:

```bash
python -m http.server 8000
```

Далі — <http://localhost:8000>.

## Публікація на GitHub Pages

1. Створіть репозиторій і завантажте вміст папки в гілку `main`
   (`index.html` має бути в корені).
2. **Settings → Pages → Source: Deploy from a branch → main → / (root)**.
3. Зачекайте 1–2 хвилини. Адреса: `https://<username>.github.io/<repo>/`.

`.nojekyll` уже додано.

## Структура

```
index.html                 сторінка, мета-теги, JSON-LD
assets/css/style.css       дизайн-система, адаптив, анімації
assets/js/main.js          меню, scroll-сцена, акордеони, форма
assets/img/                фото (WebP, 2 розміри), логотип, og.jpg
favicon.svg                іконка сайту
scripts/prepare_images.py  підготовка фото та графіки з info/
```

## Що замінити перед публікацією

| Що | Де | Зараз |
|---|---|---|
| Телефон | `index.html`, JSON-LD, `tel:` | `+380 67 123 45 67` (демо) |
| Email для заявок | `assets/js/main.js` (`mailto:`) | `hello@vladyslava.example` (заглушка) |
| Локація | `index.html` | «Львів, центр», точна адреса після підтвердження |
| Домен | `canonical`, `og:url`, `og:image`, JSON-LD, `robots.txt`, `sitemap.xml` | `https://des3uct0r.github.io/vladyslava-cosmetology/` |

Instagram уже вказано реальний: `@vladyslava.face.therapist`.

Форма не має бекенду: вона формує лист через `mailto:` і відкриває поштовий
клієнт. Для повноцінної відправки підключіть Formspree, Getform або власний
endpoint.

## Контент і фото

- Тексти про метод, етапи процедури, протипоказання, ціни (2 000 ₴ за сеанс,
  17 000 ₴ за курс із 10) та розповідь про Владиславу — з папки `info/`.
- Фото — з особистого архіву Владислави Новак (`info/`), оброблені у WebP.
- Логотип взято з наданого бренд-зображення, чорне тло прибрано.

## Дизайн і технічні рішення

- Палітра: тіффані `#0ABAB5` (основний), бордо `#6D1B34` (другорядний),
  теплий папір `#F7F2EA` як тло.
- Типографіка: Playfair Display + Inter (кирилиця).
- Scroll-сцена процедури з трьома кадрами (sticky, 320svh) — власний
  `requestAnimationFrame`-цикл, без бібліотек.
- Доступність: skip-link, семантичні заголовки, `aria-*`, видимий фокус,
  контраст AA, тап-зони 44 px, `prefers-reduced-motion`.
- SEO: `title`/`description`, Open Graph, JSON-LD `BeautySalon`, `lang="uk"`,
  alt-тексти, lazy-loading.

Скіли, використані під час роботи: `ui-ux-pro-max` (дизайн-система,
типографіка, чекліст), `scrolltide-ai-studio` (принципи scroll-driven сцени
та house style), локальний browser-check для перевірки на 390/768/1280/1440.
