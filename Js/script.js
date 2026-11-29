
/* =====================================================
   SIYA SKILL ACADEMY — COMPLETE WEBSITE JAVASCRIPT
   By Gejwaal Group
   Mobile Menu + Slider + Forms + WhatsApp + Year
===================================================== */

"use strict";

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

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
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
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 700) closeMenu();
        });
    }


    /* ==============================================
       2. SIYA PREMIUM AUTO SLIDER
    ============================================== */

    const slider = document.getElementById("siyaSlider");
    const dotsContainer = document.getElementById("siyaDots");

    if (slider) {

        const slides = Array.from(
            slider.querySelectorAll(".siya-slide")
        );

        let currentSlide = Math.max(
            0,
            slides.findIndex(slide => slide.classList.contains("active"))
        );

        let sliderTimer = null;
        let isPaused = false;
        let touchStartX = 0;

        function showSlide(index) {

            if (!slides.length) return;

            currentSlide = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {
                const active = i === currentSlide;

                slide.classList.toggle("active", active);
                slide.setAttribute("aria-hidden", String(!active));
            });

            if (dotsContainer) {
                dotsContainer.querySelectorAll("button").forEach(
                    function (dot, i) {
                        const active = i === currentSlide;

                        dot.classList.toggle("active", active);

                        if (active) {
                            dot.setAttribute("aria-current", "true");
                        } else {
                            dot.removeAttribute("aria-current");
                        }
                    }
                );
            }
        }

        function stopAutoSlide() {
            if (sliderTimer !== null) {
                clearInterval(sliderTimer);
                sliderTimer = null;
            }
        }

        function startAutoSlide() {
            stopAutoSlide();

            if (document.hidden || isPaused || slides.length < 2) {
                return;
            }

            sliderTimer = setInterval(function () {
                showSlide(currentSlide + 1);
            }, 4000);
        }

        function restartAutoSlide() {
            startAutoSlide();
        }

        // Previous and next arrows
        window.moveSiyaSlide = function (direction) {
            const step = Number(direction);

            if (!Number.isFinite(step)) return;

            showSlide(currentSlide + step);
            restartAutoSlide();
        };

        // Generate navigation dots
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
                    restartAutoSlide();
                });

                dotsContainer.appendChild(dot);
            });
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

        // Mobile swipe
        slider.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener("touchend", function (event) {

            const touchEndX = event.changedTouches[0].screenX;
            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) > 50) {
                showSlide(
                    currentSlide + (difference > 0 ? 1 : -1)
                );

                restartAutoSlide();
            }

        }, { passive: true });

        // Pause when tab is hidden
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                stopAutoSlide();
            } else {
                startAutoSlide();
            }
        });

        showSlide(currentSlide);
        startAutoSlide();
    }


    /* ==============================================
       3. TEACHER REGISTRATION FORM
    ============================================== */

    const teacherForm = document.getElementById("teacherForm");

    if (teacherForm) {

        teacherForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!teacherForm.reportValidity()) return;

            const data = new FormData(teacherForm);

            const message =
                "SIYA SKILL ACADEMY - TEACHER APPLICATION\n\n" +
                "Name: " + data.get("name") + "\n" +
                "Mobile: " + data.get("phone") + "\n" +
                "City: " + data.get("city") + "\n" +
                "Category: " + data.get("category") + "\n" +
                "Qualification: " + data.get("qualification") + "\n" +
                "Experience: " + data.get("experience") + "\n" +
                "Details: " + (data.get("details") || "Not provided");

            const url =
                "https://wa.me/919058684036?text=" +
                encodeURIComponent(message);

            window.open(url, "_blank");

        });
    }


    /* ==============================================
       4. STUDENT ENQUIRY FORM
    ============================================== */

    const studentForm = document.getElementById("studentForm");

    if (studentForm) {

        studentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!studentForm.reportValidity()) return;

            const data = new FormData(studentForm);

            const message =
                "SIYA SKILL ACADEMY - STUDENT ENQUIRY\n\n" +
                "Name: " + data.get("name") + "\n" +
                "Mobile: " + data.get("phone") + "\n" +
                "Course: " + data.get("course") + "\n" +
                "City: " + data.get("city");

            const url =
                "https://wa.me/919058684036?text=" +
                encodeURIComponent(message);

            window.open(url, "_blank");

        });
    }


    /* ==============================================
       5. AUTOMATIC COPYRIGHT YEAR
    ============================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* ==============================================
       6. SMOOTH SCROLL FOR INTERNAL LINKS
    ============================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);
            }
        });
    });


    console.log("SIYA Skill Academy website JavaScript loaded successfully.");

});
