from django.test import TestCase
from django.urls import reverse
from dishes.models import Categories, Products


class CatalogTests(TestCase):
    def setUp(self):
        category = Categories.objects.create(name="Menu", slug="menu")
        other = Categories.objects.create(name="Other", slug="other")
        self.first = Products.objects.create(name="Pizza A <script>", slug="pizza-a", category=category, price=100, discount=10, quantity=5)
        self.second = Products.objects.create(name="Pizza B", slug="pizza-b", category=category, price=60, discount=10)
        Products.objects.create(name="Pizza C", slug="pizza-c", category=category, price=30)
        Products.objects.create(name="Soup", slug="soup", category=other, price=1, discount=20)

    def test_combine_search_sale_and_order(self):
        response = self.client.get(reverse("catalog:search"), {"q": "Pizza", "on_sale": "on", "order_by": "price"})
        self.assertEqual(list(response.context["dishes"]), [self.second, self.first])
        self.assertContains(response, "&lt;script&gt;")

    def test_category_empty_and_bad_parameters(self):
        response = self.client.get(reverse("catalog:index", args=["menu"]), {"page": "bad", "order_by": "?untrusted"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.context["dishes"].number, 1)
        self.assertEqual(self.client.get(reverse("catalog:search")).status_code, 200)
        self.assertEqual(self.client.get(reverse("catalog:index", args=["absent"])).status_code, 404)
        self.assertEqual(self.client.get(reverse("catalog:product", args=["absent"])).status_code, 404)
        self.assertEqual(self.client.get(reverse("catalog:product", args=["pizza-a"])).status_code, 200)
