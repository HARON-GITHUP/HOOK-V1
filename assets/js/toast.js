/*==========================================================
            HOOK TOAST ENGINE
==========================================================*/

class Toast {
  constructor() {
    this.container = document.createElement("div");

    this.container.className = "toast-container";

    document.body.appendChild(this.container);
  }

  show({
    title = "Success",

    message = "Done Successfully",

    icon = "✔",

    type = "success",

    duration = 3000,
  }) {
    const toast = document.createElement("div");

    toast.className = `toast ${type}`;

    toast.innerHTML = `

        <div class="toast-icon">

            ${icon}

        </div>

        <div class="toast-content">

            <h4>${title}</h4>

            <p>${message}</p>

        </div>

        <button class="toast-close">

            ✕

        </button>

        <div class="toast-progress"></div>

        `;

    this.container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    toast.querySelector(".toast-close").onclick = () => {
      this.remove(toast);
    };

    setTimeout(() => {
      this.remove(toast);
    }, duration);
  }

  remove(toast) {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 350);
  }
}

const toast = new Toast();

/*=====================================================
EXAMPLES
=====================================================*/

toast.show({
  title: "Added",

  message: "Product Added To Cart",

  icon: "🛒",
});

toast.show({
  title: "Wishlist",

  message: "Added Successfully",

  icon: "❤️",
});

toast.show({
  title: "Success",

  message: "Order Completed",

  icon: "🎉",
});
