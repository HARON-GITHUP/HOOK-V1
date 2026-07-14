/* ==================================================
   HOOK ENGINE - Complete JavaScript
   Version: 2.0
=================================================== */

"use strict";

/* ===============================
   SELECTORS & DOM ELEMENTS
================================ */
const body = document.body;
const header = document.querySelector("#header");
const loader = document.querySelector(".loading-screen");
const backTop = document.querySelector(".back-top");
const menuBtn = document.querySelector("#menuBtn");
const mobileMenu = document.querySelector(".mobile-menu");
const darkBtn = document.querySelector("#darkMode");
const progress = document.querySelector(".progress-bar");

// Hero Slider Elements
const slides = document.querySelectorAll(".hero-slide");
const prevBtn = document.querySelector(".hero-prev");
const nextBtn = document.querySelector(".hero-next");
const paginationDots = document.querySelectorAll(".hero-pagination span");

// Cart & Wishlist Elements
const cartBtns = document.querySelectorAll(".cart-btn");
const cartCount = document.querySelector(".cart-count");
const wishlistBtns = document.querySelectorAll(
  ".product-icons button:first-child",
);
const wishlistCount = document.querySelector(".wishlist-count");

// Quick View Elements
const quickviewBtns = document.querySelectorAll(
  ".product-icons button:last-child",
);
const quickviewModal = document.querySelector(".quickview-modal");
const quickviewContent = document.querySelector(".quickview-content");

// Search Elements
const searchBtn = document.querySelector(".search-btn");
const searchPopup = document.querySelector(".search-popup");
const searchInput = searchPopup?.querySelector("input");

// Toast Container
const toastContainer =
  document.querySelector(".toast-container") || createToastContainer();

/* ===============================
   CREATE TOAST CONTAINER
================================ */
function createToastContainer() {
  const container = document.createElement("div");
  container.className = "toast-container";
  document.body.appendChild(container);
  return container;
}

/* ===============================
   LOADING SCREEN
================================ */
window.addEventListener("load", () => {
  setTimeout(() => {
    if (loader) loader.classList.add("hide");
  }, 2200);
});

/* ===============================
   STICKY HEADER
================================ */
window.addEventListener("scroll", () => {
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 80);
  }

  // Back to Top
  if (backTop) {
    backTop.classList.toggle("show", window.scrollY > 500);
  }

  // Scroll Progress
  if (progress) {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const current = (window.pageYOffset / total) * 100;
    progress.style.width = current + "%";
  }
});

/* ===============================
   BACK TO TOP
================================ */
if (backTop) {
  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ===============================
   MOBILE MENU
================================ */
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    menuBtn.querySelector("i").classList.toggle("fa-bars");
    menuBtn.querySelector("i").classList.toggle("fa-times");
  });

  // Close menu on link click
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      menuBtn.querySelector("i").classList.add("fa-bars");
      menuBtn.querySelector("i").classList.remove("fa-times");
    });
  });
}

/* ===============================
   DARK MODE
================================ */
if (darkBtn) {
  darkBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    const icon = darkBtn.querySelector("i");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
    localStorage.setItem(
      "theme",
      body.classList.contains("dark") ? "dark" : "light",
    );
  });

  // Restore theme
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    darkBtn.querySelector("i").classList.replace("fa-moon", "fa-sun");
  }
}

/* ===============================
   HERO SLIDER
================================ */
let currentSlide = 0;
const totalSlides = slides.length;

function goToSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
  paginationDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
  currentSlide = index;
}

function nextSlide() {
  goToSlide((currentSlide + 1) % totalSlides);
}

function prevSlide() {
  goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
}

// Event Listeners for Slider
if (nextBtn) nextBtn.addEventListener("click", nextSlide);
if (prevBtn) prevBtn.addEventListener("click", prevSlide);

// Pagination Dots
paginationDots.forEach((dot, index) => {
  dot.addEventListener("click", () => goToSlide(index));
});

// Auto Slide
let autoSlide = setInterval(nextSlide, 5000);

// Pause on hover
const heroSection = document.querySelector(".hero");
if (heroSection) {
  heroSection.addEventListener("mouseenter", () => clearInterval(autoSlide));
  heroSection.addEventListener("mouseleave", () => {
    autoSlide = setInterval(nextSlide, 5000);
  });
}

