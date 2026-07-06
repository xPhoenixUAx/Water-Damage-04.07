# Water Damage-04.07 Project Handoff

Дата оновлення: 2026-07-06  
Проєкт: статичний сайт-агрегатор для Water Damage Service  
Бренд у конфігу: Rapid Restore Connect

## Головна модель сайту

Сайт не є компанією-підрядником і не виконує water extraction, drying, cleanup, mold remediation, repair або reconstruction напряму.

Правильна модель контенту:

- сайт безкоштовно допомагає homeowners описати проблему з водою;
- сайт може допомогти зорієнтуватися в типі послуги або передати запит незалежним локальним providers;
- homeowner сам перевіряє license, insurance, written scope, pricing, payment terms, warranty і contractor details;
- відправка форми не означає автоматичний найм;
- disclaimer у footer має залишатися на сторінках.

Тон контенту зараз спеціально зроблений людським, а не таким, що прямо кричить "агрегатор". Але юридично і по сенсу сайт все одно залишається агрегатором.

## Як запустити локально

У корені проєкту:

```powershell
python -m http.server 4174 --bind 127.0.0.1
```

Потім відкрити:

```text
http://127.0.0.1:4174/
```

Порт `4174` вже використовувався для перевірок.

## Основні файли

HTML:

- `index.html` - Home
- `services.html` - Services directory
- `water-extraction.html`
- `structural-drying.html`
- `mold-prevention.html`
- `burst-pipe.html`
- `storm-flood.html`
- `sewage-cleanup.html`
- `repair-reconstruction.html`
- `about.html`
- `contact.html`
- `privacy.html`
- `terms.html`
- `cookie.html`

CSS:

- `css/base.css` - глобальні стилі, header, mobile menu, services dropdown, footer, FAB, common layout
- `css/bundle.css` - імпортує базові стилі і містить загальні секції/forms/cards
- `css/pages/home.css`
- `css/pages/services.css`
- `css/pages/service.css`
- `css/pages/about.css`
- `css/pages/contact.css`
- `css/pages/legal.css`

JS:

- `js/main.js` - site config, hydration, animations, dropdowns, forms, modal, counters, FAB

Images:

- `img/home/*.webp`
- `img/services/*.webp`
- `img/common/*.webp`

Зображення мають бути `.webp`, реалістичні, без футуризму.

## JS Config

Головний конфіг у `js/main.js`:

```js
const siteConfig = {
  company: "Rapid Restore Connect",
  domain: "rapidrestoreconnect.com",
  website: "https://rapidrestoreconnect.com",
  email: "support@rapidrestoreconnect.com",
  phone: "(888) 410-0714",
  phoneHref: "+18884100714",
  phoneLabel: "24/7 connection line",
  address: "1820 Ridgeview Drive, Suite 240, Denver, CO 80202",
  companyId: "RRC-AGG-2047",
  footerText: "...",
  footerCompanyLine: "...",
  copyright: "..."
};
```

Через JS оновлюються:

- logo / brand text у header, mobile menu, footer;
- email у header, menu, footer, contact/legal text;
- website у footer/contact;
- phone і phone label;
- address;
- footer company line;
- footer text;
- footer bottom copyright;
- contact success modal message.

## Підключені бібліотеки

Через CDN на сторінках:

- Lucide icons
- GSAP
- ScrollTrigger
- Lenis

Lucide використовується для кнопок, dropdown, FAB, карток, checklist, contact modal.

## Що вже зроблено

### Загальний дизайн

- Орієнтир: преміальний template-kit стиль, реалістичні фото, темний forest/olive/lime акцент.
- Контент переписаний так, щоб звучав більш людсько і реалістично.
- Прибрані декоративні псевдоелементи, які користувачу не сподобались:
  - `.feature-icon::after`
  - `.marquee-pill::after`
  - `.step-number::after`
