from django.test import TestCase
from django.urls import reverse
from users.models import User


class AccountTests(TestCase):
    def test_registration_password_not_echoed_and_success(self):
        url = reverse("user:registration")
        data = {"username":"newvisitor", "first_name":"Ivan", "last_name":"Ivanov",
                "email":"invalid", "password1":"Synthetic-strong-password!9", "password2":"different"}
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, 200)
        self.assertNotContains(response, data["password1"])
        self.assertFalse(User.objects.filter(username="newvisitor").exists())
        data["email"] = "newvisitor@example.test"
        data["password2"] = data["password1"]
        self.assertRedirects(self.client.post(url, data), reverse("main:index"))
        self.assertTrue(User.objects.get(username="newvisitor").check_password(data["password1"]))

    def test_local_next_and_logout_post(self):
        User.objects.create_user(username="visitor", password="Synthetic-strong-password!9")
        target = reverse("orders:create_order")
        self.assertContains(self.client.get(reverse("user:login"), {"next":target}), f'name="next" value="{target}"')
        self.assertRedirects(self.client.post(reverse("user:login"), {"username":"visitor", "password":"Synthetic-strong-password!9", "next":target}), target)
        self.assertEqual(self.client.get(reverse("user:logout")).status_code, 405)
        self.assertRedirects(self.client.post(reverse("user:logout")), reverse("main:index"))
        self.assertNotIn("_auth_user_id", self.client.session)
