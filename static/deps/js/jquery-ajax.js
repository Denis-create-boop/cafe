$(function () {
  const notification = $("#jq-notification");
  let busy = false;
  function showMessage(message) {
    notification.stop(true, true).text(message).fadeIn(200).delay(5000).fadeOut(400);
  }
  function applyCart(data) {
    if (typeof data.cart_count !== "undefined") $("#dishes-in-cart-count").text(data.cart_count);
    if (typeof data.cart_items_html === "string") $("#cart-items-container").html(data.cart_items_html);
    if (data.message) showMessage(data.message);
  }
  function update(url, data) {
    if (busy) return;
    busy = true;
    data.csrfmiddlewaretoken = $("[name=csrfmiddlewaretoken]").val();
    data.order = $("#id_phone_number").length ? "1" : "0";
    $.ajax({
      type: "POST", url: url, data: data,
      success: applyCart,
      error: function (xhr) {
        if (xhr.responseJSON) applyCart(xhr.responseJSON);
        else showMessage("Не удалось обновить корзину. Попробуйте ещё раз.");
      },
      complete: function () { busy = false; }
    });
  }
  $(document).on("click", ".add-to-cart", function (event) {
    event.preventDefault();
    update($(this).attr("href"), {product_id: $(this).data("product-id")});
  });
  $(document).on("click", ".remove-from-cart", function (event) {
    event.preventDefault();
    update($(this).attr("href"), {cart_id: $(this).data("cart-id")});
  });
  $(document).on("click", ".decrement, .increment", function () {
    const quantity = Number($(this).closest(".input-group").find(".number").val()) +
      ($(this).hasClass("increment") ? 1 : -1);
    if (quantity >= 1) update($(this).data("cart-change-url"), {cart_id: $(this).data("cart-id"), quantity});
  });
  const serverNotification = $("#notification");
  if (serverNotification.length) setTimeout(function () { serverNotification.alert("close"); }, 5000);
  $("#modalButton").on("click", function () { $("#exampleModal").appendTo("body").modal("show"); });
  $("#exampleModal .btn-close").on("click", function () { $("#exampleModal").modal("hide"); });
  function delivery() {
    const required = $("input[name='requires_delivery']:checked").val() === "1";
    $("#deliveryAddressField").toggle(required);
    $("#id_delivery_address").prop("required", required);
  }
  $("input[name='requires_delivery']").on("change", delivery);
  delivery();
  const phone = document.getElementById("id_phone_number");
  if (phone) phone.addEventListener("input", function (event) {
    const x = event.target.value.replace(/\D/g, "").slice(0, 10).match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
    event.target.value = !x[2] ? x[1] : "(" + x[1] + ") " + x[2] + (x[3] ? "-" + x[3] : "");
  });
});
