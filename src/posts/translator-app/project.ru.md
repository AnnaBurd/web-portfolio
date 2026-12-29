---
title: "ИИ-переводчик геологической документации"
introduction: "Веб-приложение, которое переводит документы по нефтегазовой геологии, в том числе файлы DOCX, с русского на вьетнамский и обратно. Создано в 2023 году и обновлено в 2026-м. За терминологию отвечают языковые модели и закрытая база примеров перевода."
summary: "Веб-приложение, которое переводит геологическую документацию, в том числе файлы DOCX, с русского на вьетнамский и обратно. React, Express, MongoDB, языковые модели разных провайдеров."
seoDescription: "Веб-приложение переводит документы по нефтегазовой геологии, в том числе файлы DOCX, с русского на вьетнамский и обратно. Сделано на React, Express и MongoDB."
mainTag: пет-проект
tags:
  - Веб-приложение
  - React
  - Node.js
  - MongoDB
  - LLM
  - TypeScript
  - Tailwind
---

[logo]: https://raw.githubusercontent.com/AnnaBurd/translator-app-ts-front/492b9d9e7c1deacd02e615f8c5ffb2988676da7e/public/icon.svg "Логотип приложения для перевода"

## Цели и требования

В 2023 году обычные переводчики хорошо справлялись с повседневным текстом, но путали термины нефтегазовой геологии, и переведённые документы приходилось долго править вручную. Приложение переводит их, выдерживая единую отраслевую терминологию.

Требования:

- Правильная терминология нефтегазовой геологии
- Каждый пользователь видит только свои документы
- Файлы DOCX сохраняют вёрстку
- Простой интерфейс для пользователей с любым опытом работы с компьютером
- Учётные записи, роли и лимиты, которыми управляет администратор

## Как это работает

### Перевод

Я собрала набор русско-вьетнамских пар предложений из геологических документов: извлекла их макросами VBA и скриптами на JS и вычистила вручную. Пары хранятся в MongoDB Atlas в виде эмбеддингов, а самые похожие находит Atlas Vector Search. Для каждого абзаца API добавляет эти пары и короткий глоссарий в промпт, чтобы модель придерживалась той же терминологии.

Запросы к моделям идут через очередь, которая ограничивает их частоту и повторяет с экспоненциальной задержкой, если провайдер отклоняет их из-за лимитов. Модели вызываются через один клиент с API, совместимым с OpenAI, поэтому переключаться между Gemini, OpenAI и другими провайдерами можно без изменений в коде.

![Исходный текст на вьетнамском и перевод на русский в редакторе](/images/work/translator-app/editor.jpg)

### Файлы DOCX

Браузер распаковывает документ и читает его XML абзац за абзацем. Перевод записывается в то же место в XML, поэтому стили абзацев и вёрстка страниц сохраняются.

### Учётные записи

API на Express хранит пользователей и документы в MongoDB. Вход работает на JWT-токенах доступа и обновления, маршруты защищены по ролям, письма для сброса пароля и уведомления уходят на почту. API описан в Swagger и запускается в Docker-контейнере.

На своей панели пользователь видит документы, расход токенов и активность по месяцам.

![Демонстрационная панель с документами на вьетнамском и русском языках](/images/work/translator-app/dashboard.jpg)

Страница администратора показывает все учётные записи и их расход. Администратор может заблокировать учётную запись или изменить её лимит.

![Панель администратора со списком пользователей и расходом токенов](/images/work/translator-app/admin-dashboard.jpg)

Там же администратор выбирает модель для перевода и задаёт месячный бюджет токенов.

![Настройки модели Gemini и месячный лимит токенов](/images/work/translator-app/model-settings.jpg)

## Стек

