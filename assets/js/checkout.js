/*==========================================================
                HOOK CHECKOUT ENGINE
==========================================================*/

"use strict";

class Checkout {
  constructor() {
    this.couponInput = document.querySelector(".coupon-box input");

    this.couponButton = document.querySelector(".coupon-box button");

    this.totalElement = document.querySelector(".grand-total span:last-child");

    this.paymentMethods = document.querySelectorAll(".payment-methods input");

    this.orderButton = document.querySelector(".place-order");

    this.form = document.querySelector(".billing-form form");

    this.discount = 0;

    this.total = 514.5;

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.applyCoupon();

    this.paymentChange();

    this.placeOrder();
  }

  /*==========================================
                APPLY COUPON
    ==========================================*/

  applyCoupon() {
    if (!this.couponButton) return;

    this.couponButton.addEventListener("click", () => {
      const code = this.couponInput.value

        .trim()

        .toUpperCase();

      if (code === "HOOK10") {
        this.discount = 10;
      } else if (code === "HOOK20") {
        this.discount = 20;
      } else {
        toast.show({
          title: "Coupon",

          message: "Invalid Coupon",

          icon: "❌",
        });

        return;
      }

      this.updateTotal();
    });
  }
  /*==========================================
                UPDATE TOTAL
    ==========================================*/

  updateTotal() {
    const finalTotal = this.total - (this.total * this.discount) / 100;

    this.totalElement.textContent = "$" + finalTotal.toFixed(2);

    toast.show({
      title: "Coupon",

      message: `${this.discount}% Discount Applied`,

      icon: "🎉",
    });
  }

  /*==========================================
                PAYMENT CHANGE
    ==========================================*/

  paymentChange() {
    if (!this.paymentMethods.length) return;

    this.paymentMethods.forEach((method) => {
      method.addEventListener("change", () => {
        toast.show({
          title: "Payment",

          message: method.parentElement.textContent.trim(),

          icon: "💳",
        });
      });
    });
  }

  /*==========================================
                FORM VALIDATION
    ==========================================*/

  validateForm() {
    const inputs = this.form.querySelectorAll(
      "input[type='text'], input[type='email'], input[type='tel']",
    );

    let valid = true;

    inputs.forEach((input) => {
      input.style.borderColor = "#ececec";

      if (input.value.trim() === "") {
        input.style.borderColor = "#ff3b30";

        valid = false;
      }
    });

    return valid;
  }

  /*==========================================
                PLACE ORDER
    ==========================================*/

  placeOrder() {
    if (!this.orderButton) return;

    this.orderButton.addEventListener("click", (e) => {
      e.preventDefault();

      if (!this.validateForm()) {
        toast.show({
          title: "Checkout",

          message: "Please complete all required fields",

          icon: "⚠️",
        });

        return;
      }

      toast.show({
        title: "Success",

        message: "Order Placed Successfully",

        icon: "✅",
      });

      localStorage.removeItem("hook-cart");

      setTimeout(() => {
        window.location.href = "order-success.html";
      }, 1500);
    });
  }
}
/*==========================================
            START CHECKOUT
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Checkout();
});
