// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".proj-card");

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    projects.forEach((p) => {
      const show = cat === "all" || p.dataset.cat.split(" ").includes(cat);
      p.classList.toggle("hidden", !show);
    });
  });
});

// Full screen photo viewer for project pictures
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
let lbGroup = [];
let lbIndex = 0;

function showPhoto(i) {
  lbIndex = (i + lbGroup.length) % lbGroup.length;
  const img = lbGroup[lbIndex];
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = img.alt + " (" + (lbIndex + 1) + " of " + lbGroup.length + ")";
  const multi = lbGroup.length > 1;
  lbPrev.hidden = !multi;
  lbNext.hidden = !multi;
}

document.querySelectorAll(".proj-gallery img").forEach((img) => {
  img.tabIndex = 0;
  img.setAttribute("role", "button");
  img.setAttribute("aria-label", "Open full screen view: " + img.alt);
  const open = () => {
    lbGroup = Array.from(img.closest(".proj-card").querySelectorAll(".proj-gallery img"));
    showPhoto(lbGroup.indexOf(img));
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
  };
  img.addEventListener("click", open);
  img.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
});

const closeLightbox = () => {
  if (typeof lightbox.close === "function") {
    lightbox.close();
  } else {
    lightbox.removeAttribute("open");
  }
};

document.getElementById("lbClose").addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => showPhoto(lbIndex - 1));
lbNext.addEventListener("click", () => showPhoto(lbIndex + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
lightbox.addEventListener("keydown", (e) => {
  if (!lbGroup.length) return;
  if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
  if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
});
lightbox.addEventListener("close", () => {
  lbImg.src = "";
});

// FAQ accordion: keep one open at a time
document.querySelectorAll(".faq").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}
