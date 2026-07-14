/*=========================================================
                HOOK LIVE SEARCH ENGINE
=========================================================*/

class LiveSearch {
  constructor() {
    this.input = document.querySelector("#searchInput");
    this.popup = document.querySelector(".search-popup");
    this.results = document.querySelector(".search-results");

    this.products = [];

    this.init();
  }

  async init() {
    const res = await fetch("assets/json/products.json");

    this.products = await res.json();

    this.events();
  }

  events() {
    this.input.addEventListener("input", () => {
      this.search(this.input.value);
    });

    document.addEventListener("click", (e) => {
      if (!this.popup.contains(e.target)) {
        this.popup.classList.remove("active");
      }
    });
  }

  search(keyword) {
    keyword = keyword.toLowerCase().trim();

    if (keyword.length < 2) {
      this.popup.classList.remove("active");

      return;
    }

    let data = this.products.filter(
      (product) =>
        product.name.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword) ||
        product.brand.toLowerCase().includes(keyword),
    );

    this.render(data);
  }

  render(products) {
    this.results.innerHTML = "";

    if (!products.length) {
      this.results.innerHTML = `<div class="empty-search">

                No Products Found

            </div>`;

      return;
    }

    this.popup.classList.add("active");

    products.slice(0, 8).forEach((product) => {
      this.results.innerHTML += `

            <a href="product.html?id=${product.id}"

               class="search-item">

                <img src="${product.image}">

                <div>

                    <h4>${product.name}</h4>

                    <span>${product.brand}</span>

                    <strong>$${product.price}</strong>

                </div>

            </a>

            `;
    });
  }
}

new LiveSearch();
