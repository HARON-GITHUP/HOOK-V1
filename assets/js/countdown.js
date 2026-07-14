/*==========================================================
                HOOK COUNTDOWN ENGINE
==========================================================*/

"use strict";

class Countdown {
  constructor(selector, endDate) {
    this.container = document.querySelector(selector);

    if (!this.container) return;

    this.endDate = new Date(endDate).getTime();

    this.days = this.container.querySelector(".days");
    this.hours = this.container.querySelector(".hours");
    this.minutes = this.container.querySelector(".minutes");
    this.seconds = this.container.querySelector(".seconds");

    this.start();
  }

  start() {
    this.update();

    this.timer = setInterval(() => {
      this.update();
    }, 1000);
  }

  update() {
    const now = new Date().getTime();

    const distance = this.endDate - now;

    if (distance <= 0) {
      clearInterval(this.timer);

      this.days.textContent = "00";
      this.hours.textContent = "00";
      this.minutes.textContent = "00";
      this.seconds.textContent = "00";

      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    this.days.textContent = String(days).padStart(2, "0");

    this.hours.textContent = String(hours).padStart(2, "0");

    this.minutes.textContent = String(minutes).padStart(2, "0");

    this.seconds.textContent = String(seconds).padStart(2, "0");
  }
}

/*==========================================================
                    INITIALIZE
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Countdown(".countdown", "2026-12-31T23:59:59");
});
