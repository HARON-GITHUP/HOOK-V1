/*==========================================================
                HOOK LOGIN ENGINE
==========================================================*/

"use strict";

class Login {
  constructor() {
    this.form = document.querySelector(".login-form");

    this.email = this.form?.querySelector("input[type='email']");

    this.password = this.form?.querySelector("input[type='password']");

    this.remember = this.form?.querySelector("input[type='checkbox']");

    this.loginButton = document.querySelector(".login-submit");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.loadRememberMe();

    this.login();
  }

  /*==========================================
                REMEMBER ME
    ==========================================*/

  loadRememberMe() {
    const saved = localStorage.getItem("hook-email");

    if (!saved) return;

    this.email.value = saved;

    this.remember.checked = true;
  }

  saveRememberMe() {
    if (this.remember.checked) {
      localStorage.setItem(
        "hook-email",

        this.email.value,
      );
    } else {
      localStorage.removeItem("hook-email");
    }
  }

  /*==========================================
                VALIDATION
    ==========================================*/

  validate() {
    let valid = true;

    this.email.style.borderColor = "#ececec";

    this.password.style.borderColor = "#ececec";

    if (this.email.value.trim() === "") {
      this.email.style.borderColor = "#ff3b30";

      valid = false;
    }

    if (this.password.value.trim() === "") {
      this.password.style.borderColor = "#ff3b30";

      valid = false;
    }

    return valid;
  }
  /*==========================================
                LOGIN
    ==========================================*/

  login() {
    if (!this.loginButton) return;

    this.loginButton.addEventListener("click", (e) => {
      e.preventDefault();

      if (!this.validate()) {
        toast.show({
          title: "Login",

          message: "Please enter your email and password",

          icon: "⚠️",
        });

        return;
      }

      this.saveRememberMe();

      this.loginButton.disabled = true;

      this.loginButton.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Signing In...

            `;

      setTimeout(() => {
        toast.show({
          title: "Welcome",

          message: "Login Successful",

          icon: "✅",
        });

        window.location.href = "profile.html";
      }, 1500);
    });
  }
}
/*==========================================
            START LOGIN
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Login();
});
