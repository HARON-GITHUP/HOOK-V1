/*==========================================================
                HOOK PROFILE ENGINE
==========================================================*/

"use strict";

class Profile {
  constructor() {
    this.form = document.querySelector(".profile-form");

    this.inputs = this.form?.querySelectorAll("input");

    this.saveButton = document.querySelector(".save-profile");

    this.logoutButton = document.querySelector("#logoutBtn");

    this.init();
  }

  /*==========================================
                    INIT
    ==========================================*/

  init() {
    this.loadUser();

    this.saveProfile();

    this.logout();
  }

  /*==========================================
                LOAD USER
    ==========================================*/

  loadUser() {
    const user = JSON.parse(localStorage.getItem("hook-user"));

    if (!user) return;

    if (this.inputs[0]) this.inputs[0].value = user.name || "";

    if (this.inputs[1]) this.inputs[1].value = user.email || "";

    if (this.inputs[2]) this.inputs[2].value = user.phone || "";
  }

  /*==========================================
                SAVE PROFILE
    ==========================================*/

  saveProfile() {
    if (!this.saveButton) return;

    this.saveButton.addEventListener("click", (e) => {
      e.preventDefault();

      const user = {
        name: this.inputs[0].value,

        email: this.inputs[1].value,

        phone: this.inputs[2].value,

        city: this.inputs[3].value,

        address: this.inputs[4].value,
      };

      localStorage.setItem(
        "hook-user",

        JSON.stringify(user),
      );

      this.saveButton.disabled = true;

      this.saveButton.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Saving...

            `;

      setTimeout(() => {
        toast.show({
          title: "Profile",

          message: "Profile Updated Successfully",

          icon: "✅",
        });

        this.saveButton.disabled = false;

        this.saveButton.innerHTML = `

                    <i class="fa-solid fa-floppy-disk"></i>

                    Save Changes

                `;
      }, 1200);
    });
  }
  /*==========================================
                    LOGOUT
    ==========================================*/

  logout() {
    if (!this.logoutButton) return;

    this.logoutButton.addEventListener("click", (e) => {
      e.preventDefault();

      toast.show({
        title: "Logout",

        message: "See you again 👋",

        icon: "👋",
      });

      setTimeout(() => {
        localStorage.removeItem("hook-user");

        window.location.href = "login.html";
      }, 1000);
    });
  }
}
/*==========================================
            START PROFILE
==========================================*/

document.addEventListener("DOMContentLoaded", () => {
  new Profile();
});