- Прибрані pill-фони з іконок там, де вони виглядали шаблонно.
- Hero overlay підтягнутий під header.
- Виправлено чорну полосу під header: причина була у parallax/hero media overscan.

### Header / Mobile Menu

- У header для `Services` зроблено dropdown зі списком service pages.
- У mobile menu `Services` зроблено accordion.
- Mobile services dropdown закритий по дефолту.
- Основна функція: `initServiceDropdown()` у `js/main.js`.
- CSS: `.nav-dropdown*`, `.mobile-services*` у `css/base.css`.

### Floating Action Button

- Глобальна плаваюча кнопка `Call` з'являється після scroll.
- Створюється через JS, не дублюється вручну в HTML.
- Основна функція: `initFloatingAction()` у `js/main.js`.
- CSS: `.floating-action` у `css/base.css`.
- На mobile кнопка ширша і липне знизу.
- Ховається при відкритому mobile menu або contact modal.

### Contact Modal

- На `contact.html` зроблена нормальна modal confirmation після submit.
- HTML hook: `[data-success-modal]`.
- Закривається по Escape, backdrop click, close button, Done button.
- Текст бере company/email з `siteConfig`.
- Важливо: не прибирати `data-success-modal`, `data-success-copy`, `data-modal-close`.

### Home

Головна сторінка активно допрацьована:

- Hero переписаний на більш людський: water damage без надмірного агрегаторського тону.
- `home-hero-badges` перероблено у marquee під hero.
- Блок `Core service categories` замінено на зрозумілий:
  - eyebrow: `Where to start`
  - heading: `What kind of water problem are you looking at?`
  - сценарії: вода ще є, поверхня суха але всередині волого, запах/бруд/ризик mold.
- `intake-section`:
  - окремий дизайн секції;
  - фото розтягнуте по висоті, щоб ліва/права сторона були рівні;
  - `.intake-grid` має рівні картки;
  - іконки в картках зроблені великими фоновими принтами справа знизу, не обрізані.
- `aggregator-flow`:
  - повністю прибрані цифри/мітки з карток;
  - залишені тільки heading + text.
- `checklist-section`:
  - секція стала менш нудною;
  - додано note overlay поверх фото;
  - checklist rows отримали card-like стиль, hover, боковий lime акцент;
  - виправлена іконка `file-shield`, замінена на `shield-check`, бо попередня не рендерилась.
- `emergency-strip`:
  - замість технічних/нереалістичних метрик тепер мокові, але правдоподібні показники:
    - `24/7` request form open for water damage details
    - `7` common service categories to choose from
    - `$0` site fee to submit a homeowner request
    - `No` automatic hire or obligation from sending details

### Services

`services.html` перероблений:

- Hero має тільки `Services` і breadcrumb.
- Hero image: `img/services/services-hero.webp`.
- Сітка сервісів не дублює Home.
- Services розподілені по категоріях:
  - Emergency Removal
  - Drying & Moisture
  - Sanitation & Prevention
  - Repair & Recovery
- Для категорій додані окремі images:
  - `category-emergency.webp`
  - `category-drying.webp`
  - `category-sanitation.webp`
  - `category-repair.webp`
- Категорії мають розписані пункти і посилання на service pages.

### Service Pages

Є окремі сторінки для сервісів:

- `water-extraction.html`
- `structural-drying.html`
- `mold-prevention.html`
- `burst-pipe.html`
- `storm-flood.html`
- `sewage-cleanup.html`
- `repair-reconstruction.html`

Контент деталізований, людський, але не стверджує, що сайт сам виконує роботи.

### About

`about.html` допрацьований:

- новий hero image: `img/common/about-hero.webp`;
- додані role cards;
- visual mosaic;
- dark principles section;
- story/timeline block;
- images:
  - `about-intake.webp`
  - `about-routing-desk.webp`
  - `about-verification.webp`
  - `about-homeowner.webp`

### Legal Pages

