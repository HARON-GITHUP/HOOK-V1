/*==========================================================
                HOOK PRODUCT ENGINE
==========================================================*/

"use strict";

class Product {
  constructor() {
    this.mainImage = document.querySelector("#mainImage");

    this.thumbs = document.querySelectorAll(".gallery-thumbs img");

    this.colors = document.querySelectorAll(".color-options span");

    this.sizes = document.querySelectorAll(".size-options button");

    this.minus = document.querySelector(".minus");

    this.plus = document.querySelector(".plus");

    this.qtyInput = document.querySelector(".quantity-box input");

    this.tabs = document.querySelectorAll(".tabs-buttons button");

    this.contents = document.querySelectorAll(".tab-content");

    this.addCart = document.querySelector(".add-cart");

    this.wishlistBtn = document.querySelector(".wishlist");

    this.compareBtn = document.querySelector(".compare");

    this.init();
  }

  /*==========================================
                INIT
    ==========================================*/

  init() {
    this.gallery();

    this.colorsSelect();

    this.sizesSelect();

    this.quantity();

    this.productTabs();

    this.imageZoom();

    this.addToCart();

    this.wishlist();

    this.compare();

    this.saveRecentlyViewed();
  }
  /*==========================================
                GALLERY
    ==========================================*/

  gallery() {
    if (!this.thumbs.length) return;

    this.thumbs.forEach((image) => {
      image.addEventListener("click", () => {
        this.thumbs.forEach((img) => img.classList.remove("active"));

        image.classList.add("active");

        this.mainImage.src = image.src;
      });
    });
  }

  /*==========================================
                COLORS
    ==========================================*/

  colorsSelect() {
    this.colors.forEach((color) => {
      color.addEventListener("click", () => {
        this.colors.forEach((item) => item.classList.remove("active"));

        color.classList.add("active");
      });
    });
  }

  /*==========================================
                SIZES
    ==========================================*/

  sizesSelect() {
    this.sizes.forEach((size) => {
      size.addEventListener("click", () => {
        this.sizes.forEach((item) => item.classList.remove("active"));

        size.classList.add("active");
      });
    });
  }

  /*==========================================
                QUANTITY
    ==========================================*/

  quantity() {
    if (this.minus) {
      this.minus.onclick = () => {
        let qty = Number(this.qtyInput.value);

        if (qty > 1) {
          this.qtyInput.value = qty - 1;
        }
      };
    }

    if (this.plus) {
      this.plus.onclick = () => {
        let qty = Number(this.qtyInput.value);

        this.qtyInput.value = qty + 1;
      };
    }
  }
  /*==========================================
                PRODUCT TABS
    ==========================================*/

  productTabs() {
    if (!this.tabs.length) return;

    this.tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        this.tabs.forEach((btn) => btn.classList.remove("active"));

        this.contents.forEach((content) => content.classList.remove("active"));

        tab.classList.add("active");

        if (this.contents[index]) {
          this.contents[index].classList.add("active");
        }
      });
    });
  }

  /*==========================================
                IMAGE ZOOM
    ==========================================*/

  imageZoom() {
    if (!this.mainImage) return;

    this.mainImage.addEventListener("mousemove", (e) => {
      const rect = this.mainImage.getBoundingClientRect();

      const x = ((e.clientX - rect.left) / rect.width) * 100;

      const y = ((e.clientY - rect.top) / rect.height) * 100;

      this.mainImage.style.transformOrigin = `${x}% ${y}%`;

      this.mainImage.style.transform = "scale(2)";
    });

    this.mainImage.addEventListener("mouseleave", () => {
      this.mainImage.style.transform = "scale(1)";

      this.mainImage.style.transformOrigin = "center";
    });
  }

  /*==========================================
                ADD TO CART
    ==========================================*/

  addToCart() {
    if (!this.addCart) return;

    this.addCart.addEventListener("click", () => {
      toast.show({
        title: "Cart",

        message: "Product Added Successfully",

        icon: "🛒",
      });
    });
  }

  /*==========================================
                WISHLIST
    ==========================================*/

  wishlist() {
    if (!this.wishlistBtn) return;

    this.wishlistBtn.addEventListener("click", () => {
      this.wishlistBtn.classList.toggle("active");

      toast.show({
        title: "Wishlist",

        message: "Wishlist Updated",

        icon: "❤️",
      });
    });
  }

  /*==========================================
                COMPARE
    ==========================================*/

  compare() {
    if (!this.compareBtn) return;

    this.compareBtn.addEventListener("click", () => {
      toast.show({
        title: "Compare",

        message: "Product Added To Compare",

        icon: "⚖️",
      });
    });
  }

  /*==========================================
            RECENTLY VIEWED
    ==========================================*/

  saveRecentlyViewed() {
    const title = document.querySelector(".product-info h1");

    if (!title) return;

    let recent = JSON.parse(localStorage.getItem("hook-recent")) || [];

    const product = {
      name: title.textContent,

      image: this.mainImage.src,
    };

    recent = recent.filter((item) => item.name !== product.name);

    recent.unshift(product);

    recent = recent.slice(0, 8);

    localStorage.setItem(
      "hook-recent",

      JSON.stringify(recent),
    );
  }
}

/*==========================================
            START PRODUCT
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Product();
});