/* ===============================
   SEARCH POPUP
================================ */
if (searchBtn && searchPopup) {
  searchBtn.addEventListener("click", () => {
    searchPopup.classList.toggle("active");
    if (searchPopup.classList.contains("active")) {
      searchInput?.focus();
    }
  });

  // Close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      searchPopup.classList.remove("active");
    }
  });

  // Close on outside click
  searchPopup.addEventListener("click", (e) => {
    if (e.target === searchPopup) {
      searchPopup.classList.remove("active");
    }
  });
}

/* ===============================
   SHOPPING CART
================================ */
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  if (cartCount) {
    cartCount.textContent = cartItems.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
  }
  localStorage.setItem("cart", JSON.stringify(cartItems));
}

function addToCart(productName, price) {
  const existing = cartItems.find((item) => item.name === productName);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ name: productName, price: price, quantity: 1 });
  }
  updateCartCount();
  showToast("Added to Cart", `${productName} added successfully!`, "success");
}

// Cart Buttons
cartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = btn.closest(".product-card");
    if (card) {
      const name = card.querySelector("h3")?.textContent || "Product";
      const priceText = card.querySelector(".new-price")?.textContent || "$0";
      const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
      addToCart(name, price);
    }
  });
});

// Cart Icon Click
const cartIconBtn = document.querySelector(".cart-btn");
if (cartIconBtn) {
  cartIconBtn.addEventListener("click", () => {
    const drawer = document.querySelector(".cart-drawer");
    if (drawer) {
      drawer.classList.toggle("active");
      renderCartDrawer();
    }
  });
}

function renderCartDrawer() {
  const drawer = document.querySelector(".cart-drawer");
  if (!drawer) return;

  if (cartItems.length === 0) {
    drawer.innerHTML = `
            <div class="drawer-header">
                <h3>Shopping Cart</h3>
                <button class="close-drawer"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="empty-cart">
                <i class="fa-solid fa-cart-shopping"></i>
                <p>Your cart is empty</p>
                <a href="shop.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
  } else {
    let html = `
            <div class="drawer-header">
                <h3>Shopping Cart (${cartItems.reduce((sum, item) => sum + item.quantity, 0)})</h3>
                <button class="close-drawer"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="drawer-items">
        `;
    let total = 0;
    cartItems.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      html += `
                <div class="drawer-item">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <span>$${item.price.toFixed(2)} x ${item.quantity}</span>
                    </div>
                    <div class="item-actions">
                        <button class="qty-btn minus" data-index="${index}"><i class="fa-solid fa-minus"></i></button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn plus" data-index="${index}"><i class="fa-solid fa-plus"></i></button>
                        <button class="remove-item" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
    });
    html += `
            </div>
            <div class="drawer-footer">
                <div class="drawer-total">
                    <span>Total:</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
                <button class="btn btn-primary checkout-btn">Proceed to Checkout</button>
            </div>
        `;
    drawer.innerHTML = html;

    // Event Listeners for drawer items
    drawer.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        if (btn.classList.contains("plus")) {
          cartItems[index].quantity += 1;
        } else {
          cartItems[index].quantity -= 1;
          if (cartItems[index].quantity <= 0) {
            cartItems.splice(index, 1);
          }
        }
        updateCartCount();
        renderCartDrawer();
      });
    });

    drawer.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        cartItems.splice(index, 1);
        updateCartCount();
        renderCartDrawer();
      });
    });

    drawer.querySelector(".checkout-btn")?.addEventListener("click", () => {
      showToast("Checkout", "Order placed successfully!", "success");
      cartItems = [];
      updateCartCount();
      renderCartDrawer();
      drawer.classList.remove("active");
    });
  }

  // Close button
  drawer.querySelector(".close-drawer")?.addEventListener("click", () => {
    drawer.classList.remove("active");
  });

  // Overlay close
  const overlay = document.querySelector(".drawer-overlay");
  if (overlay) {
    overlay.addEventListener("click", () => {
      drawer.classList.remove("active");
      overlay.classList.remove("active");
    });
  }
}

/* ===============================
   WISHLIST
================================ */
let wishlistItems = JSON.parse(localStorage.getItem("wishlist")) || [];

function updateWishlistCount() {
  if (wishlistCount) {
    wishlistCount.textContent = wishlistItems.length;
  }
  localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
}

wishlistBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = btn.closest(".product-card");
    if (card) {
      const name = card.querySelector("h3")?.textContent || "Product";
      const index = wishlistItems.indexOf(name);
      if (index > -1) {
        wishlistItems.splice(index, 1);
        btn.querySelector("i").classList.remove("fa-solid");
        btn.querySelector("i").classList.add("fa-regular");
        showToast("Removed", `${name} removed from wishlist`, "info");
      } else {
        wishlistItems.push(name);
        btn.querySelector("i").classList.remove("fa-regular");
        btn.querySelector("i").classList.add("fa-solid");
        showToast(
          "Added to Wishlist",
          `${name} added successfully!`,
          "success",
        );
      }
      updateWishlistCount();
    }
  });
});

