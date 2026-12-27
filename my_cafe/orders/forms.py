import re
from django import forms


class CreateOrderForm(forms.Form):
    first_name = forms.CharField(max_length=150)
    last_name = forms.CharField(max_length=150)
    phone_number = forms.CharField(max_length=20)
    requires_delivery = forms.TypedChoiceField(choices=[("0", "В кафе"), ("1", "Доставка")],
                                               coerce=lambda value: value == "1", initial="1")
    delivery_address = forms.CharField(required=False, max_length=500)
    payment_on_get = forms.TypedChoiceField(choices=[("0", "Оплата картой"), ("1", "При получении")],
                                            coerce=lambda value: value == "1", initial="0")

    def clean_phone_number(self):
        data = self.cleaned_data["phone_number"]
        if not re.fullmatch(r"[0-9()\-\s]+", data):
            raise forms.ValidationError("Номер телефона должен содержать только цифры")
        digits = re.sub(r"\D", "", data)
        if len(digits) != 10:
            raise forms.ValidationError("Неверный формат номера")
        return digits

    def clean(self):
        cleaned = super().clean()
        if cleaned.get("requires_delivery") and not cleaned.get("delivery_address"):
            self.add_error("delivery_address", "Укажите адрес доставки")
        elif cleaned.get("requires_delivery") is False:
            cleaned["delivery_address"] = ""
        return cleaned
