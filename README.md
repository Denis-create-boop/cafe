# cafe
Сайт для заказа столов и блюд в кафе


## Django backend (отдельно от статической демоверсии)

Запуск с Python 3.10+:

```sh
pip install -r static/deps/requirements.txt
cd my_cafe
# задайте новый уникальный DJANGO_SECRET_KEY через окружение
export DJANGO_DEBUG=1
export DJANGO_DB_ENGINE=sqlite
python manage.py migrate
python manage.py test
python manage.py runserver
```

Для PostgreSQL не задавайте DJANGO_DB_ENGINE=sqlite; перед запуском укажите DJANGO_DB_NAME, DJANGO_DB_USER, DJANGO_DB_PASSWORD, DJANGO_DB_HOST, DJANGO_DB_PORT. В production задайте DJANGO_ALLOWED_HOSTS (через запятую), DJANGO_CSRF_TRUSTED_ORIGINS при необходимости, DJANGO_DEBUG=0, настройте HTTPS, DJANGO_SSL_REDIRECT=1 и раздачу STATIC_ROOT после collectstatic. Секреты должны находиться вне Git. Если старые параметры реально использовались, их надо заменить: прежние значения могли сохраниться в истории Git.
