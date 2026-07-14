/*==========================================================
        HOOK HERO SLIDER ENGINE v1.0
==========================================================*/

class HeroSlider {
  constructor(selector) {
    this.slider = document.querySelector(selector);

    this.slides = this.slider.querySelectorAll(".hero-slide");

    this.prev = document.querySelector(".hero-prev");

    this.next = document.querySelector(".hero-next");

    this.dots = document.querySelectorAll(".hero-pagination span");

    this.index = 0;

    this.interval = null;

    this.duration = 5000;

    this.init();
  }

  init() {
    this.show(this.index);

    this.autoPlay();

    this.events();
  }

  show(i) {
    this.slides.forEach((slide) => {
      slide.classList.remove("active");
    });

    this.dots.forEach((dot) => {
      dot.classList.remove("active");
    });

    this.slides[i].classList.add("active");

    this.dots[i].classList.add("active");
  }

  nextSlide() {
    this.index++;

    if (this.index >= this.slides.length) {
      this.index = 0;
    }

    this.show(this.index);
  }

  prevSlide() {
    this.index--;

    if (this.index < 0) {
      this.index = this.slides.length - 1;
    }

    this.show(this.index);
  }

  autoPlay() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, this.duration);
  }

  stop() {
    clearInterval(this.interval);
  }

  restart() {
    this.stop();

    this.autoPlay();
  }

  events() {
    this.next.onclick = () => {
      this.nextSlide();

      this.restart();
    };

    this.prev.onclick = () => {
      this.prevSlide();

      this.restart();
    };

    this.dots.forEach((dot, index) => {
      dot.onclick = () => {
        this.index = index;

        this.show(index);

        this.restart();
      };
    });

    this.slider.addEventListener("mouseenter", () => {
      this.stop();
    });

    this.slider.addEventListener("mouseleave", () => {
      this.autoPlay();
    });
  }
}

new HeroSlider(".hero-slider");
/*==========================================================
        TOUCH + DRAG ENGINE
==========================================================*/

let startX = 0;
let endX = 0;
let isDragging = false;

this.slider.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

this.slider.addEventListener("touchmove", (e) => {
  endX = e.touches[0].clientX;
});

this.slider.addEventListener("touchend", () => {
  if (startX - endX > 80) {
    this.nextSlide();

    this.restart();
  }

  if (endX - startX > 80) {
    this.prevSlide();

    this.restart();
  }
});

/*========================================*/

this.slider.addEventListener("mousedown", (e) => {
  startX = e.clientX;

  isDragging = true;
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  endX = e.clientX;
});

window.addEventListener("mouseup", () => {
  if (!isDragging) return;

  isDragging = false;

  if (startX - endX > 100) {
    this.nextSlide();

    this.restart();
  }

  if (endX - startX > 100) {
    this.prevSlide();

    this.restart();
  }
});

/*==========================================
KEYBOARD
==========================================*/

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    this.nextSlide();

    this.restart();
  }

  if (e.key === "ArrowLeft") {
    this.prevSlide();

    this.restart();
  }
});

/*==========================================
PROGRESS BAR
==========================================*/

const progress = document.querySelector(".hero-progress");

let percent = 0;

setInterval(() => {
  percent++;

  progress.style.width = percent + "%";

  if (percent >= 100) {
    percent = 0;
  }
}, 50);

/*==========================================
LAZY IMAGE
==========================================*/

const heroImages = document.querySelectorAll(".hero-slide img");

heroImages.forEach((img) => {
  img.loading = "lazy";
});

/*==========================================
PARALLAX
==========================================*/

window.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 40;

  const y = (window.innerHeight / 2 - e.pageY) / 40;

  heroImages.forEach((img) => {
    img.style.transform = `translate(${x}px,${y}px)`;
  });
});
