//event timer

// const circle1 = document.querySelectorAll("[id^='progressCircle1']");

// const text1 = document.querySelectorAll("[id^='timerText1']");

// const circle2 = document.querySelectorAll("[id^='progressCircle2']");

// const text2 = document.querySelectorAll("[id^='timerText2']");

// const circle3 = document.querySelectorAll("[id^='progressCircle3']");

// const text3 = document.querySelectorAll("[id^='timerText3']");

// const circle4 = document.querySelectorAll("[id^='progressCircle4']");

// const text4 = document.querySelectorAll("[id^='timerText4']");

// const endDate = new Date("2025-07-01T00:00:00Z");

// const radius = 40;
// const circumference = 2 * Math.PI * radius;
// //days

// circle1.forEach((circle, index) => {
//   circle.style.strokeDasharray = circumference;
//   circle.style.strokeDashoffset = circumference;
// });
// //hours

// circle2.forEach((circle, index) => {
//   circle.style.strokeDasharray = circumference;
//   circle.style.strokeDashoffset = circumference;
// });
// //minutes

// circle3.forEach((circle, index) => {
//   circle.style.strokeDasharray = circumference;
//   circle.style.strokeDashoffset = circumference;
// });
// //seconds

// circle4.forEach((circle, index) => {
//   circle.style.strokeDasharray = circumference;
//   circle.style.strokeDashoffset = circumference;
// });

// function updateProgress() {
//   const now = new Date();
//   const diff = endDate - now;
//   if (diff <= 0) return;
//   const totalTime = Math.floor(diff / 1000);
//   let currentTime1 = Math.floor(totalTime / (60 * 60 * 24));
//   let currentTime2 = Math.floor((totalTime % (60 * 60 * 24)) / 3600);
//   let currentTime3 = Math.floor(((totalTime % (60 * 60 * 24)) % 3600) / 60);
//   let currentTime4 = Math.floor(((totalTime % (60 * 60 * 24)) % 3600) % 60);

//   const percent1 = currentTime1 / 30;

//   circle1.forEach((circle, index) => {
//     circle.style.strokeDashoffset = circumference * (1 - percent1);
//   });

//   text1.forEach((text, index) => {
//     text.textContent = currentTime1;
//   });
//   const percent2 = currentTime2 / 24;

//   circle2.forEach((circle, index) => {
//     circle.style.strokeDashoffset = circumference * (1 - percent2);
//   });

//   text2.forEach((text, index) => {
//     text.textContent = currentTime2;
//   });
//   const percent3 = currentTime3 / 60;

//   circle3.forEach((circle, index) => {
//     circle.style.strokeDashoffset = circumference * (1 - percent3);
//   });

//   text3.forEach((text, index) => {
//     text.textContent = currentTime3;
//   });
//   const percent4 = currentTime4 / 60;

//   circle4.forEach((circle, index) => {
//     circle.style.strokeDashoffset = circumference * (1 - percent4);
//   });

//   text4.forEach((text, index) => {
//     text.textContent = currentTime4;
//   });

//   updateProgress();
// }
// setInterval(updateProgress, 1000);

//flavor categories
function applyPadding(swiperInstance) {
  const slides = document.querySelectorAll("#flavor-slide");
  slides.forEach((slide, index) => {
    const offset = Math.abs(index - swiperInstance.activeIndex);
    slide.style.paddingTop = `${Math.min(offset, 4) * 6}%`;
  });
}

function hideParagraph(swiper) {
  swiper.slides.forEach((slide) => {
    const info = slide.querySelector("#swiper-item-description");
    const absolute = slide.querySelector("#active-img");
    const img = slide.querySelector("#not-active-img");

    if (info) info.style.display = "none";
    if (absolute) absolute.style.display = "none";
    if (img) img.style.display = "flex";
  });
  const activeSlide = swiper.slides[swiper.activeIndex];

  const info = activeSlide.querySelector("#swiper-item-description");

  const absolute = activeSlide.querySelector("#active-img");
  const img = activeSlide.querySelector("#not-active-img");

  if (info) info.style.display = "flex";
  if (absolute) absolute.style.display = "block";
  if (img) img.style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 6.2,
    spaceBetween: 20,
    centeredSlides: true,
    initialSlide: 3,
    speed: 600,
    navigation: {
      nextEl: ".button-next",
      prevEl: ".button-prev",
    },

    on: {
      slideChange: function () {
        applyPadding(this);
        hideParagraph(this);
      },
      init: function () {
        applyPadding(this);
      },
    },
    breakpoints: {
      0: {
        slidesPerView: 4.2,
        spaceBetween: 5,
      },
      768: {
        slidesPerView: 4.6,
        spaceBetween: 10,
      },
      1100: {
        slidesPerView: 6,
        spaceBetween: 15,
      },
    },
  });
});

