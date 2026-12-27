from django.test import TestCase, Client
from django.urls import reverse
from dishes.models import Categories, Products
from carts.models import Cart
from users.models import User


class CartTests(TestCase):
    def setUp(self):
        self.product = Products.objects.create(name="Pizza", slug="pizza", category=Categories.objects.create(name="Menu", slug="menu"), price=40, quantity=2)

    def add(self, client):
        return client.post(reverse("cart:cart_add"), {"product_id": self.product.pk})

    def test_guest_stock_and_isolation(self):
        response = self.add(self.client)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["cart_count"], 1)
        row = Cart.objects.get()
        other = Client()
        self.assertEqual(other.post(reverse("cart:cart_change"), {"cart_id": row.pk, "quantity": 2}).status_code, 404)
        self.assertEqual(other.post(reverse("cart:cart_remove"), {"cart_id": row.pk}).status_code, 404)
        self.assertEqual(self.client.post(reverse("cart:cart_change"), {"cart_id": row.pk, "quantity": -1}).status_code, 400)
        self.assertEqual(self.add(self.client).status_code, 200)
        self.assertEqual(self.add(self.client).status_code, 400)
        row.refresh_from_db()
        self.assertEqual(row.quantity, 2)
        self.assertEqual(self.client.get(reverse("cart:cart_remove")).status_code, 405)

    def test_merge_and_redirect(self):
        user = User.objects.create_user(username="visitor", password="pass-12345")
        Cart.objects.create(product=self.product, user=user, quantity=1)
        self.add(self.client)
        response = self.client.post(reverse("user:login"), {"username": "visitor", "password": "pass-12345", "next": "https://example.net/"})
        self.assertRedirects(response, reverse("main:index"))
        row = Cart.objects.get()
        self.assertEqual(row.user, user)
        self.assertIsNone(row.session_key)
        self.assertEqual(row.quantity, 2)
