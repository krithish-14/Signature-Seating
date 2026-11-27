const featured = {
  sofa: [
    ["Sofa", "VIP Leather Sofa", "vip-leather-sofa.webp", "Black button-tufted leather sofa with two matching armchairs"],
    ["Sofa", "Ratan Sofa Big", "ratan-sofa-big.webp", "Large rattan sofa with a cane back and white seat cushion"],
    ["Sofa", "Channel Tufted Sofa (White)", "channel-sofa-white.webp", "White modular channel-tufted sofa"],
    ["Sofa", "Cream Double Sofa", "cream-double-sofa.webp", "Cream double sofa"],
    ["Sofa", "Black Double Sofa", "black-double-sofa.webp", "Black double sofa"],
    ["Sofa", "White Double Sofa", "white-double-sofa.webp", "White double sofa"]
  ],
  diwan: [
    ["Diwan", "Yellow Velvet Diwan", "diwan-yellow.webp", "Mustard velvet curved diwan with a pleated base"],
    ["Diwan", "Purple Velvet Diwan", "diwan-purple.webp", "Purple velvet curved diwan"],
    ["Diwan", "Ribbed Velvet Diwan", "ribbed-diwan.webp", "Modular ribbed velvet diwan"],
    ["Diwan", "White Diwan", "white-diwan.webp", "White diwan"],
    ["Diwan", "Colour Diwan", "color-diwan.webp", "Colour diwan"],
    ["Diwan", "Floor Diwan", "floor-diwan.webp", "Floor diwan"]
  ],
  chair: [
    ["Chair", "Golden King Chair", "golden-king.webp", "Gold-framed high-back chair with a white seat and back"],
    ["Chair", "Gold Chiavari Chair", "chiavari-fiber-gold.webp", "Gold chiavari fiber chair"],
    ["Chair", "Cross Back Chair", "cross-back.webp", "Cross-back metal chair"],
    ["Chair", "Louis Ghost Chair", "louis-ghost.webp", "Acrylic Louis ghost chair with arms"],
    ["Chair", "Hi Back White Chair", "hiback-white.webp", "High-back white cushion chair"],
    ["Chair", "Fancy Wooden Chair", "fancy-wooden.webp", "Fancy wooden chair"]
  ]
};

const showcaseImg = document.querySelector("#showcase-img");
const showcaseKind = document.querySelector("#showcase-kind");
const showcaseName = document.querySelector("#showcase-name");
const showcaseOpen = document.querySelector("#showcase-open");
const showcaseDots = document.querySelector("#showcase-dots");
const filters = document.querySelectorAll("[data-filter]");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");

let activeKind = "sofa";
let productIndex = 0;

function currentSet() {
  return featured[activeKind].map(([kindLabel, name, file, alt]) => ({ kindLabel, name, file, alt }));
}

function buildDots() {
  showcaseDots.replaceChildren();
  currentSet().forEach((piece, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", piece.name);
    dot.addEventListener("click", () => showProduct(index));
    showcaseDots.append(dot);
  });
}

function fitFrame(img) {
  const apply = () => {
    img.classList.toggle("is-portrait", img.naturalHeight > img.naturalWidth);
  };
  if (img.complete && img.naturalWidth) apply();
  else img.addEventListener("load", apply, { once: true });
}

function showProduct(index) {
  const set = currentSet();
  productIndex = (index + set.length) % set.length;
  const piece = set[productIndex];
  showcaseImg.src = `images/products/${piece.file}?v=5`;
  showcaseImg.alt = piece.alt;
  fitFrame(showcaseImg);
  showcaseKind.textContent = piece.kindLabel;
  showcaseName.textContent = piece.name;
  showcaseOpen.setAttribute("aria-label", `View larger: ${piece.name}`);
  [...showcaseDots.children].forEach((dot, i) => {
    if (i === productIndex) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

function openLightbox() {
  const piece = currentSet()[productIndex];
  lightboxImg.src = `images/products/${piece.file}?v=5`;
  lightboxImg.alt = piece.alt;
  fitFrame(lightboxImg);
  lightboxCaption.textContent = piece.name;
  lightbox.showModal();
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeKind = button.dataset.filter;
    productIndex = 0;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    buildDots();
    showProduct(0);
  });
});

document.querySelectorAll("[data-jump]").forEach((link) => {
  link.addEventListener("click", () => {
    const match = document.querySelector(`[data-filter="${link.dataset.jump}"]`);
    if (match) match.click();
  });
});

document.querySelector("#product-prev").addEventListener("click", () => showProduct(productIndex - 1));
document.querySelector("#product-next").addEventListener("click", () => showProduct(productIndex + 1));
showcaseOpen.addEventListener("click", openLightbox);

document.querySelector(".showcase").addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showProduct(productIndex - 1);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    showProduct(productIndex + 1);
  }
});

document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

buildDots();
showProduct(0);

const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dots button")];
let slideIndex = 0;
let timer;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === slideIndex;
    slide.classList.toggle("is-active", active);
    if (active) slide.removeAttribute("aria-hidden");
    else slide.setAttribute("aria-hidden", "true");
  });
  dots.forEach((dot, i) => {
    if (i === slideIndex) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

function startSlides() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stopSlides();
  timer = window.setInterval(() => showSlide(slideIndex + 1), 5200);
}

function stopSlides() {
  window.clearInterval(timer);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startSlides();
  });
});
document.querySelector(".hero-stage").addEventListener("mouseenter", stopSlides);
document.querySelector(".hero-stage").addEventListener("mouseleave", startSlides);
startSlides();

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
