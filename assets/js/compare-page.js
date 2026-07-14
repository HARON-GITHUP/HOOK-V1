/*==========================================================
                HOOK COMPARE PAGE
==========================================================*/

"use strict";

class ComparePage {
  constructor() {
    this.table = document.querySelector(".compare-table");

    this.empty = document.querySelector(".compare-empty");

    this.cartButtons = document.querySelectorAll(".btn-primary");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.checkEmpty();

    this.addToCart();
  }

  /*==========================================
                EMPTY STATE
    ==========================================*/

  checkEmpty() {
    if (!this.table || !this.empty) return;

    const products = this.table.querySelectorAll("thead th");

    if (products.length <= 1) {
      this.table.style.display = "none";

      this.empty.style.display = "flex";
    } else {
      this.table.style.display = "table";

      this.empty.style.display = "none";
    }
  }

  /*==========================================
                ADD TO CART
    ==========================================*/

  addToCart() {
    this.cartButtons.forEach((button) => {
      button.addEventListener("click", () => {
        toast.show({
          title: "Cart",

          message: "Product Added Successfully",

          icon: "🛒",
        });
      });
    });
  }
}

/*==========================================
            START COMPARE PAGE
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".compare-page")) {
    new ComparePage();
  }
});
