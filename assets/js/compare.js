/*==========================================================
                HOOK COMPARE ENGINE
==========================================================*/

class Compare {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("hook-compare")) || [];

    this.maxItems = 3;

    this.drawer = document.querySelector(".compare-drawer");

    this.overlay = document.querySelector(".drawer-overlay");

    this.counter = document.querySelector(".compare-count");

    this.table = document.querySelector(".compare-table");

    this.init();
  }

  init() {
    this.render();

    this.updateCounter();
  }

  add(product) {
    if (this.items.find((item) => item.id === product.id)) {
      toast.show({
        title: "Compare",

        message: "Already Added",

        icon: "⚖️",
      });

      return;
    }

    if (this.items.length >= this.maxItems) {
      toast.show({
        title: "Maximum",

        message: "Only 3 Products",

        icon: "⚠️",
      });

      return;
    }

    this.items.push(product);

    this.save();

    this.render();

    this.updateCounter();

    this.open();
  }

  save() {
    localStorage.setItem(
      "hook-compare",

      JSON.stringify(this.items),
    );
  }

  open() {
    if (this.drawer) this.drawer.classList.add("show");

    if (this.overlay) this.overlay.classList.add("show");
  }

  close() {
    if (this.drawer) this.drawer.classList.remove("show");

    if (this.overlay) this.overlay.classList.remove("show");
  }

  render() {
    if (!this.table) return;

    this.table.innerHTML = "";

    this.items.forEach((product) => {
      this.table.innerHTML += `

            <div class="compare-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p><strong>Price:</strong> $${product.price}</p>

                <p><strong>Brand:</strong> ${product.brand}</p>

                <p><strong>Material:</strong> ${product.material || "-"}</p>

                <p><strong>Color:</strong> ${product.color || "-"}</p>

                <p><strong>Size:</strong> ${product.size || "-"}</p>

                <p><strong>Rating:</strong> ${product.rating || 0} ⭐</p>

                <button
                    class="remove"
                    data-id="${product.id}">

                    Remove

                </button>

            </div>

            `;
    });

    this.events();

    this.updateCounter();
  }

  remove(id) {
    this.items = this.items.filter((item) => item.id != id);

    this.save();

    this.render();

    this.updateCounter();

    toast.show({
      title: "Removed",

      message: "Deleted From Compare",

      icon: "🗑",
    });
  }

  updateCounter() {
    if (!this.counter) return;

    this.counter.textContent = this.items.length;
  }

  events() {
    document.querySelectorAll(".remove").forEach((btn) => {
      btn.onclick = () => {
        this.remove(btn.dataset.id);
      };
    });
  }
}

const compare = new Compare();
