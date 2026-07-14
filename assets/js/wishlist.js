/*==========================================================
                HOOK WISHLIST ENGINE
==========================================================*/

class Wishlist {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("hook-wishlist")) || [];

    this.counter = document.querySelector(".wishlist-count");

    this.container = document.querySelector(".wishlist-items");

    this.init();
  }

  init() {
    this.render();

    this.updateCounter();
  }

  add(product) {
    const exists = this.items.find((item) => item.id === product.id);

    if (exists) {
      toast.show({
        title: "Already Exists",
        message: product.name,
        icon: "❤️",
      });

      return;
    }

    this.items.push(product);

    this.save();

    this.render();

    this.updateCounter();

    toast.show({
      title: "Wishlist",
      message: "Added Successfully",
      icon: "❤️",
    });
  }

  save() {
    localStorage.setItem("hook-wishlist", JSON.stringify(this.items));
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = "";

    this.items.forEach((product) => {
      this.container.innerHTML += `

            <div class="wishlist-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="wishlist-info">

                    <h3>${product.name}</h3>

                    <p>$${product.price}</p>

                    <button
                        class="btn-primary add-cart"
                        data-id="${product.id}">

                        Add To Cart

                    </button>

                </div>

                <button
                    class="delete"
                    data-id="${product.id}">

                    🗑

                </button>

            </div>

            `;
    });

    this.events();
  }

  updateCounter() {
    if (!this.counter) return;

    this.counter.textContent = this.items.length;
  }

  remove(id) {
    this.items = this.items.filter((item) => item.id != id);

    this.save();

    this.render();

    this.updateCounter();

    toast.show({
      title: "Deleted",

      message: "Removed From Wishlist",

      icon: "🗑",
    });
  }

  events() {
    document.querySelectorAll(".delete").forEach((btn) => {
      btn.onclick = () => {
        this.remove(btn.dataset.id);
      };
    });

    document.querySelectorAll(".add-cart").forEach((btn) => {
      btn.onclick = () => {
        const product = this.items.find((item) => item.id == btn.dataset.id);

        if (product && typeof cart !== "undefined") {
          cart.add(product);
        }
      };
    });
  }
}

const wishlist = new Wishlist();
