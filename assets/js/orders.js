/*==========================================================
                HOOK ORDERS ENGINE
==========================================================*/

"use strict";

class Orders {
  constructor() {
    this.cards = document.querySelectorAll(".order-card");

    this.empty = document.querySelector(".orders-empty");

    this.viewButtons = document.querySelectorAll(".btn-primary");

    this.invoiceButtons = document.querySelectorAll(
      ".btn-outline:nth-child(2)",
    );

    this.trackButtons = document.querySelectorAll(".btn-outline:nth-child(3)");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.checkEmpty();

    this.viewOrder();

    this.downloadInvoice();

    this.trackOrder();

    this.printInvoice();
  }

  /*==========================================
                EMPTY STATE
    ==========================================*/

  checkEmpty() {
    if (!this.empty) return;

    if (this.cards.length === 0) {
      this.empty.style.display = "block";
    } else {
      this.empty.style.display = "none";
    }
  }

  /*==========================================
                VIEW ORDER
    ==========================================*/

  viewOrder() {
    this.viewButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        toast.show({
          title: "Order",

          message: `Opening Order #${index + 1}`,

          icon: "📦",
        });
      });
    });
  }
  /*==========================================
            DOWNLOAD INVOICE
    ==========================================*/

  downloadInvoice() {
    this.invoiceButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        toast.show({
          title: "Invoice",

          message: `Invoice ${index + 1} Download Started`,

          icon: "📄",
        });
      });
    });
  }

  /*==========================================
                TRACK ORDER
    ==========================================*/

  trackOrder() {
    this.trackButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        toast.show({
          title: "Tracking",

          message: `Tracking Order #${index + 1}`,

          icon: "🚚",
        });
      });
    });
  }
  /*==========================================
                PRINT INVOICE
    ==========================================*/

  printInvoice() {
    this.invoiceButtons.forEach((button) => {
      button.addEventListener("dblclick", () => {
        window.print();
      });
    });
  }
}
/*==========================================
            START ORDERS
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Orders();
});
