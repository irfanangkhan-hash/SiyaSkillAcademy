
/* =====================================================
   SIYA SKILL ACADEMY — FINAL FIXED JAVASCRIPT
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
       2. WEBSITE LOADER
    ============================================== */

    window.addEventListener("load", function () {
        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.display = "none";
        }
    });

    /* ==============================================
       3. SIYA SKILL ACADEMY - 10 SLIDE HERO SLIDER
    ============================================== */

    const heroSlider = document.querySelector(".hero-slider");

    if (heroSlider) {

        const slides = Array.from(
            heroSlider.querySelectorAll(".slide")
        );

        const nextBtn = heroSlider.querySelector(".hero-next");
        const prevBtn = heroSlider.querySelector(".hero-prev");
        const dotsContainer = document.getElementById("siyaDots");

        let currentSlide = 0;
        let slideTimer = null;

        if (slides.length > 0) {

            // CREATE SLIDE DOTS
            if (dotsContainer) {

                dotsContainer.innerHTML = "";

                slides.forEach(function (_, index) {

                    const dot = document.createElement("button");

                    dot.type = "button";
                    dot.setAttribute(
                        "aria-label",
                        "Go to slide " + (index + 1)
                    );

                    dot.addEventListener("click", function () {
                        showSlide(index);
                        restartSlider();
                    });

                    dotsContainer.appendChild(dot);
                });
            }

            // SHOW SELECTED SLIDE
            function showSlide(index) {

                currentSlide = (index + slides.length) % slides.length;

                slides.forEach(function (slide, i) {
                    slide.classList.toggle(
                        "active",
                        i === currentSlide
                    );
                });

                if (dotsContainer) {

                    const dots = dotsContainer.querySelectorAll("button");

                    dots.forEach(function (dot, i) {
                        dot.classList.toggle(
                            "active",
                            i === currentSlide
                        );
                    });
                }
            }

            // NEXT SLIDE
            function nextSlide() {
                showSlide(currentSlide + 1);
            }

            // PREVIOUS SLIDE
            function previousSlide() {
                showSlide(currentSlide - 1);
            }

            // AUTO SLIDER
            function startSlider() {

                clearInterval(slideTimer);

                slideTimer = setInterval(function () {
                    nextSlide();
                }, 5000);
            }

            // RESTART TIMER AFTER MANUAL CLICK
            function restartSlider() {
                startSlider();
            }

            // NEXT BUTTON EVENT
            if (nextBtn) {
                nextBtn.addEventListener("click", function () {
                    nextSlide();
                    restartSlider();
                });
            }

            // PREVIOUS BUTTON EVENT
            if (prevBtn) {
                prevBtn.addEventListener("click", function () {
                    previousSlide();
                    restartSlider();
                });
            }

            // PAUSE WHEN MOUSE ENTERS SLIDER
            heroSlider.addEventListener("mouseenter", function () {
                clearInterval(slideTimer);
            });

            // RESUME WHEN MOUSE LEAVES SLIDER
            heroSlider.addEventListener("mouseleave", function () {
                startSlider();
            });

            // PAUSE WHEN TAB IS HIDDEN
            document.addEventListener("visibilitychange", function () {

                if (document.hidden) {
                    clearInterval(slideTimer);
                } else {
                    startSlider();
                }
            });

            // INITIALIZE SLIDER
            showSlide(0);
            startSlider();

            console.log(
                "SIYA HERO SLIDER STARTED:",
                slides.length,
                "slides found."
            );

        } else {
            console.error("SIYA SLIDER ERROR: No slides found.");
        }

    } else {
        console.error("SIYA SLIDER ERROR: .hero-slider not found.");
    }

    /* ==============================================
       4. WHATSAPP FORM CONFIGURATION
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
       5. TEACHER REGISTRATION FORM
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
       6. STUDENT ENQUIRY FORM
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
       7. AUTOMATIC COPYRIGHT YEAR
    ============================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* ==============================================
       8. SMOOTH INTERNAL NAVIGATION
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
        "SIYA SKILL ACADEMY: All JavaScript features initialized."
    );

});
