/*==========================================================
                HOOK REGISTER ENGINE
==========================================================*/

"use strict";

class Register {
  constructor() {
    this.form = document.querySelector(".register-form");

    this.name = this.form?.querySelector("input[type='text']");

    this.email = this.form?.querySelector("input[type='email']");

    this.phone = this.form?.querySelector("input[type='tel']");

    this.passwords = this.form?.querySelectorAll("input[type='password']");

    this.terms = this.form?.querySelector("input[type='checkbox']");

    this.submit = document.querySelector(".register-submit");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.register();
  }

  /*==========================================
                VALIDATION
    ==========================================*/

  validate() {
    let valid = true;

    const fields = [this.name, this.email, this.phone, ...this.passwords];

    fields.forEach((field) => {
      field.style.borderColor = "#ececec";

      if (field.value.trim() === "") {
        field.style.borderColor = "#ff3b30";

        valid = false;
      }
    });

    if (this.passwords[0].value !== this.passwords[1].value) {
      this.passwords.forEach((input) => (input.style.borderColor = "#ff3b30"));

      toast.show({
        title: "Password",

        message: "Passwords do not match",

        icon: "❌",
      });

      return false;
    }

    if (!this.terms.checked) {
      toast.show({
        title: "Terms",

        message: "Please accept Terms & Conditions",

        icon: "⚠️",
      });

      return false;
    }

    return valid;
  }
  /*==========================================
                REGISTER
    ==========================================*/

  register() {
    if (!this.submit) return;

    this.submit.addEventListener("click", (e) => {
      e.preventDefault();

      if (!this.validate()) return;

      const user = {
        name: this.name.value.trim(),

        email: this.email.value.trim(),

        phone: this.phone.value.trim(),

        password: this.passwords[0].value,
      };

      localStorage.setItem(
        "hook-user",

        JSON.stringify(user),
      );

      this.submit.disabled = true;

      this.submit.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Creating Account...

            `;

      setTimeout(() => {
        toast.show({
          title: "Success",

          message: "Account Created Successfully",

          icon: "🎉",
        });

        window.location.href = "login.html";
      }, 1500);
    });
  }
}
