(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      navToggle.classList.toggle("active");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
      });
    });
  }

  /* ---------- Gallery filter (scoped to main portfolio only) ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var portfolioItems = document.querySelectorAll("#gallery .gallery-item");
  var galleryItemsAll = document.querySelectorAll(".gallery-item");

  /* Na start 12 zdjęć, reszta po kliknięciu */
  var allShown = false;
  var moreBtn = document.getElementById("galleryMore");
  if (moreBtn) moreBtn.addEventListener("click", function () {
    allShown = true;
    moreBtn.hidden = true;
    portfolioItems.forEach(function (item) { item.classList.remove("is-hidden"); });
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      var filter = btn.getAttribute("data-filter");

      portfolioItems.forEach(function (item) {
        var show = filter === "all"
          ? allShown || !item.classList.contains("is-extra")
          : item.getAttribute("data-category") === filter;
        item.classList.toggle("is-hidden", !show);
      });
      if (moreBtn) moreBtn.hidden = allShown || filter !== "all";
    });
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxPrev = document.getElementById("lightboxPrev");
  var lightboxNext = document.getElementById("lightboxNext");

  var visibleItems = [];
  var currentIndex = 0;

  function getVisibleItems(group) {
    return Array.prototype.filter.call(galleryItemsAll, function (item) {
      var itemGroup = item.getAttribute("data-group") || "portfolio";
      return itemGroup === group && !item.classList.contains("is-hidden");
    });
  }

  function openLightbox(item) {
    var group = item.getAttribute("data-group") || "portfolio";
    visibleItems = getVisibleItems(group);
    currentIndex = visibleItems.indexOf(item);
    if (currentIndex === -1) currentIndex = 0;
    showCurrent();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function showCurrent() {
    var item = visibleItems[currentIndex];
    if (!item) return;
    var img = item.querySelector("img");
    var captionEl = item.querySelector("figcaption");
    lightboxImg.src = item.getAttribute("data-full") || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = captionEl ? captionEl.textContent.replace(/\s+/g, " ").trim() : "";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }

  function showNext() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    showCurrent();
  }

  function showPrev() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    showCurrent();
  }

  galleryItemsAll.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightbox(item);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener("click", showNext);
  if (lightboxPrev) lightboxPrev.addEventListener("click", showPrev);

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(
    ".section-kicker, .section-title, .section-lead, .about-grid, .fleet-grid, .services-grid, .gallery, .contact-grid, .cennik-inner"
  );

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );

    revealEls.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ---------- Sticky header shrink on scroll ---------- */
  var header = document.getElementById("header");
  if (header) {
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  /* ---------- Pasek „Zadzwoń” na telefonie: dopiero pod górnym zdjęciem ---------- */
  var hero = document.querySelector(".hero");
  var callBar = document.querySelector(".call-bar");
  if (hero && callBar && "IntersectionObserver" in window) {
    callBar.classList.add("call-bar-off");
    new IntersectionObserver(function (e) {
      callBar.classList.toggle("call-bar-off", e[0].isIntersecting);
    }, { rootMargin: "-90px 0px 0px 0px" }).observe(hero);
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
