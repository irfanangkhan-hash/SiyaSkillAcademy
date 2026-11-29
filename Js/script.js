
/* ==================================================
   SIYA SKILL ACADEMY — WEBSITE JAVASCRIPT
   Mobile Menu + Automatic Hero Slider
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==============================================
       1. MOBILE NAVIGATION MENU
    ============================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        function closeMenu() {
            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        function openMenu() {
            navMenu.classList.add("active");
            menuToggle.classList.add("active");
            menuToggle.setAttribute("aria-expanded", "true");
        }

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Toggle navigation menu");

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            if (navMenu.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu after clicking any navigation link
        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {
            if (
                navMenu.classList.contains("active") &&
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Close menu with Escape key
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close menu when screen becomes desktop size
        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    /* ==============================================
       2. SIYA SKILL ACADEMY — HERO SLIDER
    ============================================== */

    const slider = document.getElementById("siyaSlider") ||
                   document.querySelector(".siya-slider");

    const dotsContainer = document.getElementById("siyaDots");

    if (!slider) {
        console.warn("SIYA slider not found.");
        return;
    }

    const slides = Array.from(
        slider.querySelectorAll(".siya-slide")
    );

    if (!slides.length) {
        console.warn("No SIYA slides found.");
        return;
    }

    let currentSlide = 0;
    let sliderTimer = null;
    let isPaused = false;

    // Create navigation dots
    if (dotsContainer) {
        dotsContainer.innerHTML = "";

        slides.forEach(function (slide, index) {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "siya-dot";
            dot.setAttribute(
                "aria-label",
                "Go to slide " + (index + 1)
            );

            dot.addEventListener("click", function () {
                showSiyaSlide(index);
                restartAutoSlide();
            });

            dotsContainer.appendChild(dot);
        });
    }

    const dots = dotsContainer
        ? dotsContainer.querySelectorAll("button")
        : [];

    // Show selected slide
    function showSiyaSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach(function (slide, i) {
            const active = i === currentSlide;

            slide.classList.toggle("active", active);
            slide.setAttribute("aria-hidden", String(!active));
        });

        dots.forEach(function (dot, i) {
            const active = i === currentSlide;

            dot.classList.toggle("active", active);

            if (active) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });
    }

    // Previous / Next arrow function
    window.moveSiyaSlide = function (direction) {
        const step = Number(direction);

        if (!Number.isFinite(step)) return;

        showSiyaSlide(currentSlide + step);
        restartAutoSlide();
    };

    // Stop automatic slider
    function stopAutoSlide() {
        if (sliderTimer !== null) {
            clearInterval(sliderTimer);
            sliderTimer = null;
        }
    }

    // Start automatic slider
    function startAutoSlide() {
        stopAutoSlide();

        if (document.hidden || isPaused || slides.length < 2) {
            return;
        }

        sliderTimer = setInterval(function () {
            showSiyaSlide(currentSlide + 1);
        }, 4000);
    }

    // Restart timer after manual navigation
    function restartAutoSlide() {
        startAutoSlide();
    }

    // Pause on mouse hover
    slider.addEventListener("mouseenter", function () {
        isPaused = true;
        stopAutoSlide();
    });

    slider.addEventListener("mouseleave", function () {
        isPaused = false;
        startAutoSlide();
    });

    // Mobile swipe support
    let touchStartX = 0;

    slider.addEventListener("touchstart", function (event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener("touchend", function (event) {
        const touchEndX = event.changedTouches[0].screenX;
        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {
            showSiyaSlide(
                currentSlide + (difference > 0 ? 1 : -1)
            );

            restartAutoSlide();
        }
    }, { passive: true });

    // Pause when browser tab is hidden
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            stopAutoSlide();
        } else {
            startAutoSlide();
        }
    });

    // Initialize slider
    const activeIndex = slides.findIndex(function (slide) {
        return slide.classList.contains("active");
    });

    currentSlide = activeIndex >= 0 ? activeIndex : 0;

    showSiyaSlide(currentSlide);
    startAutoSlide();

});
