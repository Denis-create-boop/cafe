from django.contrib.auth.decorators import login_required
from django.db.models import Prefetch
from django.shortcuts import render, redirect
from django.contrib import auth, messages
from django.urls import reverse
from django.utils.http import url_has_allowed_host_and_scheme
from django.views.decorators.http import require_POST
from carts.utils import merge_guest_cart
from orders.models import Order, OrderItem
from users.forms import ProfileForm, UserLoginForm, UserRegistrationForm


def login(request):
    next_url = request.POST.get("next", request.GET.get("next", ""))
    if request.method == "POST":
        form = UserLoginForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            session_key = request.session.session_key
            auth.login(request, user)
            merge_guest_cart(user, session_key)
            messages.success(request, f"{user.username}, Вы вошли в аккаунт")
            if next_url != reverse("user:logout") and url_has_allowed_host_and_scheme(
                next_url, allowed_hosts={request.get_host()}, require_https=request.is_secure()
            ):
                return redirect(next_url)
            return redirect("main:index")
    else:
        form = UserLoginForm(request)
    return render(request, "users/login.html", {
        "title": "Little Italy - Авторизация", "form": form, "next_url": next_url
    })


def registration(request):
    if request.method == "POST":
        form = UserRegistrationForm(data=request.POST)
        if form.is_valid():
            session_key = request.session.session_key
            user = form.save()
            auth.login(request, user)
            merge_guest_cart(user, session_key)
            messages.success(request, f"{user.username}, Вы успешно зарегистрировались")
            return redirect("main:index")
    else:
        form = UserRegistrationForm()
    return render(request, "users/registration.html", {"title": "Little Italy - Регистрация", "form": form})


@login_required
def profile(request):
    if request.method == "POST":
        form = ProfileForm(data=request.POST, instance=request.user, files=request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, "Профиль успешно обновлен")
            return redirect("user:profile")
    else:
        form = ProfileForm(instance=request.user)
    orders = Order.objects.filter(user=request.user).prefetch_related(Prefetch(
        "orderitem_set", queryset=OrderItem.objects.select_related("product")
    )).order_by("-id")
    return render(request, "users/profile.html", {"title": "Little Italy - Кабинет", "form": form, "orders": orders})


def users_cart(request):
    return render(request, "users/users_cart.html")


@login_required
@require_POST
def logout(request):
    username = request.user.username
    auth.logout(request)
    messages.success(request, f"{username}, Вы вышли из аккаунта")
    return redirect("main:index")
