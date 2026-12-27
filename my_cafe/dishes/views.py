from django.shortcuts import render, get_object_or_404
from django.core.paginator import Paginator
from django.db.models import F, DecimalField, ExpressionWrapper
from dishes.models import Categories, Products
from dishes.utils import q_search


def catalog(request, category_slug=None):
    query = request.GET.get("q", "").strip()
    dishes = q_search(query)
    if category_slug:
        category = get_object_or_404(Categories, slug=category_slug)
        dishes = dishes.filter(category=category)
    if request.GET.get("on_sale") == "on":
        dishes = dishes.filter(discount__gt=0)
    order = request.GET.get("order_by")
    if order in ("price", "-price"):
        dishes = dishes.annotate(
            effective_price=ExpressionWrapper(F("price") * (100 - F("discount")) / 100,
                                              output_field=DecimalField(max_digits=10, decimal_places=2))
        ).order_by(("-" if order == "-price" else "") + "effective_price", "id")
    current_page = Paginator(dishes, 3).get_page(request.GET.get("page"))
    return render(request, "dishes/catalog.html", {
        "title": "Little Italy - Каталог", "dishes": current_page, "slug_url": category_slug,
    })


def product(request, product_slug):
    return render(request, "dishes/product.html", {
        "product": get_object_or_404(Products, slug=product_slug)
    })
