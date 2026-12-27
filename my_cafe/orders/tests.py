from django.test import TestCase
from django.urls import reverse
from carts.models import Cart
from dishes.models import Categories, Products
from orders.models import Order, OrderItem
from users.models import User


class OrderTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="visitor", password="pass-12345")
        self.client.force_login(self.user)
        self.product = Products.objects.create(name="Pizza", slug="pizza", category=Categories.objects.create(name="Menu", slug="menu"), price=40, quantity=2)
        self.data = {"first_name":"Ivan", "last_name":"Ivanov", "phone_number":"(123) 456-7890", "requires_delivery":"0", "delivery_address":"", "payment_on_get":"0"}

    def test_validate_order_and_stock(self):
        url = reverse("orders:create_order")
        self.assertContains(self.client.post(url, self.data), "Корзина пуста")
        Cart.objects.create(user=self.user, product=self.product, quantity=2)
        self.assertContains(self.client.post(url, {**self.data, "phone_number":"hello"}), "Номер телефона")
        self.assertContains(self.client.post(url, {**self.data, "requires_delivery":"1"}), "Укажите адрес доставки")
        self.assertFalse(Order.objects.exists())
        response = self.client.post(url, self.data)
        self.assertRedirects(response, reverse("user:profile"))
        order = Order.objects.get()
        self.assertFalse(order.requires_delivery)
        self.assertFalse(order.payment_on_get)
        self.assertEqual(order.phone_number, "1234567890")
        self.assertFalse(Cart.objects.exists())
        self.product.refresh_from_db()
        self.assertEqual(self.product.quantity, 0)
        self.product.price = 100
        self.product.save()
        self.assertEqual(OrderItem.objects.get().products_price(), 80)
        self.product.delete()
        self.assertEqual(OrderItem.objects.get().products_price(), 80)
        self.assertEqual(self.client.get(reverse("user:profile")).status_code, 200)

    def test_stock_shortage_rolls_back(self):
        Cart.objects.create(user=self.user, product=self.product, quantity=3)
        response = self.client.post(reverse("orders:create_order"), self.data)
        self.assertContains(response, "Недостаточно блюда")
        self.assertFalse(Order.objects.exists())
        self.assertTrue(Cart.objects.exists())
        self.product.refresh_from_db()
        self.assertEqual(self.product.quantity, 2)