// Restore wishlist icons on load
document.querySelectorAll(".product-card").forEach((card) => {
  const name = card.querySelector("h3")?.textContent;
  const icon = card.querySelector(".product-icons button:first-child i");
  if (name && wishlistItems.includes(name) && icon) {
    icon.classList.remove("fa-regular");
    icon.classList.add("fa-solid");
  }
});

updateWishlistCount();

/* ===============================
   QUICK VIEW
================================ */
quickviewBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = btn.closest(".product-card");
    if (card && quickviewModal && quickviewContent) {
      const image = card.querySelector(".product-image img")?.src || "";
      const name = card.querySelector("h3")?.textContent || "Product";
      const price = card.querySelector(".new-price")?.textContent || "$0";
      const oldPrice = card.querySelector(".old-price")?.textContent || "";
      const rating = card.querySelector(".rating")?.innerHTML || "⭐⭐⭐⭐⭐";
      const brand = card.querySelector(".brand")?.textContent || "HOOK";

      quickviewContent.innerHTML = `
                <div class="quickview-grid">
                    <div class="quickview-image">
                        <img src="${image}" alt="${name}">
                    </div>
                    <div class="quickview-details">
                        <span class="brand">${brand}</span>
                        <h2>${name}</h2>
                        <div class="rating">${rating}</div>
                        <div class="price">
                            <span class="new-price">${price}</span>
                            ${oldPrice ? `<span class="old-price">${oldPrice}</span>` : ""}
                        </div>
                        <p>Premium quality product crafted with attention to detail. Perfect for everyday use.</p>
                        <div class="quickview-actions">
                            <button class="btn btn-primary add-to-cart-qv">Add to Cart</button>
                            <button class="btn btn-outline add-to-wishlist-qv">Add to Wishlist</button>
                        </div>
                    </div>
                </div>
            `;

      quickviewModal.classList.add("active");

      // Add to cart from quickview
      quickviewContent
        .querySelector(".add-to-cart-qv")
        ?.addEventListener("click", () => {
          const priceNum = parseFloat(price.replace(/[^0-9.]/g, ""));
          addToCart(name, priceNum);
        });

      // Add to wishlist from quickview
      quickviewContent
        .querySelector(".add-to-wishlist-qv")
        ?.addEventListener("click", () => {
          if (!wishlistItems.includes(name)) {
            wishlistItems.push(name);
            updateWishlistCount();
            showToast(
              "Added to Wishlist",
              `${name} added successfully!`,
              "success",
            );
          }
        });
    }
  });
});

// Close quickview
if (quickviewModal) {
  quickviewModal.addEventListener("click", (e) => {
    if (e.target === quickviewModal) {
      quickviewModal.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      quickviewModal.classList.remove("active");
    }
  });
}

/* ===============================
   COMPARE
================================ */
let compareItems = JSON.parse(localStorage.getItem("compare")) || [];
const compareCount = document.querySelector(".compare-count");
const compareBtn = document.querySelector(".compare-btn");

function updateCompareCount() {
  if (compareCount) {
    compareCount.textContent = compareItems.length;
  }
  localStorage.setItem("compare", JSON.stringify(compareItems));
}

document
  .querySelectorAll(".product-icons button:nth-child(2)")
  .forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = btn.closest(".product-card");
      if (card) {
        const name = card.querySelector("h3")?.textContent || "Product";
        const index = compareItems.indexOf(name);
        if (index > -1) {
          compareItems.splice(index, 1);
          showToast("Removed", `${name} removed from compare`, "info");
        } else if (compareItems.length < 4) {
          compareItems.push(name);
          showToast(
            "Added to Compare",
            `${name} added for comparison`,
            "success",
          );
        } else {
          showToast(
            "Limit Reached",
            "You can compare up to 4 products",
            "error",
          );
        }
        updateCompareCount();
      }
    });
  });

updateCompareCount();

// Compare drawer
if (compareBtn) {
  compareBtn.addEventListener("click", () => {
    const drawer = document.querySelector(".compare-drawer");
    if (drawer) {
      drawer.classList.toggle("active");
      renderCompareDrawer();
    }
  });
}

