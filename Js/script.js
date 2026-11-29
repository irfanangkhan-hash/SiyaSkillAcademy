/* =====================================================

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
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) closeMenu();
        });
    }
/* ==============================================
   2. SIYA SKILL ACADEMY - 10 SLIDE HERO SLIDER
============================================== */

const heroSlider = document.querySelector(".hero-slider");
const heroSlides = document.querySelectorAll(".hero-slider .slide");
const heroDots = document.getElementById("siyaDots");

let currentSlide = 0;
let slideTimer = null;
let sliderPaused = false;

if (heroSlider && heroSlides.length > 0) {

    // CREATE NAVIGATION DOTS
    if (heroDots) {

        heroDots.innerHTML = "";

        heroSlides.forEach(function (_, index) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.setAttribute(
                "aria-label",
                "Go to slide " + (index + 1)
            );

            dot.addEventListener("click", function () {
                showSiyaSlide(index);
                restartSiyaSlider();
            });

            heroDots.appendChild(dot);
        });
    }

    // SHOW SELECTED SLIDE
    function showSiyaSlide(index) {

        currentSlide =
            (index + heroSlides.length) % heroSlides.length;

        heroSlides.forEach(function (slide, i) {
            slide.classList.toggle("active", i === currentSlide);
        });

        if (heroDots) {

            const dots = heroDots.querySelectorAll("button");

            dots.forEach(function (dot, i) {
                dot.classList.toggle("active", i === currentSlide);
            });
        }
    }

    // MANUAL PREVIOUS / NEXT
    window.moveSiyaSlide = function (direction) {

        showSiyaSlide(currentSlide + direction);
        restartSiyaSlider();
    };

    // STOP AUTO SLIDER
    function stopSiyaSlider() {

        if (slideTimer !== null) {
            clearInterval(slideTimer);
            slideTimer = null;
        }
    }

    // START AUTO SLIDER
    function startSiyaSlider() {

        stopSiyaSlider();

        if (sliderPaused || document.hidden) return;

        slideTimer = setInterval(function () {
            showSiyaSlide(currentSlide + 1);
        }, 4000);
    }

    // RESTART TIMER
    function restartSiyaSlider() {
        startSiyaSlider();
    }

    // PAUSE ON MOUSE HOVER
    heroSlider.addEventListener("mouseenter", function () {
        sliderPaused = true;
        stopSiyaSlider();
    });

    heroSlider.addEventListener("mouseleave", function () {
        sliderPaused = false;
        startSiyaSlider();
    });

    // MOBILE SWIPE SUPPORT
    let touchStartX = 0;
    let touchEndX = 0;

    heroSlider.addEventListener("touchstart", function (event) {

        if (!event.changedTouches.length) return;

        touchStartX = event.changedTouches[0].clientX;

    }, { passive: true });

    heroSlider.addEventListener("touchend", function (event) {

        if (!event.changedTouches.length) return;

        touchEndX = event.changedTouches[0].clientX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {
            window.moveSiyaSlide(difference > 0 ? 1 : -1);
        }

    }, { passive: true });

    // PAUSE WHEN TAB IS HIDDEN
    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            stopSiyaSlider();
        } else {
            startSiyaSlider();
        }
    });

    // INITIALIZE SLIDER
    showSiyaSlide(0);
    startSiyaSlider();

    console.log(
        "SIYA Hero Slider initialized successfully:",
        heroSlides.length,
        "slides"
    );

} else {

    console.error(
        "SIYA Hero Slider Error: Check .hero-slider and .slide HTML classes."
    );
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

        const newWindow = window.open(whatsappURL, "_blank");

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

            if (!teacherForm.reportValidity()) return;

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

            if (!studentForm.reportValidity()) return;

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

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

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
