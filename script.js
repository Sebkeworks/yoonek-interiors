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

// Stagger the service list reveal
document.querySelectorAll(".services-list").forEach((list) => {
  list.querySelectorAll(".service").forEach((el, i) => {
    el.style.transitionDelay = i * 55 + "ms";
  });
});
document.querySelectorAll(".service").forEach((el) => {
  el.addEventListener("transitionend", () => {
    el.style.transitionDelay = "";
  });
});

// Scroll progress bar, hero parallax and nav highlight
const scrollBar = document.getElementById("scrollBar");
const heroEl = document.querySelector(".hero");
const heroBg = document.querySelector(".hero-bg");
const heroCopy = document.querySelector(".hero-copy");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollBar) {
    scrollBar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
  }
  if (reduceMotion || !heroEl) return;
  if (window.innerWidth > 900 && y < heroEl.offsetHeight) {
    if (heroBg) heroBg.style.translate = "0 " + y * 0.22 + "px";
    if (heroCopy) {
      heroCopy.style.translate = "0 " + y * -0.09 + "px";
      heroCopy.style.opacity = String(Math.max(0, 1 - y / (heroEl.offsetHeight * 0.8)));
    }
  }
}

let scrollTick = false;
window.addEventListener("scroll", () => {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => {
    onScroll();
    scrollTick = false;
  });
}, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// Mark the menu link of the section in view
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const spySections = Array.from(navLinks)
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && spySections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          a.classList.toggle("current", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  spySections.forEach((s) => spy.observe(s));
}