//flavor section
function applyPadding2(swiperInstance) {
  const slides = document.querySelectorAll("#flavor-slide2");
  slides.forEach((slide, index) => {
    const offset = Math.abs(index - swiperInstance.activeIndex);
    slide.style.paddingTop = `${Math.min(offset, 4) * 6}%`;
  });
}

function hideParagraph2(swiper) {
  swiper.slides.forEach((slide) => {
    const info = slide.querySelector("#swiper-item-description2");

    const absolute = slide.querySelector("#active-img2");
    const img = slide.querySelector("#not-active-img2");
    if (info) info.style.display = "none";
    if (absolute) absolute.style.display = "none";
    if (img) img.style.display = "flex";
  });
  const activeSlide = swiper.slides[swiper.activeIndex];
  const info = activeSlide.querySelector("#swiper-item-description2");

  const absolute = activeSlide.querySelector("#active-img2");
  const img = activeSlide.querySelector("#not-active-img2");
  if (info) info.style.display = "flex";
  if (absolute) absolute.style.display = "block";
  if (img) img.style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  const swiper = new Swiper(".mySwiper3", {
    slidesPerView: 6.2,
    spaceBetween: 20,
    centeredSlides: true,
    initialSlide: 3,
    speed: 600,
    navigation: {
      nextEl: ".button-next2",
      prevEl: ".button-prev2",
    },

    on: {
      slideChange: function () {
        applyPadding2(this);
        hideParagraph2(this);
      },
      init: function () {
        applyPadding2(this);
      },
    },
    breakpoints: {
      0: {
        slidesPerView: 4.2,
        spaceBetween: 5,
      },
      768: {
        slidesPerView: 4.6,
        spaceBetween: 10,
      },
      1100: {
        slidesPerView: 6,
        spaceBetween: 15,
      },
    },
  });
});

// special plates swiper
var swiper2 = new Swiper(".mySwiper2", {
  rtl: true,
  slidesPerView: 3.5,
  spaceBetween: 10,
  freeMode: true,
  loop: true,
  slideToClickedSlide: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// grades swiper
var swiper4 = new Swiper(".mySwiper4", {
  slidesPerView: 4.5,
  spaceBetween: 14,
  freeMode: true,
});
var swiper5 = new Swiper(".mySwiper5", {
  slidesPerView: 4.5,
  spaceBetween: 14,
  freeMode: true,
});
var swiper6 = new Swiper(".mySwiper6", {
  rtl: true,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
var swiper7 = new Swiper(".mySwiper7", {
  rtl: true,
  slidesPerView: 3.5,
  spaceBetween: 29,
  allowTouchMove: false,
  freeMode: true,

  navigation: {
    nextEl: ".button-next",
    prevEl: ".button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1.7,
      spaceBetween: 5,
    },
    768: {
      slidesPerView: 2.5,
      spaceBetween: 10,
    },
    1024: {
      slidesPerView: 3.5,
      spaceBetween: 15,
    },
  },
});
var swiper8 = new Swiper(".mySwiper8", {
  rtl: true,
  slidesPerView: 3.5,
  spaceBetween: 29,
  allowTouchMove: false,
  freeMode: true,

  navigation: {
    nextEl: ".button-next",
    prevEl: ".button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1.3,
      spaceBetween: 5,
    },
    768: {
      slidesPerView: 2.2,
      spaceBetween: 10,
    },
    1024: {
      slidesPerView: 2.6,
      spaceBetween: 15,
    },
  },
});
var swiper9 = new Swiper(".mySwiper9", {
  rtl: true,
  slidesPerView: 3.5,
  spaceBetween: 29,

  freeMode: true,

  breakpoints: {
    0: {
      slidesPerView: 1.3,
      spaceBetween: 12,
    },
    768: {
      slidesPerView: 1.6,
      spaceBetween: 14,
    },
    1024: {
      slidesPerView: 2.9,
      spaceBetween: 15,
    },
  },
});
var swiper = new Swiper(".mySwipergallery", {
  navigation: {
    nextEl: ".button-next",
    prevEl: ".button-prev",
  },
});

// responsive mobile menu
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
const exit = document.getElementById("exit-icon");

toggle.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});
exit.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});
// menu modal
const fixedsearch = document.getElementById("fixedsearch");
const form = document.getElementById("search-form");
const exit_search = document.getElementById("exit-search-icon");

fixedsearch.addEventListener("click", () => {
  form.classList.toggle("hidden");
});
exit_search.addEventListener("click", () => {
  form.classList.toggle("hidden");
});