Полные списки с версиями в [package.json фронтенда](https://github.com/AnnaBurd/translator-app-ts-front/blob/main/package.json) и [package.json бэкенда](https://github.com/AnnaBurd/translator-app-ts-api/blob/main/package.json).

### Бэкенд:

| Инструмент                                                                                                                                                                                        | Для чего                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/)                                                  | Весь код                                             |
| [![Node.js](https://img.shields.io/badge/Node.js-393?logo=nodedotjs&logoColor=fff&style=flat-square)](https://nodejs.org/)                                                                        | Среда выполнения API                                 |
| [![Express](https://img.shields.io/badge/Express-000?logo=express&logoColor=fff&style=flat-square)](https://expressjs.com/)                                                                       | REST API: вход, пользователи, документы, перевод     |
| [![JSON Web Tokens](https://img.shields.io/badge/JSON%20Web%20Tokens-000?logo=jsonwebtokens&logoColor=fff&style=flat-square)](https://jwt.io/)                                                    | Токены доступа и обновления                          |
| [![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=fff&style=flat-square)](https://www.mongodb.com/)                                                                  | Пользователи, документы, учёт расхода и фото профиля |
| [![Mongoose](https://img.shields.io/badge/Mongoose-F04D35?logo=mongoosedotws&logoColor=fff&style=flat-square)](https://mongoosejs.com/)                                                           | Схемы и запросы к MongoDB                            |
| [![Atlas Vector Search](https://img.shields.io/badge/Atlas%20Vector%20Search-00684A?logo=mongodb&logoColor=fff&style=flat-square)](https://www.mongodb.com/products/platform/atlas-vector-search) | Поиск похожих примеров перевода                      |
| [![OpenAI API](https://img.shields.io/badge/OpenAI%20API-412991?style=flat-square)](https://platform.openai.com/docs/api-reference)                                                               | Один клиент для Gemini, OpenAI и других провайдеров  |
| [![Workers AI](https://img.shields.io/badge/Workers%20AI-F38020?logo=cloudflare&logoColor=fff&style=flat-square)](https://developers.cloudflare.com/workers-ai/)                                  | Эмбеддинги bge-m3 для пар примеров                   |
| [![Resend](https://img.shields.io/badge/Resend-000?logo=resend&logoColor=fff&style=flat-square)](https://resend.com/)                                                                             | Письма для сброса пароля и уведомления               |
| [![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff&style=flat-square)](https://www.docker.com/)                                                                      | Контейнер для развёртывания                          |
| [![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=000&style=flat-square)](https://render.com/)                                                                          | Хостинг API                                          |
| [![Swagger](https://img.shields.io/badge/Swagger-85EA2D?logo=swagger&logoColor=000&style=flat-square)](https://swagger.io/)                                                                       | Документация API                                     |

### Фронтенд:

| Инструмент                                                                                                                                       | Для чего                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/) | Весь код                                             |
| [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff&style=flat-square)](https://vitejs.dev/)                               | Сервер разработки и сборка                           |
| [![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)](https://reactjs.org/)                           | Редактор, личный кабинет, профиль, администрирование |
| [![JSZip](https://img.shields.io/badge/JSZip-555?style=flat-square)](https://stuk.github.io/jszip/)                                              | Распаковка и сборка файлов DOCX в браузере           |
| [![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=fff&style=flat-square)](https://www.chartjs.org/)            | График расхода в личном кабинете                     |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square)](https://tailwindcss.com/) | Стили с приоритетом мобильных экранов                |
| [![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=fff&style=flat-square)](https://www.figma.com/)                         | Дизайн интерфейса                                    |

## Задачи и решения

> Задача 1: Правильная терминология

Качество перевода сильнее всего зависело от хороших примеров, поэтому основные силы ушли на набор данных, о котором написано выше. Потом я сравнивала структуру промптов, число примеров и модели и искала баланс между качеством перевода и стоимостью запроса.

> Задача 2: Успевать за инструментами

В 2023 году LangChain был на версии 0.0.x и менялся каждые несколько недель, поэтому, когда документации не хватало, я читала исходный код библиотеки.

В 2026 году я перенесла приложение с Azure. Atlas Vector Search заменил LangChain, FAISS и TensorFlow, и примеры теперь хранятся рядом с остальными данными. Фото профилей переехали из Blob Storage в MongoDB, а письма отправляются через Resend.

## Итоги 🍬

### Результаты

Приложение помогало с коммерческими переводами в 2023 и 2024 годах. После обновления 2026 года стек стал меньше, и его проще поддерживать.

### Выводы

Языковые модели развивались быстрее приложения. В 2023 году больше всего давали похожие примеры перевода в промпте. Сейчас обычные модели сами справляются с гораздо большей частью терминологии, и для такого инструмента я бы взяла за основу открытую модель, дообученную на том же наборе данных.

Модель стоит отделять от приложения тонкой прослойкой. Провайдеры, названия моделей и цены меняются каждые несколько месяцев. Здесь модель меняется одной настройкой, а остальное приложение остаётся как есть.

Документация себя оправдывает. Вернуться к коду спустя годы было гораздо проще там, где решения были записаны.