function renderCompareDrawer() {
  const drawer = document.querySelector(".compare-drawer");
  if (!drawer) return;

  if (compareItems.length === 0) {
    drawer.innerHTML = `
            <div class="drawer-header">
                <h3>Compare Products</h3>
                <button class="close-compare"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="empty-compare">
                <i class="fa-solid fa-scale-balanced"></i>
                <p>No products to compare</p>
            </div>
        `;
  } else {
    let html = `
            <div class="drawer-header">
                <h3>Compare (${compareItems.length})</h3>
                <button class="close-compare"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="compare-grid">
        `;
    compareItems.forEach((name, index) => {
      html += `
                <div class="compare-item">
                    <h4>${name}</h4>
                    <button class="remove-compare" data-index="${index}"><i class="fa-solid fa-times-circle"></i></button>
                </div>
            `;
    });
    html += `</div>`;
    drawer.innerHTML = html;

    drawer.querySelectorAll(".remove-compare").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        compareItems.splice(index, 1);
        updateCompareCount();
        renderCompareDrawer();
      });
    });
  }

  drawer.querySelector(".close-compare")?.addEventListener("click", () => {
    drawer.classList.remove("active");
  });

  const overlay = document.querySelector(".drawer-overlay");
  if (overlay) {
    overlay.addEventListener("click", () => {
      drawer.classList.remove("active");
    });
  }
}

/* ===============================
   TOAST SYSTEM
================================ */
function showToast(title, message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const icons = {
    success: "fa-check-circle",
    error: "fa-exclamation-circle",
    info: "fa-info-circle",
    warning: "fa-exclamation-triangle",
  };

  toast.innerHTML = `
        <div class="toast-icon"><i class="fa-solid ${icons[type] || icons.success}"></i></div>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <div class="toast-progress"></div>
    `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ===============================
   COUNTDOWN TIMER
================================ */
function startCountdown(targetDate) {
  const daysEl = document.querySelector(".days");
  const hoursEl = document.querySelector(".hours");
  const minutesEl = document.querySelector(".minutes");
  const secondsEl = document.querySelector(".seconds");

  if (!daysEl) return;

  function updateCountdown() {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const diff = target - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Start countdown (7 days from now)
const futureDate = new Date();
futureDate.setDate(futureDate.getDate() + 7);
startCountdown(futureDate);

/* ===============================
   PRODUCT FILTER (Shop Page)
================================ */
function initProductFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll(".product-card");

  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      products.forEach((product) => {
        if (filter === "all" || product.dataset.category === filter) {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      });
    });
  });
}

initProductFilters();

/* ===============================
   PRICE RANGE FILTER
================================ */
function initPriceRange() {
  const range = document.querySelector(".price-range");
  const minVal = document.querySelector(".price-min");
  const maxVal = document.querySelector(".price-max");

  if (!range) return;

  range.addEventListener("input", () => {
    const value = parseInt(range.value);
    const max = parseInt(range.max);
    if (minVal && maxVal) {
      minVal.textContent = `$${Math.floor(value * 0.3)}`;
      maxVal.textContent = `$${value}`;
    }

    // Filter products
    document.querySelectorAll(".product-card").forEach((card) => {
      const priceText = card.querySelector(".new-price")?.textContent || "$0";
      const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
      card.style.display = price <= value ? "block" : "none";
    });
  });
}

initPriceRange();

/* ===============================
   SMOOTH SCROLL FOR ANCHOR LINKS
================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ===============================
   LAZY LOAD IMAGES
================================ */
if ("IntersectionObserver" in window) {
  const lazyImages = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach((img) => imageObserver.observe(img));
}

/* ===============================
   KEYBOARD NAVIGATION
================================ */
document.addEventListener("keydown", (e) => {
  // Close modals with Escape
  if (e.key === "Escape") {
    document.querySelectorAll(".active").forEach((el) => {
      if (
        el.classList.contains("cart-drawer") ||
        el.classList.contains("compare-drawer") ||
        el.classList.contains("quickview-modal") ||
        el.classList.contains("search-popup")
      ) {
        el.classList.remove("active");
      }
    });
  }

  // Arrow keys for slider
  if (e.key === "ArrowLeft") prevSlide();
  if (e.key === "ArrowRight") nextSlide();
});

/* ===============================
   INITIALIZATION
================================ */
console.log("🪝 HOOK Engine initialized successfully!");

// Update cart count on load
updateCartCount();
updateWishlistCount();
updateCompareCount();

// Export for debugging
window.HOOK = {
  cart: cartItems,
  wishlist: wishlistItems,
  compare: compareItems,
  addToCart,
  showToast,
  goToSlide,
};
