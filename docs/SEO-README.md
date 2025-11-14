# SEO Оптимизация studio.ai

## 📋 Содержание

1. [Реализованные SEO-функции](#реализованные-seo-функции)
2. [Структура мета-тегов](#структура-мета-тегов)
3. [Настройка robots.txt и sitemap.xml](#настройка-robotstxt-и-sitemapxml)
4. [Структурированные данные (Schema.org)](#структурированные-данные-schemaorg)
5. [Рекомендации по деплою](#рекомендации-по-деплою)
6. [Чеклист SEO](#чеклист-seo)

---

## ✅ Реализованные SEO-функции

### 1. Компонент SEO (`/src/shared/seo/SEO.tsx`)

Централизованное управление мета-тегами для всех страниц:

- **Title теги** - уникальные заголовки для каждой страницы
- **Meta description** - описания до 160 символов
- **Keywords** - целевые ключевые слова
- **Open Graph теги** - для соцсетей (Facebook, LinkedIn)
- **Twitter Card теги** - для Twitter
- **Canonical URLs** - избежание дублирования контента
- **Структурированные данные** (JSON-LD) - для расширенных сниппетов в поиске

### 2. Мета-теги на всех страницах

Каждая страница имеет уникальные SEO-теги:

- ✅ **Главная** (`/`) - Общая информация о студии
- ✅ **Услуги** (`/services`) - Описание всех услуг
- ✅ **Портфолио** (`/portfolio`) - Примеры работ
- ✅ **AI-консультант** (`/ai-consultant`) - Интерактивный чат
- ✅ **Команда** (`/team`) - О команде
- ✅ **FAQ** (`/faq`) - Частые вопросы с FAQ Schema

### 3. Структурированные данные (Schema.org)

Реализованы следующие схемы:

- **Organization Schema** - информация о компании
- **Service Schema** - описание услуг
- **FAQ Schema** - структурированные вопросы-ответы
- **Breadcrumb Schema** - навигационные цепочки

---

## 🔍 Структура мета-тегов

### Базовые мета-теги (каждая страница)

```html
<title>Заголовок страницы | studio.ai</title>
<meta name="description" content="Описание страницы до 160 символов">
<meta name="keywords" content="ключевые, слова, через, запятую">
<meta name="author" content="studio.ai">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://studio.ai/page-url">
```

### Open Graph (соцсети)

```html
<meta property="og:title" content="Заголовок">
<meta property="og:description" content="Описание">
<meta property="og:type" content="website">
<meta property="og:image" content="https://studio.ai/og-image.jpg">
<meta property="og:site_name" content="studio.ai">
<meta property="og:locale" content="ru_RU">
```

### Twitter Card

```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Заголовок">
<meta name="twitter:description" content="Описание">
<meta name="twitter:image" content="https://studio.ai/og-image.jpg">
```

---

## 🤖 Настройка robots.txt и sitemap.xml

### robots.txt (`/public/robots.txt`)

Файл создан и готов к использованию. При деплое разместите его в корне сайта.

**Содержит:**
- Разрешения для всех страниц
- Ссылку на sitemap.xml
- Настройки для Googlebot и Yandex
- Исключения для служебных файлов

### sitemap.xml (`/public/sitemap.xml`)

XML-карта сайта со всеми страницами и их приоритетами.

**Включает:**
- Главную страницу (priority: 1.0)
- Основные разделы: Услуги, Портфолио (priority: 0.9)
- 15 категорий портфолио (priority: 0.8)
- AI-консультант (priority: 0.8)
- Команда, FAQ (priority: 0.7)
- Даты последнего обновления
- Частота изменений (changefreq)

### Динамический sitemap (`/src/shared/seo/SitemapGenerator.tsx`)

Компонент для программной генерации sitemap.

---

## 📊 Структурированные данные (Schema.org)

### Organization Schema (Главная)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "studio.ai",
  "url": "https://studio.ai",
  "logo": "https://studio.ai/logo.png",
  "description": "Студия веб-разработки...",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "hello@studio.ai"
  }
}
```

### FAQ Schema (Страница FAQ)

Автоматически генерируется из массива вопросов-ответов.

### Breadcrumb Schema (Портфолио)

Навигационные цепочки для лучшего отображения в поиске.

---

## 🚀 Рекомендации по деплою

### 1. Разместите файлы в корне

После деплоя убедитесь, что файлы доступны:
- ✅ `https://studio.ai/robots.txt`
- ✅ `https://studio.ai/sitemap.xml`

### 2. Настройте сервер

Если используете Apache, файл `.htaccess` уже создан (`/public/.htaccess`):
- Редирект на HTTPS
- GZIP-сжатие
- Кэширование статики
- Безопасность (XSS защита)

### 3. Зарегистрируйте сайт в поисковиках

#### Google Search Console
1. Перейдите на https://search.google.com/search-console
2. Добавьте сайт `studio.ai`
3. Подтвердите владение (DNS или HTML-файл)
4. Отправьте `sitemap.xml`: https://studio.ai/sitemap.xml

#### Яндекс.Вебмастер
1. Перейдите на https://webmaster.yandex.ru
2. Добавьте сайт `studio.ai`
3. Подтвердите владение
4. Загрузите `sitemap.xml`

### 4. Создайте OG-изображение

Создайте файл `og-image.jpg` размером **1200x630 пикселей**:
- Логотип студии
- Слоган "Digital & AI Solutions"
- Минималистичный дизайн в стиле сайта
- Разместите по адресу `https://studio.ai/og-image.jpg`

---

## ✅ Чеклист SEO

### Технический SEO
- [x] Уникальные title на всех страницах
- [x] Уникальные meta description (до 160 символов)
- [x] Ключевые слова в keywords
- [x] Canonical URLs
- [x] robots.txt настроен
- [x] sitemap.xml создан
- [x] Структурированные данные (Schema.org)
- [x] Атрибут lang="ru" на html
- [x] Семантическая разметка (section, article, nav)
- [x] ARIA-атрибуты для доступности

### Контентный SEO
- [x] H1 заголовок на каждой странице (один)
- [x] Иерархия заголовков H1-H6
- [x] Alt-теги для всех изображений
- [x] Внутренняя перелинковка
- [x] Уникальный контент на каждой странице
- [x] FAQ с структурированными данными

### Производительность
- [x] Оптимизация изображений (WebP, lazy loading)
- [x] Минификация CSS/JS
- [x] GZIP-сжатие (.htaccess)
- [x] Кэширование статики
- [ ] **TODO:** Настроить CDN (Cloudflare)
- [ ] **TODO:** Lighthouse оценка > 90

### Социальные сети
- [x] Open Graph теги
- [x] Twitter Card теги
- [ ] **TODO:** Создать og-image.jpg (1200x630)
- [ ] **TODO:** Добавить ссылки на соцсети в Footer

### Локальное SEO (если нужно)
- [ ] **TODO:** Google My Business профиль
- [ ] **TODO:** Яндекс.Справочник
- [ ] **TODO:** LocalBusiness Schema

---

## 📈 Отслеживание результатов

### ✅ Интегрированная система аналитики

**Готовая система трекинга создана!**

📁 Файлы:
- `/utils/analytics.ts` - Универсальная обертка для GA4 + Яндекс.Метрика
- `/ANALYTICS-GUIDE.md` - Полное руководство по настройке
- `/ANALYTICS-INTEGRATION.md` - Инструкции по интеграции
- `/src/shared/pages/NotFoundPage.tsx` - Кастомная 404 страница

🎯 Что уже трекается:
- ✅ Просмотры страниц (автоматически)
- ✅ Клики по кнопкам в Hero
- ✅ Взаимодействие с AI-консультантом
- ✅ Просмотры проектов

📝 Следующие шаги:
1. Получите ID от GA4 и Яндекс.Метрики
2. Добавьте ID в `/App.tsx` (строка ~29)
3. Интегрируйте трекинг в остальные компоненты (см. `/ANALYTICS-INTEGRATION.md`)
4. Настройте цели/конверсии в обеих системах

### Инструменты для мониторинга

1. **Google Analytics 4** ✅
   - ✅ Готовая интеграция в `/utils/analytics.ts`
   - Автоматический трекинг событий
   - Отслеживание конверсий

2. **Яндекс.Метрика** ✅
   - ✅ Готовая интеграция в `/utils/analytics.ts`
   - Вебвизор и карты кликов
   - Отслеживание целей

3. **Google Search Console**
   - Позиции по запросам
   - CTR в поиске
   - Ошибки индексации

4. **PageSpeed Insights**
   - Скорость загрузки
   - Core Web Vitals
   - Рекомендации по оптимизации

---

## 🎯 Целевые запросы

### Высокочастотные (ВЧ)
- веб-разработка
- создание сайтов
- разработка сайтов

### Среднечастотные (СЧ)
- заказать разработку сайта
- студия веб-разработки
- разработка сайтов под ключ
- UI/UX дизайн услуги
- AI-агенты для бизнеса

### Низкочастотные (НЧ)
- разработка лендинга под ключ
- создание интернет-магазина на заказ
- разработка чат-бота для сайта
- внедрение CRM системы
- автоматизация бизнес-процессов

---

## 📞 Поддержка

Если у вас возникли вопросы по SEO-оптимизации:
- Email: hello@studio.ai
- Telegram: @studio_ai

---

**Последнее обновление:** 04.11.2025  
**Версия:** 1.0.0
