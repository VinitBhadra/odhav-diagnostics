/* ==========================================================================
   Odhav Diagnostics — Interactive Static Site Script
   ========================================================================== */

(function () {
  "use strict";

  // 1. Footer Year
  var yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1b. Hero Diagnostic Center Carousel
  var carousel = document.getElementById("heroCarousel");
  var carouselTrack = document.getElementById("carouselTrack");
  var carouselPrev = document.getElementById("carouselPrev");
  var carouselNext = document.getElementById("carouselNext");
  var carouselCounter = document.getElementById("carouselCounter");
  var carouselDots = document.querySelectorAll(".carousel-dot");

  if (carousel && carouselTrack && carouselDots.length > 0) {
    var totalSlides = carouselDots.length;
    var activeSlide = 0;
    var autoTimer = null;
    var touchStartX = 0;

    function goToSlide(index) {
      activeSlide = (index + totalSlides) % totalSlides;
      carouselTrack.style.transform = "translateX(-" + activeSlide * 100 + "%)";
      if (carouselCounter) {
        carouselCounter.textContent = activeSlide + 1 + " / " + totalSlides;
      }
      carouselDots.forEach(function (dot, idx) {
        var isCurrent = idx === activeSlide;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoTimer = setInterval(function () {
        goToSlide(activeSlide + 1);
      }, 5000);
    }

    function stopAutoPlay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (carouselPrev) {
      carouselPrev.addEventListener("click", function () {
        goToSlide(activeSlide - 1);
        startAutoPlay();
      });
    }

    if (carouselNext) {
      carouselNext.addEventListener("click", function () {
        goToSlide(activeSlide + 1);
        startAutoPlay();
      });
    }

    carouselDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var target = parseInt(dot.getAttribute("data-slide") || "0", 10);
        goToSlide(target);
        startAutoPlay();
      });
    });

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        goToSlide(activeSlide - 1);
        startAutoPlay();
      } else if (e.key === "ArrowRight") {
        goToSlide(activeSlide + 1);
        startAutoPlay();
      }
    });

    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);
    carousel.addEventListener("focusin", stopAutoPlay);
    carousel.addEventListener("focusout", startAutoPlay);

    carousel.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches && e.touches[0]) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );

    carousel.addEventListener(
      "touchend",
      function (e) {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          goToSlide(diff > 0 ? activeSlide + 1 : activeSlide - 1);
          startAutoPlay();
        }
      },
      { passive: true }
    );

    startAutoPlay();
  }

  // 2. Mobile Navigation Toggle
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Service Category Filtering
  var filterTabs = document.querySelectorAll(".filter-tab");
  var serviceCards = document.querySelectorAll("#servicesGrid .service-card");

  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var category = tab.getAttribute("data-filter");

      filterTabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });

      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      serviceCards.forEach(function (card) {
        var cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // 4. Package Selection -> Pre-fill Booking Form
  var packageButtons = document.querySelectorAll(".select-package");
  var serviceSelect = document.getElementById("serviceSelect");
  var bookingSection = document.getElementById("book");
  var patientNameInput = document.getElementById("patientName");

  packageButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pkgName = btn.getAttribute("data-package");
      if (serviceSelect && pkgName) {
        serviceSelect.value = pkgName;
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (patientNameInput) {
        setTimeout(function () {
          patientNameInput.focus({ preventScroll: true });
        }, 350);
      }
    });
  });

  // 5. Patient Guide Accordion
  var accordionTriggers = document.querySelectorAll("#faqAccordion .accordion-trigger");

  accordionTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".accordion-item");
      if (!item) return;

      var willOpen = !item.classList.contains("is-open");

      document.querySelectorAll("#faqAccordion .accordion-item").forEach(function (el) {
        el.classList.remove("is-open");
        var btn = el.querySelector(".accordion-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 6. Preferred Date Default (Today)
  var dateInput = document.getElementById("preferredDate");
  if (dateInput) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    var todayStr = yyyy + "-" + mm + "-" + dd;
    dateInput.setAttribute("min", todayStr);
    dateInput.value = todayStr;
  }

  // 7. Booking Form Submission -> WhatsApp + Confirmation Summary
  var bookingForm = document.getElementById("bookingForm");
  var bookingStatus = document.getElementById("bookingStatus");

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("patientName").value || "").trim();
      var phone = (document.getElementById("patientPhone").value || "").trim();
      var service = (document.getElementById("serviceSelect").value || "").trim();
      var prefDate = (document.getElementById("preferredDate").value || "").trim();
      var prefSlot = (document.getElementById("preferredSlot").value || "").trim();
      var notes = (document.getElementById("notes").value || "").trim();

      var digits = phone.replace(/\D/g, "");
      if (!name || digits.length < 10) {
        bookingStatus.style.background = "#fef2f2";
        bookingStatus.style.borderColor = "#fecaca";
        bookingStatus.style.color = "#991b1b";
        bookingStatus.textContent = "Please enter your name and a valid 10-digit mobile number.";
        bookingStatus.classList.add("is-visible");
        return;
      }

      var messageLines = [
        "Hello Odhav Diagnostics,",
        "I would like to inquire/book a diagnostic test:",
        "- Patient Name: " + name,
        "- Phone: " + phone,
        "- Test / Package: " + service
      ];

      if (prefDate) {
        messageLines.push("- Preferred Date: " + prefDate);
      }
      if (prefSlot) {
        messageLines.push("- Preferred Slot: " + prefSlot);
      }
      if (notes) {
        messageLines.push("- Notes: " + notes);
      }

      var whatsappUrl =
        "https://wa.me/917383282266?text=" + encodeURIComponent(messageLines.join("\n"));

      bookingStatus.style.background = "";
      bookingStatus.style.borderColor = "";
      bookingStatus.style.color = "";
      bookingStatus.innerHTML = "";

      var strong = document.createElement("strong");
      strong.textContent = "Request prepared for " + name + " (" + service + "). ";
      bookingStatus.appendChild(strong);

      var infoText = document.createTextNode(
        "If WhatsApp did not open automatically, use the link below or call +91 73832 82266: "
      );
      bookingStatus.appendChild(infoText);

      var waLink = document.createElement("a");
      waLink.href = whatsappUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.style.fontWeight = "700";
      waLink.style.textDecoration = "underline";
      waLink.textContent = "Open WhatsApp Request ↗";
      bookingStatus.appendChild(waLink);

      bookingStatus.classList.add("is-visible");

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 8. Live Clinic Status Badge (IST: 8:00 AM – 9:00 PM Daily)
  var liveStatusBadge = document.getElementById("liveStatusBadge");
  var liveStatusText = document.getElementById("liveStatusText");

  if (liveStatusBadge && liveStatusText) {
    try {
      var nowUtc = new Date();
      var istString = nowUtc.toLocaleString("en-US", { timeZone: "Asia/Kolkata", hour12: false });
      var istDate = new Date(istString);
      var hour = istDate.getHours();
      var isOpen = hour >= 8 && hour < 21;

      if (isOpen) {
        liveStatusBadge.classList.remove("pill-badge--closed");
        liveStatusText.textContent = "Open Now · Closes 9:00 PM (Mon–Sun)";
      } else {
        liveStatusBadge.classList.add("pill-badge--closed");
        liveStatusText.textContent =
          hour < 8 ? "Opens Today at 8:00 AM (8 AM – 9 PM)" : "Opens Tomorrow at 8:00 AM (8 AM – 9 PM)";
      }
    } catch (e) {
      liveStatusText.textContent = "Open Daily · 8:00 AM – 9:00 PM";
    }
  }

  // 9. Interactive Test Directory Search & Preparation Filter
  var testSearchInput = document.getElementById("testSearchInput");
  var prepPills = document.querySelectorAll(".prep-pill");
  var testRows = document.querySelectorAll("#testDirectory .test-row");
  var testEmptyMsg = document.getElementById("testEmptyMsg");
  var notesField = document.getElementById("notes");
  var activePrepFilter = "all";

  function applyTestFilters() {
    if (!testRows.length) return;
    var query = testSearchInput ? testSearchInput.value.trim().toLowerCase() : "";
    var visibleCount = 0;

    testRows.forEach(function (row) {
      var prep = row.getAttribute("data-prep") || "";
      var keywords = (row.getAttribute("data-keywords") || "").toLowerCase();
      var text = (row.textContent || "").toLowerCase();

      var matchesPrep = activePrepFilter === "all" || prep === activePrepFilter;
      var matchesQuery = !query || keywords.indexOf(query) !== -1 || text.indexOf(query) !== -1;
      var show = matchesPrep && matchesQuery;

      row.classList.toggle("is-hidden", !show);
      if (show) visibleCount += 1;
    });

    if (testEmptyMsg) {
      testEmptyMsg.classList.toggle("is-visible", visibleCount === 0);
    }
  }

  if (testSearchInput) {
    testSearchInput.addEventListener("input", applyTestFilters);
  }

  prepPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      activePrepFilter = pill.getAttribute("data-prep") || "all";
      prepPills.forEach(function (p) {
        p.classList.remove("is-active");
      });
      pill.classList.add("is-active");
      applyTestFilters();
    });
  });

  document.querySelectorAll(".book-test-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".test-row");
      var testName = btn.getAttribute("data-test") || "";
      var targetService = row ? row.getAttribute("data-service") : "";

      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
      if (notesField && testName) {
        notesField.value = "Inquiring for: " + testName;
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (patientNameInput) {
        setTimeout(function () {
          patientNameInput.focus({ preventScroll: true });
        }, 350);
      }
    });
  });

  // 10. Copy Clinic Address & Plus Code
  var copyAddressBtn = document.getElementById("copyAddressBtn");
  if (copyAddressBtn) {
    var defaultCopyLabel = copyAddressBtn.textContent;
    copyAddressBtn.addEventListener("click", function () {
      var fullAddr =
        "Odhav Diagnostics, Shop No. 21, 1st Floor, Chamunda Dream City, Koparli Rd, Opposite Dhanlaxmi Building, Chhiri, Chharwada, Vapi, Gujarat 396195 (Plus Code: 9WHP+F3 Vapi, Gujarat)";

      function showCopied() {
        copyAddressBtn.textContent = "Address Copied ✓";
        setTimeout(function () {
          copyAddressBtn.textContent = defaultCopyLabel;
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullAddr).then(showCopied).catch(showCopied);
      } else {
        showCopied();
      }
    });
  }

  // 11. Active Nav Link on Scroll & Back-to-Top Button
  var navSectionLinks = document.querySelectorAll(".nav-links a[href^='#']");
  var backToTopBtn = document.getElementById("backToTop");
  var trackedSections = [];

  navSectionLinks.forEach(function (link) {
    var targetId = link.getAttribute("href").slice(1);
    var sectionEl = document.getElementById(targetId);
    if (sectionEl) {
      trackedSections.push({ id: targetId, el: sectionEl, link: link });
    }
  });

  function onScrollUpdate() {
    var scrollPos = window.scrollY || window.pageYOffset;

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollPos > 520);
    }

    var currentId = "";
    trackedSections.forEach(function (item) {
      if (scrollPos + 140 >= item.el.offsetTop) {
        currentId = item.id;
      }
    });

    trackedSections.forEach(function (item) {
      item.link.classList.toggle("is-active", item.id === currentId);
    });
  }

  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 12. Subtle Scroll-Reveal Animations
  var revealTargets = document.querySelectorAll(
    ".service-card, .package-card, .process-step, .review-card, .trust-item, .screen-guide, .visit-checklist, .stat"
  );

  if ("IntersectionObserver" in window && revealTargets.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }
  // 13. Scroll Progress Bar
  var scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    var updateProgress = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      scrollProgress.style.transform = "scaleX(" + ratio + ")";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  // 14. Animated Stat Counters
  var statNums = document.querySelectorAll(".stat__num[data-count]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count") || "0");
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var duration = 1200;
    var start = null;

    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (statNums.length && !reduceMotion && "IntersectionObserver" in window) {
    var statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statNums.forEach(function (el) {
      statObserver.observe(el);
    });
  }

  // 15. Health Screening Guide Tabs
  var screenTabs = document.querySelectorAll(".screen-tab");
  var screenPanels = document.querySelectorAll(".screen-panel");

  function activateScreenTab(tab, focus) {
    var key = tab.getAttribute("data-screen");
    screenTabs.forEach(function (t) {
      var isCurrent = t === tab;
      t.classList.toggle("is-active", isCurrent);
      t.setAttribute("aria-selected", isCurrent ? "true" : "false");
      t.setAttribute("tabindex", isCurrent ? "0" : "-1");
    });
    screenPanels.forEach(function (panel) {
      var isCurrent = panel.id === "screen-panel-" + key;
      panel.classList.toggle("is-active", isCurrent);
      panel.hidden = !isCurrent;
    });
    if (focus) tab.focus();
  }

  screenTabs.forEach(function (tab, idx) {
    tab.setAttribute("tabindex", idx === 0 ? "0" : "-1");
    tab.addEventListener("click", function () {
      activateScreenTab(tab, false);
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = screenTabs[(idx + 1) % screenTabs.length];
      if (e.key === "ArrowLeft") next = screenTabs[(idx - 1 + screenTabs.length) % screenTabs.length];
      if (next) {
        e.preventDefault();
        activateScreenTab(next, true);
      }
    });
  });

  document.querySelectorAll(".screen-book-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.closest(".screen-panel");
      var title = btn.getAttribute("data-screen-title") || "";
      var tests = panel
        ? Array.prototype.map.call(panel.querySelectorAll(".screen-tests li"), function (li) {
            return li.textContent.trim();
          })
        : [];

      if (serviceSelect) {
        serviceSelect.value = btn.getAttribute("data-service") || "Complete Full Body Checkup";
      }
      if (notesField) {
        notesField.value = "Screening for " + title + ": " + tests.join(", ");
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (patientNameInput) {
        setTimeout(function () {
          patientNameInput.focus({ preventScroll: true });
        }, 350);
      }
    });
  });
})();
