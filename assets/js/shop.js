/*==========================================================
                HOOK SHOP ENGINE
==========================================================*/

"use strict";

class Shop {
  constructor() {
    this.products = [...document.querySelectorAll(".product-card")];

    this.grid = document.querySelector(".product-grid");

    this.searchInput = document.querySelector("#shopSearch");

    this.sortSelect = document.querySelector(".shop-tools select");

    this.viewButtons = document.querySelectorAll(".view-buttons button");

    this.currentView = "grid";

    this.init();
  }

  /*==========================================
                INITIALIZE
    ==========================================*/

  init() {
    this.search();

    this.sort();

    this.changeView();

    this.filterByBrand();

    this.priceFilter();

    this.checkEmpty();
  }

  /*==========================================
                LIVE SEARCH
    ==========================================*/

  search() {
    if (!this.searchInput) return;

    this.searchInput.addEventListener("keyup", () => {
      const value = this.searchInput.value.toLowerCase().trim();

      this.products.forEach((product) => {
        const title = product
          .querySelector(".product-title")
          .textContent.toLowerCase();

        const brand = product.querySelector(".brand").textContent.toLowerCase();

        if (title.includes(value) || brand.includes(value)) {
          product.style.display = "";
        } else {
          product.style.display = "none";
        }
      });

      this.checkEmpty();
    });
  }

  /*==========================================
                GRID / LIST VIEW
    ==========================================*/

  changeView() {
    if (!this.viewButtons.length) return;

    this.viewButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        this.viewButtons.forEach((button) => button.classList.remove("active"));

        btn.classList.add("active");

        if (index === 0) {
          this.grid.classList.remove("list-view");

          this.currentView = "grid";
        } else {
          this.grid.classList.add("list-view");

          this.currentView = "list";
        }
      });
    });
  }

  /*==========================================
                FILTER BY BRAND
    ==========================================*/

  filterByBrand() {
    const brands = document.querySelectorAll(
      ".filter-box input[type='checkbox']",
    );

    if (!brands.length) return;

    brands.forEach((box) => {
      box.addEventListener("change", () => {
        const checked = [...brands]

          .filter((item) => item.checked)

          .map((item) =>
            item.parentElement.textContent

              .trim()

              .toLowerCase(),
          );

        if (!checked.length) {
          this.products.forEach((card) => {
            card.style.display = "";
          });

          this.checkEmpty();

          return;
        }

        this.products.forEach((card) => {
          const brand = card

            .querySelector(".brand")

            .textContent.trim()

            .toLowerCase();

          if (checked.includes(brand)) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });

        this.checkEmpty();
      });
    });
  }
  /*==========================================
                    SORT PRODUCTS
    ==========================================*/

  sort() {
    if (!this.sortSelect) return;

    this.sortSelect.addEventListener("change", () => {
      const cards = [...this.products];

      switch (this.sortSelect.value) {
        case "Price Low → High":
          cards.sort((a, b) => this.getPrice(a) - this.getPrice(b));

          break;

        case "Price High → Low":
          cards.sort((a, b) => this.getPrice(b) - this.getPrice(a));

          break;

        case "Popular":
          cards.sort((a, b) => {
            const rateA = this.getRating(a);

            const rateB = this.getRating(b);

            return rateB - rateA;
          });

          break;

        case "Newest":

        default:
          break;
      }

      this.grid.innerHTML = "";

      cards.forEach((card) => {
        this.grid.appendChild(card);
      });
    });
  }

  /*==========================================
                PRICE FILTER
    ==========================================*/

  priceFilter() {
    const range = document.querySelector("input[type='range']");

    if (!range) return;

    range.addEventListener("input", () => {
      const maxPrice = Number(range.value);

      this.products.forEach((card) => {
        const price = this.getPrice(card);

        if (price <= maxPrice) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });

      this.checkEmpty();
    });
  }

  /*==========================================
                EMPTY STATE
    ==========================================*/

  checkEmpty() {
    const empty = document.querySelector(".empty-products");

    if (!empty) return;

    const visible = this.products.filter(
      (card) => card.style.display !== "none",
    );

    empty.style.display = visible.length === 0 ? "block" : "none";
  }

  /*==========================================
                GET PRICE
    ==========================================*/

  getPrice(card) {
    return Number(
      card.querySelector(".price-new").textContent.replace("$", "").trim(),
    );
  }

  /*==========================================
                GET RATING
    ==========================================*/

  getRating(card) {
    const text = card

      .querySelector(".rating span")

      .textContent.replace(/[()]/g, "");

    return Number(text);
  }
}

/*==========================================
            START SHOP
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Shop();
});
