 # BizLevel Landing v3 — стек и архитектура (премиальный светлый стиль)

 ## Дизайн‑принципы (фиксируем)
 - **Не чёрный фон.** Основа — светлая, премиальная, «воздушная».  
 - **Современный, но лёгкий:** минимум тяжёлых эффектов, максимум чистоты, типографики и ритма.
 - **Лендинг = первый уровень:** скролл = прогресс, микродостижения, но без тяжёлой анимации.
 - **Инновационность без инфобиза:** акцент на формате обучения, методологии и коротких уровнях.

 ---

 ## Оптимальный стек (с версиями)
 **Фронтенд**
 - **Next.js 15.x** (App Router)
 - **React 19.x**
 - **TypeScript 5.x**
 - **Tailwind CSS 4.x**
 - **next/font (Inter)** — системная типографика без скачков
 - **next/image** — оптимизация скринов/рендеров

 **Анимации**
 - Базово: CSS + IntersectionObserver
 - Опционально: **Framer Motion 12.x** (только 3–5 ключевых компонентов)

 **Аналитика**
 - Один из вариантов: **Plausible** / **PostHog** / **GA4**
 - Минимальные события: `cta_store_click`, `scroll_depth`, `demo_chat_interaction`

 **Деплой**
 - **Vercel** (preview‑сборки, edge‑кеш, мгновенный запуск)

 ---

 ## Архитектура проекта (структура)
 ```
 app/
   layout.tsx                 // глобальный layout
   page.tsx                   // лендинг
   privacy/page.tsx           // политика
   terms/page.tsx             // соглашение

 components/
   sections/                  // 7 ключевых блоков лендинга
     Hero.tsx
     Manifest.tsx
     HowItWorks.tsx
     LevelExample.tsx
     CoachesDemo.tsx
     Methodology.tsx
     FinalCta.tsx
   ui/                        // дизайн‑система
     Button.tsx
     Card.tsx
     Chip.tsx
     ProgressBar.tsx
     Badge.tsx
     VideoFrame.tsx
   icons/

 hooks/
   useScrollProgress.ts       // прогресс скролла
   useReveal.ts               // reveal-анимации
   useTypingDemo.ts           // имитация печати в чате

 data/
   landingContent.ts          // тексты + сценарии демо‑чата
   analytics.ts               // карта событий

 styles/
   globals.css                // tailwind base + кастомные утилиты
   theme.css                  // CSS tokens (цвета/радиусы/тени)

 public/
   images/                    // скрины, рендеры, аватары
   video/                     // preview + poster
 ```

 ---

 ## Логика и модули (коротко)
 - **ProgressBar**: вычисление прогресса по высоте документа, throttling через `requestAnimationFrame`.
 - **Reveal‑эффекты**: лёгкие fade/translate, уважение `prefers-reduced-motion`.
 - **Демо‑чат**: локальный массив сценариев (Лео/Макс/Рэй), без API.
 - **Видео‑превью**: `<video>` с `preload="metadata"` и poster, без кастомных плееров.

 ---

 ## Визуальная система (премиальный светлый стиль)
 **Базовые принципы**
 - Светлая основа, высокое качество воздуха, мягкие тени.
 - Никакого «чёрного фона».

 **Базовая палитра (ориентир)**
 - Фон: `#F7F7F8` / `#FFFFFF`
 - Карточки: `#FFFFFF` с мягкой тенью
 - Текст: `#111213`
 - Вторичный: `#6B7280`
 - Акцент (brand): `#2563EB`
 - Премиум‑акцент: `#7C3AED`
 - Успех/прогресс: `#10B981`
 - Тёплый акцент: `#F59E0B`

 **Типографика**
 - Inter, акцент на крупные заголовки и ритм
 - Минимум декоративности — «чистая инженерная эстетика»

 ---

 ## Производительность и SEO
 - `metadata` (title/description/og:image)
 - `sitemap.xml`, `robots.txt`
 - `next/image` + WebP/AVIF
 - Ленивая загрузка для контента ниже первого экрана
 - LCP‑дружественный hero (важно для конверсии)

 ---

 ## События аналитики (минимум)
 - `cta_store_click` (store=appstore|googleplay, placement=hero|footer|final)
 - `scroll_depth` (25/50/75/100)
 - `demo_chat_interaction` (coach=leo|max|ray, choice=1|2|3)

 ---

 ## Механики доступности
 - Контраст и читабельность (AA+)
 - Семантика кнопок, кликабельные зоны ≥ 44 px
 - `prefers-reduced-motion` — выключение эффектов

 ---

 ## Почему эта архитектура оптимальна
 - Быстрое производство без техдолга
 - Поддерживает уникальную механику прогресса
 - Лёгкая нагрузка на браузер
 - Подходит для премиального, «не курсового» визуала
