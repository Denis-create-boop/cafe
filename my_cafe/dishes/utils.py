from django.db.models import Q
from dishes.models import Products


def q_search(query):
    query = query.strip()[:200]
    products = Products.objects.exclude(slug__isnull=True).exclude(slug="")
    if query.isascii() and query.isdigit() and len(query) <= 5:
        return products.filter(id=int(query))
    for term in query.split():
        products = products.filter(Q(name__icontains=term) | Q(description__icontains=term))
    return products
