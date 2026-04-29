# Loading Styling — Client

[![Build Status](https://github.com/Pavel19740404/ahj-loading-styling/actions/workflows/deploy.yml/badge.svg)](https://github.com/Pavel19740404/ahj-loading-styling/actions/workflows/deploy.yml)

🔗 **[GitHub Pages — Live Demo](https://Pavel19740404.github.io/ahj-loading-styling/)**

Виджет "Новости мира кино" с skeleton-загрузкой и ServiceWorker (Workbox).

## Функциональность

- **Skeleton UI** — серые блоки-заглушки пока загружаются данные
- **ServiceWorker (Workbox)** — кэширует статику, страница работает офлайн
- **Офлайн-режим** — сообщение "Не удалось загрузить данные" при отсутствии соединения
- **Кнопка "Обновить"** — перезапрашивает новости с сервера

## Запуск

```bash
npm install
npm start      # дев-сервер
npm run build  # production-сборка
```

## После деплоя сервера

Замените `YOUR-SERVER` в `src/index.js` на реальный URL вашего сервера на Render.
