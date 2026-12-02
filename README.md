# Визитка Вадима Бычкова

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/profile-banner.png">
  <img src="docs/readme/profile-banner.gif" width="960" alt="Монограмма ВБ. От интерфейса до результата: сценарий, API и проверка.">
</picture>

Портфолио frontend-разработчика с архивом рабочих кейсов, открытыми проектами и учебными работами по дизайну.

[Открыть сайт](https://vadimandreevich.ru/) · [Архив работ](https://vadimandreevich.ru/work/) · [Опыт и дизайн](https://vadimandreevich.ru/experience/)

## Рабочие кейсы

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/case-results.png">
  <img src="docs/readme/case-results.gif" width="840" alt="HTML-ответ WordPress: 215 и 36 КБ. Раскрытие описания: медианы 100 и 124 мс. Конфигуратор BAUMECH: пять шагов до заявки.">
</picture>

- [WordPress](https://vadimandreevich.ru/work/wordpress-performance/) — HTML-ответ в замере сократился с **215 до 36 КБ** после включения gzip.
- [Мобильная карточка товара](https://vadimandreevich.ru/work/mobile-details/) — медиана раскрытия **100 мс** у текущей версии и **124 мс** без анимации на одном стенде.
- [Конфигуратор BAUMECH](https://vadimandreevich.ru/work/baumech-configurator/) — **5 шагов** от подбора совместимой техники до расчёта стоимости, PDF и заявки.

## Как устроен сайт

- **Vue 3 и Nuxt 4.** GitHub Pages отдаёт готовый HTML каждой страницы, а Nuxt переключает разделы без перезагрузки. Прямые ссылки работают и без JavaScript.
- **Embla и PhotoSwipe.** Embla управляет мобильными каруселями. PhotoSwipe открывает диплом и сертификат поверх страницы.
- **Данные и сборка.** Кейсы, стек и контакты находятся в [`app/data/portfolio.ts`](app/data/portfolio.ts). В GitHub Actions используется Node.js 24.

## Локальная сборка

```sh
npm ci
npm run dev
npm run generate
npm run verify
```

Готовый сайт лежит в `.output/public/`. Для проверки будущего адреса вида `owner.github.io/repository/`:

```sh
export NUXT_APP_BASE_URL=/repository/
npm run generate
npm run verify
```

## GitHub Pages

1. Добавьте файлы проекта в репозиторий GitHub и отправьте основную ветку.
2. В **Settings → Pages → Build and deployment** выберите **GitHub Actions**.

После этого каждый пуш в `main` собирает сайт и публикует его автоматически. Ручной запуск остаётся доступен в **Actions → GitHub Pages → Run workflow**.

Сборка берёт путь сайта из GitHub Pages. Для проекта он включает имя репозитория, для сайта пользователя и собственного домена используется корень. В Pages загружается только каталог `.output/public/`. Публичный хостинг не нуждается в Node.js, API или базе.

## Подключение CMS

При переносе частная CMS сможет экспортировать опубликованную версию в структуре `app/data/portfolio.ts`. Её база, редактор, черновики и ключи выкладки не входят в статический артефакт.
