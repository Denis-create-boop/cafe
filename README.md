<div align="center">

# 🍝 Little Italy

### Веб-приложение итальянского кафе

*Маленький уголок Италии. Большая любовь к вкусной еде.*

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-5.2-092E20?logo=django&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

[**▶ Открыть демоверсию**](https://denis-create-boop.github.io/cafe/?v=20261227-3) · [Портфолио](https://portfolio-drab-two-77ju61s0t2.vercel.app/) · [Исходный сервер](#-запуск-django)

</div>

---

## О проекте

Little Italy — учебный сайт кафе с каталогом блюд, карточками меню, корзиной и сценариями заказа. В проекте две части: исходный Django-сервер с учётными записями и обработкой заказов, а также самостоятельная публичная браузерная демонстрация, которую можно открыть без установки программ и регистрации.

> **51 блюдо с изображениями · адаптивный интерфейс · меню, корзина, условный заказ и бронирование столика.**

## 🍽 Возможности

| Функция | Публичное демо | Исходный Django |
| --- | :---: | :---: |
| Категории, подробное меню, фотографии | ✓ | ✓ |
| Поиск, сортировка, скидки | ✓ | ✓ |
| Корзина, количество, расчёт стоимости | ✓ | ✓ |
| Получение в кафе или условная доставка | ✓ | ✓ |
| Оформление заказа | Локальная демонстрация | Запись в БД |
| Бронирование столика | Локальная демонстрация | — |
| Регистрация, вход, профиль и история заказов | — | ✓ |
| Управление через стандартную панель Django | — | ✓ |

### Браузерная демонстрация

Откройте [Little Italy](https://denis-create-boop.github.io/cafe/?v=20261227-3):

1. Выберите категорию или найдите блюдо.
2. Откройте карточку, добавьте блюда в корзину и измените количество.
3. Проверьте сумму, выберите тестовый способ получения и оформления.
4. Или попробуйте демонстрационное бронирование по дате, времени и количеству гостей.

**Ни один заказ, бронь, платёж или сообщение не отправляется.** Корзина хранится только в браузере посетителя. Для форм используются тестовые сведения, контактные данные бронирования не сохраняются. Реальные списки клиентов, рабочая БД и персональные медиа не публикуются.

Источники новых фотографий и лицензии указаны в [demo/PHOTO_CREDITS.md](demo/PHOTO_CREDITS.md) и на [странице источников изображений](https://denis-create-boop.github.io/cafe/photo-credits.html). Изображения ланчей № 3 и № 4 — сгенерированные фотореалистичные иллюстрации состава блюд.

## 🏗️ Архитектура

```text
cafe/
├── demo/                   # Публичное статическое приложение
│   ├── index.html          # Меню, корзина, заказ, бронирование
│   ├── style.css           # Адаптивный интерфейс
│   ├── app.mjs             # Управление интерфейсом
│   ├── model.mjs           # Данные и расчёты
│   ├── model.test.mjs      # Автоматизированные сценарии
│   └── PHOTO_CREDITS.md     # Источники изображений
├── my_cafe/                # Исходное Django-приложение
│   ├── my_cafe/            # Настройки и маршруты
│   ├── main/               # Главная и информация
│   ├── dishes/             # Категории, каталог и поиск
│   ├── carts/              # Корзина и гостевые сессии
│   ├── orders/             # Заказ и история цен
│   ├── users/              # Аутентификация и профиль
│   ├── info/               # Контактная информация
│   └── manage.py
├── static/deps/            # Стили, изображения, JS и зависимости
└── .github/workflows/      # Проверка и публикация демо
```

**Стек:** Python, Django 5.2, Django Templates, PostgreSQL/SQLite, Pillow, HTML, CSS, Bootstrap, JavaScript/jQuery. Браузерное демо — HTML/CSS/ES Modules на GitHub Pages.

## 🚀 Запуск Django

**Требования:** Python 3.10+ и pip. В примере используется новая учебная SQLite-база.

```bash
git clone https://github.com/Denis-create-boop/cafe.git
cd cafe
python -m venv .venv
source .venv/bin/activate
python -m pip install -r static/deps/requirements.txt
cd my_cafe
export DJANGO_SECRET_KEY="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
export DJANGO_DEBUG=1
export DJANGO_DB_ENGINE=sqlite
python manage.py migrate
python manage.py check
python manage.py test
python manage.py runserver
```

Откройте [http://127.0.0.1:8000](http://127.0.0.1:8000). На Windows активируйте окружение командой `.venv\Scripts\activate`; переменные окружения задайте средствами своей оболочки. Новая БД не содержит демонстрационные позиции из статического меню; добавьте категории и блюда через панель администрирования после запуска `python manage.py createsuperuser`.

### PostgreSQL и самостоятельное развёртывание

Для PostgreSQL не задавайте `DJANGO_DB_ENGINE=sqlite`; перед запуском укажите `DJANGO_DB_NAME`, `DJANGO_DB_USER`, `DJANGO_DB_PASSWORD`, `DJANGO_DB_HOST`, `DJANGO_DB_PORT`.

В production задайте `DJANGO_ALLOWED_HOSTS` (через запятую), `DJANGO_CSRF_TRUSTED_ORIGINS` при необходимости, `DJANGO_DEBUG=0`, настройте HTTPS, `DJANGO_SSL_REDIRECT=1` и раздачу `STATIC_ROOT` после `python manage.py collectstatic`. Храните секреты вне Git. Если старые параметры реально использовались, их надо заменить: прежние значения могли сохраниться в истории Git.

## ✅ Тестирование

Запуск из корня репозитория (Node.js 22):

```bash
node --test demo/model.test.mjs
```

**12 тестов публичного демо прошли:** фильтры, скидки, поиск, сортировка, цены, корзина, обе схемы получения и оплаты, границы бронирования, проверка контактных полей и уникальность изображений. GitHub Actions дополнительно проверяет JavaScript и наличие всех 51 изображения перед публикацией.

**8 Django-тестов прошли** на изолированной тестовой SQLite-базе: каталог, поиск, корзина и разделение пользователей, регистрация и вход, валидация заказа, остатки, откат при ошибке и историческая цена. С реальной PostgreSQL сервер не тестировался и в публичное демо не включён.

Подробнее: [README браузерной версии](demo/README.md).

---

<div align="center">

**Little Italy** · Учебный проект разработки веб-приложений

[Открыть демо](https://denis-create-boop.github.io/cafe/?v=20261227-3) · [К портфолио](https://portfolio-drab-two-77ju61s0t2.vercel.app/)

</div>
