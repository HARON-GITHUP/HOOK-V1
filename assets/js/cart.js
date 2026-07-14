/*==========================================================
                HOOK QUICK CART ENGINE
==========================================================*/

class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("hook-cart")) || [];

    this.drawer = document.querySelector(".cart-drawer");

    this.overlay = document.querySelector(".drawer-overlay");

    this.counter = document.querySelector(".cart-count");

    this.total = document.querySelector(".cart-total");

    this.list = document.querySelector(".cart-items");

    this.init();
  }

  init() {
    this.render();

    this.updateCounter();
  }

  add(product) {
    const exists = this.items.find((item) => item.id === product.id);

    if (exists) {
      exists.qty++;
    } else {
      this.items.push({
        ...product,

        qty: 1,
      });
    }

    this.save();

    this.render();

    this.open();

    toast.show({
      title: "Added",

      message: product.name,

      icon: "🛒",
    });
  }

  save() {
    localStorage.setItem(
      "hook-cart",

      JSON.stringify(this.items),
    );
  }

  open() {
    this.drawer.classList.add("show");

    this.overlay.classList.add("show");
  }

  close() {
    this.drawer.classList.remove("show");

    this.overlay.classList.remove("show");
  }

  render() {
    this.list.innerHTML = "";

    let total = 0;

    this.items.forEach((item) => {
      total += item.price * item.qty;

      this.list.innerHTML += `

<div class="cart-item">

<img src="${item.image}">

<div class="cart-info">

<h4>${item.name}</h4>

<p>$${item.price}</p>

<div class="qty">

<button class="minus"

data-id="${item.id}">

-

</button>

<span>

${item.qty}

</span>

<button class="plus"

data-id="${item.id}">

+

</button>

</div>

</div>

<button class="remove"

data-id="${item.id}">

🗑

</button>

</div>

`;
    });

    this.total.innerHTML = "$" + total;

    this.updateCounter();
  }
  updateCounter() {
    let count = 0;

    this.items.forEach((item) => {
      count += item.qty;
    });

    this.counter.innerHTML = count;
  }
  increase(id) {
    const item = this.items.find((i) => i.id == id);

    item.qty++;

    this.save();

    this.render();
  }

  decrease(id) {
    const item = this.items.find((i) => i.id == id);

    if (item.qty > 1) {
      item.qty--;
    } else {
      this.remove(id);
    }

    this.save();

    this.render();
  }
  remove(id) {
    this.items = this.items.filter((item) => item.id != id);

    this.save();

    this.render();

    toast.show({
      title: "Removed",

      message: "Product Deleted",

      icon: "🗑",
    });
  }
}