`privacy.html`, `terms.html`, `cookie.html` розширені під агрегаторську модель.

Вони описують:

- які дані збираються;
- як request details можуть використовуватись для routing;
- що providers independent;
- consent to contact;
- no automatic hire;
- no warranty/guarantee of provider work;
- homeowner responsibility;
- cookies, analytics, attribution;
- legal limitations.

Перед production бажано віддати legal pages юристу.

### Footer

- Footer hydration йде через `siteConfig`.
- Додані hover states:
  - brand / logo mark hover;
  - footer links hover з lime color, underline та легким зсувом;
  - legal links hover;
  - disclaimer hover.
- CSS у `css/base.css` біля footer styles.

## QA, який вже робився

Перевірки запускались через Playwright на:

- desktop: `1440 x 900`, раніше також `1366 x 900`;
- mobile: `390 x 844`;
- tablet місцями: `820 x 1000`.

Перевірялось:

- немає horizontal overflow у дороблених секціях;
- `intake-grid` іконки не обрізаються;
- `checklist-section` не ламається на mobile;
- у checklist 5 rows і 5 rendered SVG;
- `emergency-strip` не дає overflow;
- footer hover реально міняє color на `rgb(185, 207, 40)` і має transform;
- FAB має правильний `tel:+18884100714`;
- contact modal відкривається/закривається;
- Services dropdown desktop/mobile працює.

Примітка: робоча папка не є git repository, `git status` повертає:

```text
fatal: not a git repository (or any of the parent directories): .git
```

## Поточний список важливих зображень

Home:

- `img/home/hero-water-damage.webp`
- `img/home/emergency-response.webp`
- `img/home/about-aggregator.webp`
- `img/home/provider-network.webp`

Services:

- `img/services/services-hero.webp`
- `img/services/water-extraction.webp`
- `img/services/structural-drying.webp`
- `img/services/mold-prevention.webp`
- `img/services/burst-pipe.webp`
- `img/services/storm-flood.webp`
- `img/services/sewage-cleanup.webp`
- `img/services/repair-reconstruction.webp`
- `img/services/category-emergency.webp`
- `img/services/category-drying.webp`
- `img/services/category-sanitation.webp`
- `img/services/category-repair.webp`

Common:

- `img/common/contact-request.webp`
- `img/common/consultation-table.webp`
- `img/common/about-hero.webp`
- `img/common/about-intake.webp`
- `img/common/about-routing-desk.webp`
- `img/common/about-verification.webp`
- `img/common/about-homeowner.webp`

## Важливі правила для продовження

1. Якщо змінюється бренд або контакти, спершу оновити `siteConfig` у `js/main.js`.
2. Якщо додається новий service page, додати його в `servicePages` у `js/main.js`, створити HTML і image.
3. Services dropdown бере список з `servicePages`, тому цей масив є джерелом правди.
4. Mobile Services dropdown має залишатися закритим по дефолту.
5. FAB не дублювати в HTML, він створюється через JS.
6. Не писати, що Rapid Restore Connect напряму виконує restoration work.
7. Не прибирати footer disclaimer.
8. Не робити контент надто машинним або юридично-сухим у marketing sections.
9. Legal wording має залишатися обережним і агрегаторським.
10. Для нових images використовувати `.webp`, реалістичні, без футуризму.

## Що перевірити на іншому ПК

1. Запустити локальний сервер на `4174`.
2. Відкрити `index.html`, `services.html`, `about.html`, `contact.html`.
3. Перевірити, що CDN підвантажує Lucide/GSAP/Lenis.
4. Перевірити, що всі `.webp` images відображаються.
5. На mobile width перевірити:
   - hamburger menu;
   - Services accordion закритий по дефолту;
   - FAB після scroll;
   - contact modal після submit;
   - footer links hover/active state.
6. Перед production прогнати Lighthouse/basic accessibility і legal review.
