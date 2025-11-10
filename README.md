# Tinify Image Optimizer

Node.js приложение для оптимизации изображений через Tinify API (TinyPNG).

## Возможности

- Оптимизация PNG, JPG, JPEG и WebP изображений
- Пакетная обработка всех изображений в папке
- Рекурсивный обход подпапок любого уровня вложенности с сохранением структуры
- Подробная статистика по каждому файлу
- Отображение экономии места
- Простая настройка через .env файл

## Установка

1. Клонируйте репозиторий или скачайте файлы

2. Установите зависимости:
```bash
npm install
```

3. Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

4. Получите API ключ на https://tinypng.com/developers (бесплатно 500 изображений в месяц)

5. Добавьте ваш API ключ в файл `.env`:
```
TINIFY_API_KEY=ваш_api_ключ
```

## Использование

1. Создайте папку `images` и поместите туда изображения для оптимизации:
```bash
mkdir images
```

Вы можете создавать подпапки любого уровня вложенности - структура будет полностью сохранена в `optimizedImages/`:
```bash
mkdir -p images/photos/2024/january/vacation
mkdir -p images/graphics/icons/social
mkdir -p images/logos
```

2. Запустите оптимизацию:
```bash
npm start
```

3. Оптимизированные изображения будут сохранены в папку `optimizedImages` с сохранением структуры подпапок

## Пример работы

```
==================================================
Tinify Image Optimizer
==================================================
✓ Создана директория: ./optimizedImages

Найдено изображений: 7
--------------------------------------------------
✓ photo1.jpg
  1.2 MB → 345 KB (сохранено 71.3%)
✓ photos/2024/january/vacation/beach.jpg
  2.5 MB → 680 KB (сохранено 72.8%)
✓ photos/2024/january/vacation/sunset.png
  1.8 MB → 520 KB (сохранено 71.1%)
✓ graphics/icons/social/facebook.png
  350 KB → 85 KB (сохранено 75.7%)
✓ graphics/icons/social/twitter.png
  320 KB → 80 KB (сохранено 75.0%)
✓ logos/company-logo.png
  500 KB → 125 KB (сохранено 75.0%)
✓ banner.webp
  800 KB → 240 KB (сохранено 70.0%)
--------------------------------------------------

Готово! Оптимизировано: 7/7
Общая экономия: 5.43 MB
Использовано компрессий в этом месяце: 7/500
==================================================
```

## Поддерживаемые форматы

- PNG
- JPG / JPEG
- WebP

## Структура проекта

```
tinify-node/
├── index.js              # Основной файл приложения
├── package.json          # Зависимости и конфигурация
├── .env                  # Настройки (не в git)
├── .env.example          # Пример настроек
├── .gitignore            # Исключения для git
├── README.md             # Документация
├── images/               # Папка с исходными изображениями
│   ├── photo.jpg
│   ├── photos/
│   │   └── 2024/
│   │       └── january/
│   │           └── vacation/
│   │               ├── beach.jpg
│   │               └── sunset.png
│   ├── graphics/
│   │   └── icons/
│   │       └── social/
│   │           ├── facebook.png
│   │           └── twitter.png
│   └── logos/
│       └── logo.png
└── optimizedImages/      # Папка с оптимизированными изображениями
    ├── photo.jpg         # (структура папок полностью сохраняется)
    ├── photos/
    │   └── 2024/
    │       └── january/
    │           └── vacation/
    │               ├── beach.jpg
    │               └── sunset.png
    ├── graphics/
    │   └── icons/
    │       └── social/
    │           ├── facebook.png
    │           └── twitter.png
    └── logos/
        └── logo.png
```

## Лимиты API

- Бесплатный тариф: 500 изображений в месяц
- Платные тарифы доступны на https://tinypng.com/developers

## Лицензия

MIT
