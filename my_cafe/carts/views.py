from django.db import transaction
from django.http import JsonResponse
from django.template.loader import render_to_string
from django.views.decorators.http import require_POST
from dishes.models import Products
from carts.models import Cart
from carts.utils import get_user_carts


def _positive_int(value):
    try:
        value = int(value)
        return value if 0 < value <= 2147483647 else None
    except (TypeError, ValueError):
        return None


def _response(request, message, status=200, **extra):
    carts = get_user_carts(request)
    return JsonResponse({
        "message": message,
        "cart_items_html": render_to_string("carts/includes/included_cart.html", {
            "carts": carts, "order": request.POST.get("order") == "1"
        }, request=request),
        "cart_count": carts.total_quantity(), **extra
    }, status=status)


@require_POST
@transaction.atomic
def cart_add(request):
    product = Products.objects.select_for_update().filter(pk=_positive_int(request.POST.get("product_id"))).first()
    if not product:
        return _response(request, "Блюдо не найдено", 404)
    carts = get_user_carts(request).filter(product=product)
    rows = list(carts.order_by("id"))
    quantity = sum(row.quantity for row in rows) + 1
    if quantity > min(product.quantity, 32767):
        return _response(request, "Недостаточно блюд в наличии", 400)
    if rows:
        cart = rows[0]
        cart.quantity = quantity
        cart.save(update_fields=["quantity"])
        carts.exclude(pk=cart.pk).delete()
    else:
        owner = {"user": request.user} if request.user.is_authenticated else {"session_key": request.session.session_key}
        Cart.objects.create(product=product, quantity=1, **owner)
    return _response(request, "Товар добавлен в корзину")


@require_POST
@transaction.atomic
def cart_change(request):
    cart = get_user_carts(request).filter(pk=_positive_int(request.POST.get("cart_id"))).first()
    if not cart:
        return _response(request, "Позиция не найдена", 404)
    product = Products.objects.select_for_update().get(pk=cart.product_id)
    cart = get_user_carts(request).filter(pk=cart.pk).first()
    if not cart:
        return _response(request, "Позиция не найдена", 404)
    quantity = _positive_int(request.POST.get("quantity"))
    other_count = sum(row.quantity for row in get_user_carts(request).filter(product=product).exclude(pk=cart.pk))
    if not quantity or quantity + other_count > min(product.quantity, 32767):
        return _response(request, "Недопустимое количество или недостаточно блюд в наличии", 400)
    cart.quantity = quantity
    cart.save(update_fields=["quantity"])
    return _response(request, "Количество изменено")


@require_POST
@transaction.atomic
def cart_remove(request):
    cart = get_user_carts(request).filter(pk=_positive_int(request.POST.get("cart_id"))).first()
    if not cart:
        return _response(request, "Позиция не найдена", 404)
    Products.objects.select_for_update().get(pk=cart.product_id)
    cart = get_user_carts(request).filter(pk=cart.pk).first()
    if not cart:
        return _response(request, "Позиция не найдена", 404)
    quantity = cart.quantity
    cart.delete()
    return _response(request, "Товар удален", quantity_deleted=quantity)
