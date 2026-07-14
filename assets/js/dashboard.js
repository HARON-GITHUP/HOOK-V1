/*==========================================================
                HOOK DASHBOARD
==========================================================*/

"use strict";

class Dashboard {

    constructor() {

        this.cards = document.querySelectorAll(".stat-card");

        this.orders = document.querySelectorAll(".dashboard-orders tbody tr");

        this.init();

    }

    /*==========================================
                    INIT
    ==========================================*/

    init() {

        this.animateCards();

        this.highlightLatestOrder();

        this.loadStats();

    }

    /*==========================================
                ANIMATE CARDS
    ==========================================*/

    animateCards() {

        this.cards.forEach((card, index) => {

            card.style.opacity = "0";

            card.style.transform = "translateY(30px)";

            setTimeout(() => {

                card.style.transition = ".5s ease";

                card.style.opacity = "1";

                card.style.transform = "translateY(0)";

            }, index * 120);

        });

    }

    /*==========================================
            HIGHLIGHT LATEST ORDER
    ==========================================*/

    highlightLatestOrder() {

        if (this.orders.length > 0) {

            this.orders[0].style.background = "#fff8ef";

        }

    }

    /*==========================================
                LOAD STATS
    ==========================================*/

    loadStats() {

        const user = JSON.parse(

            localStorage.getItem("hook-user")

        );

        if (!user) return;

        toast.show({

            title: "Dashboard",

            message: `Welcome ${user.name || "Back"} 👋`,

            icon: "📊"

        });

    }

}

/*==========================================
            START DASHBOARD
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    if (document.querySelector(".dashboard-page")) {

        new Dashboard();

    }

});