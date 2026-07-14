/*==========================================================
            HOOK RESET PASSWORD ENGINE
==========================================================*/

"use strict";

class ResetPassword {
  constructor() {
    this.form = document.querySelector(".reset-form");

    this.passwords = this.form?.querySelectorAll("input[type='password']");

    this.toggleButtons = document.querySelectorAll(".toggle-password");

    this.strengthBar = document.querySelector(".strength-bar");

    this.strengthText = document.querySelector(".password-strength span");

    this.match = document.querySelector(".password-match");

    this.submit = document.querySelector(".reset-submit");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.togglePassword();

    this.checkStrength();

    this.checkMatch();

    this.updatePassword();
  }

  /*==========================================
                SHOW / HIDE PASSWORD
    ==========================================*/

  togglePassword() {
    this.toggleButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        const input = this.passwords[index];

        if (input.type === "password") {
          input.type = "text";

          button.innerHTML = `<i class="fa-regular fa-eye-slash"></i>`;
        } else {
          input.type = "password";

          button.innerHTML = `<i class="fa-regular fa-eye"></i>`;
        }
      });
    });
  }

  /*==========================================
                PASSWORD STRENGTH
    ==========================================*/

  checkStrength() {
    this.passwords[0].addEventListener("input", () => {
      const value = this.passwords[0].value;

      let score = 0;

      if (value.length >= 8) score++;

      if (/[A-Z]/.test(value)) score++;

      if (/[0-9]/.test(value)) score++;

      if (/[^A-Za-z0-9]/.test(value)) score++;

      this.strengthBar.className = "strength-bar";

      if (score <= 1) {
        this.strengthBar.classList.add("weak");

        this.strengthText.textContent = "Weak";
      } else if (score <= 3) {
        this.strengthBar.classList.add("medium");

        this.strengthText.textContent = "Medium";
      } else {
        this.strengthBar.classList.add("strong");

        this.strengthText.textContent = "Strong";
      }
    });
  }
  /*==========================================
                PASSWORD MATCH
    ==========================================*/

  checkMatch() {
    this.passwords[1].addEventListener("input", () => {
      if (this.passwords[1].value === "") {
        this.match.textContent = "";

        this.match.className = "password-match";

        return;
      }

      if (this.passwords[0].value === this.passwords[1].value) {
        this.match.textContent = "✔ Passwords Match";

        this.match.className = "password-match success";
      } else {
        this.match.textContent = "✖ Passwords Do Not Match";

        this.match.className = "password-match error";
      }
    });
  }

  /*==========================================
                UPDATE PASSWORD
    ==========================================*/

  updatePassword() {
    if (!this.submit) return;

    this.submit.addEventListener("click", (e) => {
      e.preventDefault();

      if (
        this.passwords[0].value.trim() === "" ||
        this.passwords[1].value.trim() === ""
      ) {
        toast.show({
          title: "Password",

          message: "Please fill all fields",

          icon: "⚠️",
        });

        return;
      }

      if (this.passwords[0].value !== this.passwords[1].value) {
        toast.show({
          title: "Password",

          message: "Passwords do not match",

          icon: "❌",
        });

        return;
      }

      this.submit.disabled = true;

      this.submit.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Updating...

            `;

      setTimeout(() => {
        toast.show({
          title: "Success",

          message: "Password Updated Successfully",

          icon: "✅",
        });

        window.location.href = "login.html";
      }, 1500);
    });
  }
}
/*==========================================
            START RESET PASSWORD
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new ResetPassword();
});
