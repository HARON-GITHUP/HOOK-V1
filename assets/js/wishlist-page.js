/*==========================================================
                HOOK WISHLIST PAGE
==========================================================*/

"use strict";

class WishlistPage {
  constructor() {
    this.cards = document.querySelectorAll(".wishlist-card");

    this.empty = document.querySelector(".wishlist-empty");

    this.search = document.querySelector(".wishlist-search");

    this.sort = document.querySelector(".wishlist-sort");

    this.removeButtons = document.querySelectorAll(".remove");

    this.cartButtons = document.querySelectorAll(".btn-primary");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.checkEmpty();

    this.searchItems();

    this.sortItems();

    this.removeItem();

    this.moveToCart();
  }

  /*==========================================
                EMPTY STATE
    ==========================================*/

  checkEmpty() {
    if (!this.empty) return;

    const visible = [...this.cards].filter(
      (card) => card.style.display !== "none",
    );

    this.empty.style.display = visible.length ? "none" : "flex";
  }

  /*==========================================
                SEARCH
    ==========================================*/

  searchItems() {
    if (!this.search) return;

    this.search.addEventListener("input", () => {
      const value = this.search.value.toLowerCase();

      this.cards.forEach((card) => {
        const title = card

          .querySelector("h2")

          .textContent.toLowerCase();

        card.style.display = title.includes(value) ? "" : "none";
      });

      this.checkEmpty();
    });
  }
  /*==========================================
                    SORT
    ==========================================*/

  sortItems() {
    if (!this.sort) return;

    this.sort.addEventListener("change", () => {
      const cards = [...this.cards];

      switch (this.sort.value) {
        case "Name A-Z":
          cards.sort((a, b) => {
            return a
              .querySelector("h2")

              .textContent.localeCompare(b.querySelector("h2").textContent);
          });

          break;

        case "Price Low → High":
          cards.sort((a, b) => {
            return this.getPrice(a) - this.getPrice(b);
          });

          break;

        case "Price High → Low":
          cards.sort((a, b) => {
            return this.getPrice(b) - this.getPrice(a);
          });

          break;
      }

      const grid = document.querySelector(".wishlist-grid");

      cards.forEach((card) => {
        grid.appendChild(card);
      });
    });
  }

  getPrice(card) {
    return Number(
      card
        .querySelector("h3")

        .textContent.replace("$", ""),
    );
  }
  /*==========================================
                REMOVE ITEM
    ==========================================*/

  removeItem() {
    this.removeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const card = button.closest(".wishlist-card");

        if (!card) return;

        card.remove();

        toast.show({
          title: "Wishlist",

          message: "Product Removed",

          icon: "💔",
        });

        this.cards = document.querySelectorAll(".wishlist-card");

        this.checkEmpty();
      });
    });
  }

  /*==========================================
                MOVE TO CART
    ==========================================*/

  moveToCart() {
    this.cartButtons.forEach((button) => {
      button.addEventListener("click", () => {
        toast.show({
          title: "Cart",

          message: "Product Added To Cart",

          icon: "🛒",
        });
      });
    });
  }
}
