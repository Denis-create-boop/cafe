from django.db import transaction
from django.db.models import Q
from carts.models import Cart
from dishes.models import Products


def get_user_carts(request):
    if request.user.is_authenticated:
        return Cart.objects.filter(user=request.user).select_related("product")
    if not request.session.session_key:
        request.session.create()
    return Cart.objects.filter(user__isnull=True, session_key=request.session.session_key).select_related("product")


@transaction.atomic
def merge_guest_cart(user, session_key):
    if not session_key:
        return
    guest = Cart.objects.filter(user__isnull=True, session_key=session_key)
    for product_id in guest.order_by("product_id").values_list("product_id", flat=True).distinct():
        product = Products.objects.select_for_update().get(pk=product_id)
        rows = list(Cart.objects.select_for_update().filter(product=product).filter(
            Q(user=user) |
            Q(user__isnull=True, session_key=session_key)
        ).order_by("id"))
        quantity = min(product.quantity, 32767, sum(row.quantity for row in rows))
        if quantity:
            row = rows[0]
            Cart.objects.filter(pk__in=[r.pk for r in rows[1:]]).delete()
            row.user = user
            row.session_key = None
            row.quantity = quantity
            row.save(update_fields=["user", "session_key", "quantity"])
        else:
            Cart.objects.filter(pk__in=[r.pk for r in rows]).delete()
