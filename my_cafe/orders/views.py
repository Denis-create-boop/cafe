from collections import Counter
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect
from django.core.exceptions import ValidationError
from django.db import transaction
from carts.models import Cart
from dishes.models import Products
from orders.models import Order, OrderItem
from orders.forms import CreateOrderForm


@login_required
def create_order(request):
    if request.method == "POST":
        form = CreateOrderForm(data=request.POST)
        if form.is_valid():
            try:
                with transaction.atomic():
                    user = request.user
                    cart = Cart.objects.filter(user=user)
                    initial_ids = list(cart.order_by("product_id").values_list("product_id", flat=True).distinct())
                    products = {p.pk: p for p in Products.objects.select_for_update().filter(pk__in=initial_ids).order_by("pk")}
                    rows = list(cart.select_for_update().filter(product_id__in=initial_ids))
                    quantities = Counter()
                    for row in rows:
                        quantities[row.product_id] += row.quantity
                    if not quantities:
                        raise ValidationError("Корзина пуста")
                    for pid, quantity in quantities.items():
                        product = products.get(pid)
                        if not product or quantity <= 0 or quantity > product.quantity:
                            raise ValidationError(f"Недостаточно блюда: {product.name if product else 'недоступно'}")
                    order = Order.objects.create(user=user, phone_number=form.cleaned_data["phone_number"],
                                                  requires_delivery=form.cleaned_data["requires_delivery"],
                                                  delivery_address=form.cleaned_data["delivery_address"],
                                                  payment_on_get=form.cleaned_data["payment_on_get"])
                    for pid, quantity in quantities.items():
                        product = products[pid]
                        OrderItem.objects.create(order=order, product=product, name=product.name[:50],
                                                 price=product.sell_price(), quantity=quantity)
                        product.quantity -= quantity
                        product.save(update_fields=["quantity"])
                    Cart.objects.filter(pk__in=[row.pk for row in rows], user=user).delete()
                messages.success(request, "Заказ оформлен!")
                return redirect("user:profile")
            except ValidationError as error:
                form.add_error(None, error)
    else:
        form = CreateOrderForm(initial={"first_name": request.user.first_name, "last_name": request.user.last_name})
    return render(request, "orders/create_order.html", {
        "title": "Little Italy - Оформление заказа", "form": form, "order": True,
    })
