# Владислава Новак - Face Therapist

Односторінковий сайт для косметології та букально-скульптурного масажу
обличчя у Львові. HTML + CSS + JavaScript без збірки, готовий до GitHub Pages.

**Живий сайт:** <https://vladyslavanovak.lviv.ua/>

## Запуск локально

Відкрийте `index.html` у браузері або підніміть простий сервер:

```bash
python -m http.server 8000
```

Далі - <http://localhost:8000>.

## Публікація на GitHub Pages

1. Завантажте вміст папки в гілку `main` (`index.html` має бути в корені).
2. **Settings → Pages → Source: Deploy from a branch → main → / (root)**.
3. Зачекайте 1–2 хвилини. Сайт відкривається на кастомному домені
   `https://vladyslavanovak.lviv.ua/` (файл `CNAME`).

`.nojekyll` уже додано. `google1a1ba6aebea37dc9.html` - підтвердження Google Search Console, його видаляти не можна.

## Структура

```
index.html                  сторінка, мета-теги, JSON-LD
assets/css/style.css        дизайн-система, адаптив, анімації
assets/js/main.js           меню, reveal, scroll-сцена процедури, акордеони
assets/img/                 фото (WebP, 2 розміри), логотип, іконки, og.jpg
scripts/prepare_images.py   фото та OG-зображення з info/
scripts/prepare_logo.py     логотип: прозорий фон, знак, іконки
robots.txt · sitemap.xml    індексація
```

## Запис без форми

На сайті немає форми заявки. Усі кнопки «Записатися» ведуть до секції
контактів, а основний канал запису - Instagram Direct
[@vladyslava.face.therapist](https://www.instagram.com/vladyslava.face.therapist/).
Телефон і графік продубльовані в контактах і підвалі.

## Контактні дані та домен

| Що | Де | Зараз |
|---|---|---|
| Телефон | `index.html` (`tel:` ×2), JSON-LD | `+380 67 251 77 75` |
| Адреса | `index.html` (контакти, мапа, JSON-LD) | вул. Генерала Тарнавського 74а, Львів (79017) |
| Мапа | `index.html` (`iframe src`, посилання) | вул. Генерала Тарнавського 74а |
| Домен | `canonical`, `og:url`, `og:image`, JSON-LD, `robots.txt`, `sitemap.xml`, `CNAME` | `https://vladyslavanovak.lviv.ua/` |

Instagram: `@vladyslava.face.therapist`.

## Контент, фото, логотип

- Тексти про метод, етапи процедури, протипоказання, ціни (2 000 ₴ за сеанс,
  17 000 ₴ за курс із 10) та розповідь про Владиславу - з папки `info/`.
- Фото - з особистого архіву, оброблені у WebP (800/1600).
- Логотип узятий з наданого зображення: чорне тло прибрано, кольори
  збережені. З нього ж зроблено знак для шапки та іконки сайту.

## Дизайн і технічні рішення

- Палітра: тіффані `#A4E5E0` (акцент), винний `#a34f78` і глибокий винний
  `#5a1e3e` (основа темних секцій), теплий папір `#F7F2EA`.
- Типографіка: Playfair Display (заголовки) + Inter (текст).
- Темний hero на всю ширину, редакційна сітка секцій, чергування світлих
  і темних блоків.
- Scroll-сцена процедури: sticky-кадр на `320svh`, три кроки, власний
  `requestAnimationFrame`-цикл без бібліотек.
- Доступність: skip-link, семантичні заголовки, `aria-*`, видимий фокус,
  контраст AA, тап-зони 44 px+, `prefers-reduced-motion`, робота без JS.
- SEO: `title`/`description`, `robots` (`index, follow`), Open Graph і Twitter,
  `canonical`, `hreflang`, гео-мета, JSON-LD `@graph` (`BeautySalon` з адресою,
  координатами й каталогом послуг, `Person`, `WebSite`, `FAQPage`), `lang="uk"`,
  alt-тексти, lazy-loading, `sitemap.xml`, `robots.txt`.

Скіли, використані під час роботи: `ui-ux-pro-max` (дизайн-система,
типографіка, чекліст), `scrolltide-ai-studio` (принципи scroll-driven сцени
та house style), локальний browser-check на 320–1920 px.
