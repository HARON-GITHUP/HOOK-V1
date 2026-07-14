/*==========================================================
                HOOK CART PAGE
==========================================================*/

"use strict";

class CartPage {
  constructor() {
    this.items = [...document.querySelectorAll(".cart-item")];

    this.empty = document.querySelector(".cart-empty");

    this.minusButtons = document.querySelectorAll(".qty-minus");

    this.plusButtons = document.querySelectorAll(".qty-plus");

    this.removeButtons = document.querySelectorAll(".remove-cart");

    this.checkoutButton = document.querySelector(".checkout-btn");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.checkEmpty();

    this.quantity();

    this.removeItem();

    this.checkout();

    this.updateTotals();
  }

  /*==========================================
                EMPTY CART
    ==========================================*/

  checkEmpty() {
    if (!this.empty) return;

    const visible = this.items.filter((item) => item.style.display !== "none");

    this.empty.style.display = visible.length ? "none" : "flex";
  }

  /*==========================================
                QUANTITY
    ==========================================*/

  quantity() {
    this.plusButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        const input = this.items[index].querySelector("input");

        input.value = Number(input.value) + 1;

        this.updateTotals();
      });
    });

    this.minusButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        const input = this.items[index].querySelector("input");

        if (Number(input.value) > 1) {
          input.value = Number(input.value) - 1;

          this.updateTotals();
        }
      });
    });
  }

  /*==========================================
                REMOVE ITEM
    ==========================================*/

  removeItem() {
    this.removeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        button.closest(".cart-item").remove();

        this.items = [...document.querySelectorAll(".cart-item")];

        this.checkEmpty();

        this.updateTotals();

        toast.show({
          title: "Cart",

          message: "Item Removed",

          icon: "🗑️",
        });
      });
    });
  }
  /*==========================================
                CHECKOUT
    ==========================================*/

  checkout() {
    if (!this.checkoutButton) return;

    this.checkoutButton.addEventListener("click", () => {
      toast.show({
        title: "Checkout",

        message: "Redirecting...",

        icon: "💳",
      });
    });
  }

  /*==========================================
                UPDATE TOTALS
    ==========================================*/

  updateTotals() {
    // سيتم ربطها لاحقًا مع Firebase
    // وحساب الأسعار والخصومات والشحن تلقائيًا.
  }
}

/*==========================================
            START CART PAGE
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".cart-page")) {
    new CartPage();
  }
});
