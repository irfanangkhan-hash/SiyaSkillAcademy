/* =====================================================
   SIYA SKILL ACADEMY — FINAL WEBSITE JAVASCRIPT
   By Gejwaal Group
   Mobile Menu + 10 Slide Slider + WhatsApp Forms
===================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* ==============================================
       1. MOBILE NAVIGATION
    ============================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        function closeMenu() {
            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";
        }

        function openMenu() {
            navMenu.classList.add("active");
            menuToggle.classList.add("active");
            menuToggle.setAttribute("aria-expanded", "true");
            menuToggle.setAttribute("aria-label", "Close navigation");
            menuToggle.textContent = "✕";
        }

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            if (navMenu.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            if (
                navMenu.classList.contains("active") &&
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    /* ==============================================
       2. SIYA 10 SLIDE PREMIUM SLIDER
    ============================================== */

    const slider = document.getElementById("siyaSlider");
    const dotsContainer = document.getElementById("siyaDots");

    if (slider) {

        const slides = Array.from(
            slider.querySelectorAll(".siya-slide")
        );

        const previousButton = slider.querySelector(".siya-arrow.prev");
        const nextButton = slider.querySelector(".siya-arrow.next");

        let currentSlide = slides.findIndex(function (slide) {
            return slide.classList.contains("active");
        });

        if (currentSlide < 0) {
            currentSlide = 0;
        }

        let sliderTimer = null;
        let isPaused = false;
        let touchStartX = 0;
        let touchEndX = 0;

        const autoDelay = 4000;

        const reducedMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;


        /* SHOW SELECTED SLIDE */

        function showSlide(index) {

            if (!slides.length) return;

            currentSlide = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {

                const isActive = i === currentSlide;

                slide.classList.toggle("active", isActive);
                slide.setAttribute("aria-hidden", String(!isActive));
            });

            /* UPDATE DOTS */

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


        /* STOP AUTOMATIC SLIDER */

        function stopAutoSlide() {

            if (sliderTimer !== null) {
                clearInterval(sliderTimer);
                sliderTimer = null;
            }
        }


        /* START AUTOMATIC SLIDER */

        function startAutoSlide() {

            stopAutoSlide();

            if (
                document.hidden ||
                isPaused ||
                reducedMotion ||
                slides.length < 2
            ) {
                return;
            }

            sliderTimer = setInterval(function () {
                showSlide(currentSlide + 1);
            }, autoDelay);
        }


        /* MANUAL SLIDE CHANGE */

        function moveSiyaSlide(direction) {

            const step = Number(direction);

            if (!Number.isFinite(step) || !slides.length) {
                return;
            }

            showSlide(currentSlide + step);
            startAutoSlide();
        }

        /* Keep compatibility with inline HTML onclick if ever used */

        window.moveSiyaSlide = moveSiyaSlide;


        /* PREVIOUS BUTTON */

        if (previousButton) {
            previousButton.addEventListener("click", function () {
                moveSiyaSlide(-1);
            });
        }


        /* NEXT BUTTON */

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                moveSiyaSlide(1);
            });
        }


        /* CREATE SLIDER DOTS */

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
                    showSlide(index);
                    startAutoSlide();
                });

                dotsContainer.appendChild(dot);
            });
        }


        /* PAUSE WHEN MOUSE IS OVER SLIDER */

        slider.addEventListener("mouseenter", function () {
            isPaused = true;
            stopAutoSlide();
        });

        slider.addEventListener("mouseleave", function () {
            isPaused = false;
            startAutoSlide();
        });


        /* PAUSE WHEN SLIDER HAS KEYBOARD FOCUS */

        slider.addEventListener("focusin", function () {
            isPaused = true;
            stopAutoSlide();
        });

        slider.addEventListener("focusout", function () {
            setTimeout(function () {
                if (!slider.contains(document.activeElement)) {
                    isPaused = false;
                    startAutoSlide();
                }
            }, 0);
        });


        /* MOBILE SWIPE SUPPORT */

        slider.addEventListener("touchstart", function (event) {

            if (!event.changedTouches.length) return;

            touchStartX = event.changedTouches[0].clientX;

        }, { passive: true });


        slider.addEventListener("touchend", function (event) {

            if (!event.changedTouches.length) return;

            touchEndX = event.changedTouches[0].clientX;

            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) > 50) {

                moveSiyaSlide(
                    difference > 0 ? 1 : -1
                );
            }

        }, { passive: true });


        /* PAUSE WHEN BROWSER TAB IS HIDDEN */

        document.addEventListener("visibilitychange", function () {

            if (document.hidden) {
                stopAutoSlide();
            } else {
                startAutoSlide();
            }
        });


        /* INITIALIZE SLIDER */

        showSlide(currentSlide);
        startAutoSlide();
    }


    /* ==============================================
       3. WHATSAPP FORM CONFIGURATION
    ============================================== */

    const whatsappNumber = "919058684036";

    function openWhatsApp(message) {

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        const newWindow = window.open(
            whatsappURL,
            "_blank"
        );

        /* Fallback if browser blocks the new window */

        if (!newWindow) {
            window.location.href = whatsappURL;
        }
    }


    /* ==============================================
       4. TEACHER REGISTRATION FORM
    ============================================== */

    const teacherForm = document.getElementById("teacherForm");

    if (teacherForm) {

        teacherForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!teacherForm.reportValidity()) {
                return;
            }

            const data = new FormData(teacherForm);

            const message = [
                "SIYA SKILL ACADEMY - TEACHER APPLICATION",
                "",
                "Name: " + (data.get("name") || ""),
                "Mobile: " + (data.get("phone") || ""),
                "City: " + (data.get("city") || ""),
                "Category: " + (data.get("category") || ""),
                "Qualification: " + (data.get("qualification") || "Not provided"),
                "Experience: " + (data.get("experience") || "Not provided"),
                "Details: " + (data.get("details") || "Not provided")
            ].join("\n");

            openWhatsApp(message);
        });
    }


    /* ==============================================
       5. STUDENT ENQUIRY FORM
    ============================================== */

    const studentForm = document.getElementById("studentForm");

    if (studentForm) {

        studentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!studentForm.reportValidity()) {
                return;
            }

            const data = new FormData(studentForm);

            const message = [
                "SIYA SKILL ACADEMY - STUDENT ENQUIRY",
                "",
                "Name: " + (data.get("name") || ""),
                "Mobile: " + (data.get("phone") || ""),
                "Course: " + (data.get("course") || ""),
                "City: " + (data.get("city") || "")
            ].join("\n");

            openWhatsApp(message);
        });
    }


    /* ==============================================
       6. AUTOMATIC COPYRIGHT YEAR
    ============================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* ==============================================
       7. SMOOTH INTERNAL NAVIGATION
    ============================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

                if (history.replaceState) {
                    history.replaceState(null, "", targetId);
                }
            }
        });
    });


    console.log(
        "SIYA Skill Academy: Website JavaScript loaded successfully."
    );

});
