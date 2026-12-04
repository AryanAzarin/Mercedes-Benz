"use strict";
// start search and language btn
document.querySelector(".search-text").addEventListener("click", () => {
  alert("Search");
});

document
  .querySelector(".language-switch")
  .addEventListener("click", function () {
    alert("change language: DE / EN");
  });
// end search and language btn

// start scroll nav
const navContainer = document.querySelector(".nav-container");
let lastScrollY = window.scrollY;

const showBottomNavbar = () => {
  navContainer.classList.add("active");
};

const hideBottomNavbar = () => {
  navContainer.classList.remove("active");
};

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY < lastScrollY && currentScrollY > 50) {
    showBottomNavbar();
  } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
    hideBottomNavbar();
  }

  lastScrollY = currentScrollY;
});

navContainer.addEventListener("mouseenter", showBottomNavbar);
navContainer.addEventListener("mouseleave", hideBottomNavbar);
// end scroll nav

// start Vehicles & Innovation
const items = document.querySelectorAll(".grid-item");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2, rootMargin: "0px 0px -30px 0px" },
);

items.forEach((item) => observer.observe(item));

const checkInitial = () => {
  items.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80 && rect.bottom > 40) {
      item.classList.add("reveal");
    }
  });
};
window.addEventListener("load", checkInitial);
setTimeout(checkInitial, 200);
// end Vehicles & Innovation

// start milestones
const milestonesSection = document.querySelector(".milestones-section");
document.querySelector(".milestones-section").classList.contains("reveal");

const milestonesObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        milestonesObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

if (milestonesSection) {
  milestonesObserver.observe(milestonesSection);
}
// end milestones

// start follow
const followSection = document.querySelector(".follow-section");

const followObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        followObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

if (followSection) {
  followObserver.observe(followSection);
}
// end follow

// start scrollToTopBtn
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// end scrollToTopBtn

// start burger menu
const menuText = document.querySelector(".menu-text");
const mobileNav = document.createElement("div");
const overlay = document.createElement("div");

mobileNav.className = "mobile-nav";
overlay.className = "mobile-overlay";

const navItems = document.querySelectorAll(".nav-item");
navItems.forEach((item) => {
  const clonedItem = item.cloneNode(true);
  mobileNav.appendChild(clonedItem);
});

document.body.appendChild(mobileNav);
document.body.appendChild(overlay);

if (menuText) {
  menuText.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
    overlay.classList.toggle("active");
  });
}

overlay.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  overlay.classList.remove("active");
});

mobileNav.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    overlay.classList.remove("active");
  });
});
// end burger menu
