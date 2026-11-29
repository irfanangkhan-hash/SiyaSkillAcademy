
/* ==========================================
   SIYA SKILL ACADEMY — COMPLETE SLIDER
   Auto Slide + Arrows + Dots + Mobile Swipe
========================================== */

(function () {
    "use strict";

    let currentSlide = 0;
    let sliderTimer = null;
    let slides = [];
    let dotsContainer = null;
    let slider = null;
    let isPaused = false;

    function showSiyaSlide(index) {
        if (!slides.length) return;

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach(function (slide, i) {
            const isActive = i === currentSlide;

            slide.classList.toggle("active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll("button");

            dots.forEach(function (dot, i) {
                const isActive = i === currentSlide;

                dot.classList.toggle("active", isActive);

                if (isActive) {
                    dot.setAttribute("aria-current", "true");
                } else {
                    dot.removeAttribute("aria-current");
                }
            });
        }
    }

    function stopSiyaAutoSlide() {
        if (sliderTimer !== null) {
            clearInterval(sliderTimer);
            sliderTimer = null;
        }
    }

    function startSiyaAutoSlide() {
        stopSiyaAutoSlide();

        if (document.hidden || isPaused || slides.length < 2) return;

        sliderTimer = setInterval(function () {
            showSiyaSlide(currentSlide + 1);
        }, 4000);
    }

    function restartSiyaAutoSlide() {
        startSiyaAutoSlide();
    }

    // HTML arrow buttons call this function
    window.moveSiyaSlide = function (direction) {
        const step = Number(direction);

        if (!Number.isFinite(step) || !slides.length) return;

        showSiyaSlide(currentSlide + step);
        restartSiyaAutoSlide();
    };

    function createSiyaDots() {
        if (!dotsContainer) return;

        dotsContainer.innerHTML = "";

        slides.forEach(function (slide, index) {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "siya-dot";
            dot.setAttribute("aria-label", "Go to slide " + (index + 1));

            dot.addEventListener("click", function () {
                showSiyaSlide(index);
                restartSiyaAutoSlide();
            });

            dotsContainer.appendChild(dot);
        });
    }

    function initSiyaSlider() {
        slider = document.getElementById("siyaSlider") ||
                 document.querySelector(".siya-slider");

        dotsContainer = document.getElementById("siyaDots");

        if (!slider) {
            console.warn("SIYA slider not found.");
            return;
        }

        slides = Array.from(slider.querySelectorAll(".siya-slide"));

        if (!slides.length) {
            console.warn("No SIYA slides found.");
            return;
        }

        createSiyaDots();

        const activeIndex = slides.findIndex(function (slide) {
            return slide.classList.contains("active");
        });

        currentSlide = activeIndex >= 0 ? activeIndex : 0;

        showSiyaSlide(currentSlide);
        startSiyaAutoSlide();

        // Pause on mouse hover
        slider.addEventListener("mouseenter", function () {
            isPaused = true;
            stopSiyaAutoSlide();
        });

        slider.addEventListener("mouseleave", function () {
            isPaused = false;
            startSiyaAutoSlide();
        });

        // Mobile swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        slider.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener("touchend", function (event) {
            touchEndX = event.changedTouches[0].screenX;

            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) > 50) {
                showSiyaSlide(currentSlide + (difference > 0 ? 1 : -1));
                restartSiyaAutoSlide();
            }
        }, { passive: true });

        // Pause when browser tab is hidden
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                stopSiyaAutoSlide();
            } else {
                startSiyaAutoSlide();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSiyaSlider);
    } else {
        initSiyaSlider();
    }
})();
