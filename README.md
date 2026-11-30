# Визитка Вадима Бычкова

Статический сайт на Vue 3 и Nuxt 4. Node.js 24 используется в GitHub Actions. Истории, рабочий стек и контакты находятся в `app/data/portfolio.ts`.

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
