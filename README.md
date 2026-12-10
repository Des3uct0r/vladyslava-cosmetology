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

1. Завантажте вміст папки в гілку `main` (`index.html` має бути в корені).
2. **Settings → Pages → Source: Deploy from a branch → main → / (root)**.
3. Зачекайте 1–2 хвилини. Адреса: `https://<username>.github.io/<repo>/`.

`.nojekyll` уже додано.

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
контактів, а основний канал запису — Instagram Direct
[@vladyslava.face.therapist](https://www.instagram.com/vladyslava.face.therapist/).
Телефон і графік продубльовані в контактах і підвалі.

## Що замінити перед публікацією

| Що | Де | Зараз |
|---|---|---|
| Телефон | `index.html` (`tel:` ×2), JSON-LD | `+380 67 123 45 67` (демо) |
| Точна адреса | `index.html` | «Львів, центр», адреса після підтвердження |
| Мапа | `index.html` (`iframe src`, посилання) | пошук «Львів, центр» |
| Домен | `canonical`, `og:url`, `og:image`, JSON-LD, `robots.txt`, `sitemap.xml` | `https://des3uct0r.github.io/vladyslava-cosmetology/` |

Instagram уже вказано реальний: `@vladyslava.face.therapist`.

## Контент, фото, логотип

- Тексти про метод, етапи процедури, протипоказання, ціни (2 000 ₴ за сеанс,
  17 000 ₴ за курс із 10) та розповідь про Владиславу — з папки `info/`.
- Фото — з особистого архіву, оброблені у WebP (800/1600).
- Логотип узятий з наданого зображення: чорне тло прибрано, кольори
  збережені. З нього ж зроблено знак для шапки та іконки сайту.

## Дизайн і технічні рішення

- Палітра: тіффані `#0ABAB5` (акцент), бордо `#6D1B34` і темне бордо
  `#2B0D17` (основа темних секцій), теплий папір `#F7F2EA`.
- Типографіка: Playfair Display (заголовки) + Inter (текст).
- Темний hero на всю ширину, редакційна сітка секцій, чергування світлих
  і темних блоків.
- Scroll-сцена процедури: sticky-кадр на `320svh`, три кроки, власний
  `requestAnimationFrame`-цикл без бібліотек.
- Доступність: skip-link, семантичні заголовки, `aria-*`, видимий фокус,
  контраст AA, тап-зони 44 px+, `prefers-reduced-motion`, робота без JS.
- SEO: `title`/`description`, Open Graph, JSON-LD `BeautySalon`, `lang="uk"`,
  alt-тексти, lazy-loading.

Скіли, використані під час роботи: `ui-ux-pro-max` (дизайн-система,
типографіка, чекліст), `scrolltide-ai-studio` (принципи scroll-driven сцени
та house style), локальний browser-check на 320–1920 px.
