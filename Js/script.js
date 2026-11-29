
/* ==========================================
   SIYA SKILL ACADEMY — AUTO HERO SLIDER
========================================== */

(function () {
    let currentSlide = 0;
    let sliderTimer = null;
    let slides = [];
    let dotsContainer = null;
    let slider = null;

    function showSiyaSlide(index) {
        if (!slides.length) return;

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
            slide.setAttribute(
                "aria-hidden",
                i === currentSlide ? "false" : "true"
            );
        });

        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll("button");

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentSlide);
                dot.setAttribute(
                    "aria-current",
                    i === currentSlide ? "true" : "false"
                );
            });
        }
    }

    // Manual next / previous controls
    window.moveSiyaSlide = function (direction) {
        showSiyaSlide(currentSlide + direction);
        restartSiyaAutoSlide();
    };

    // Create navigation dots
    function createSiyaDots() {
        if (!dotsContainer) return;

        dotsContainer.innerHTML = "";

        slides.forEach((slide, index) => {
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

    function startSiyaAutoSlide() {
        stopSiyaAutoSlide();

        sliderTimer = setInterval(function () {
            if (!document.hidden) {
                showSiyaSlide(currentSlide + 1);
            }
        }, 4000);
    }

    function stopSiyaAutoSlide() {
        if (sliderTimer) {
            clearInterval(sliderTimer);
            sliderTimer = null;
        }
    }

    function restartSiyaAutoSlide() {
        startSiyaAutoSlide();
    }

    function initSiyaSlider() {
        slider = document.querySelector(".siya-slider");

        if (!slider) {
            console.warn("SIYA slider container not found.");
            return;
        }

        slides = Array.from(slider.querySelectorAll(".siya-slide"));
        dotsContainer = document.getElementById("siyaDots");

        if (!slides.length) {
            console.warn("No .siya-slide elements found.");
            return;
        }

        createSiyaDots();

        const existingActive = slides.findIndex(slide =>
            slide.classList.contains("active")
        );

        currentSlide = existingActive >= 0 ? existingActive : 0;

        showSiyaSlide(currentSlide);
        startSiyaAutoSlide();

        // Pause while mouse is over slider
        slider.addEventListener("mouseenter", stopSiyaAutoSlide);
        slider.addEventListener("mouseleave", startSiyaAutoSlide);

        // Swipe support for mobile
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
                restartSiyaAutoSlide();
            }
        }, { passive: true });

        // Stop when tab is hidden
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
