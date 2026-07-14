/*==========================================================
            HOOK FORGOT PASSWORD ENGINE
==========================================================*/

"use strict";

class ForgotPassword {
  constructor() {
    this.form = document.querySelector(".forgot-form");

    this.email = this.form?.querySelector("input[type='email']");

    this.button = document.querySelector(".forgot-submit");

    this.timer = 60;

    this.interval = null;

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.sendReset();
  }

  /*==========================================
                VALIDATION
    ==========================================*/

  validate() {
    if (!this.email.value.trim()) {
      this.email.style.borderColor = "#ff3b30";

      toast.show({
        title: "Email",

        message: "Please enter your email address",

        icon: "⚠️",
      });

      return false;
    }

    this.email.style.borderColor = "#ececec";

    return true;
  }

  /*==========================================
                SEND RESET LINK
    ==========================================*/

  sendReset() {
    if (!this.button) return;

    this.button.addEventListener("click", (e) => {
      e.preventDefault();

      if (!this.validate()) return;

      this.button.disabled = true;

      this.button.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Sending...

            `;

      setTimeout(() => {
        toast.show({
          title: "Success",

          message: "Password reset link sent successfully",

          icon: "📧",
        });

        this.startTimer();
      }, 1500);
    });
  }
  /*==========================================
                RESEND TIMER
    ==========================================*/

  startTimer() {
    this.timer = 60;

    this.button.disabled = true;

    this.button.innerHTML = `

            Resend in ${this.timer}s

        `;

    this.interval = setInterval(() => {
      this.timer--;

      this.button.innerHTML = `

                Resend in ${this.timer}s

            `;

      if (this.timer <= 0) {
        clearInterval(this.interval);

        this.button.disabled = false;

        this.button.innerHTML = `

                    <i class="fa-solid fa-paper-plane"></i>

                    Send Reset Link

                `;
      }
    }, 1000);
  }
}
/*==========================================
            START FORGOT PASSWORD
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new ForgotPassword();
});
