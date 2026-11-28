
/* =====================================================
   SIYA SKILL ACADEMY - FINAL WEBSITE JAVASCRIPT
   By Gejwaal Group
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    // =================================================
    // 1. WHATSAPP NUMBER
    // =================================================

    const WHATSAPP_NUMBER = "919058684036";

    function openWhatsApp(message) {
        const url =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);

        window.open(url, "_blank", "noopener,noreferrer");
    }

    // =================================================
    // 2. MOBILE NAVIGATION
    // =================================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";

        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = "&#9776;";

            });

        });

    }

    // =================================================
    // 3. COURSE APPLY BUTTONS
    // =================================================

    document.querySelectorAll(".course-apply").forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const courseCard = button.closest(".course-card");
            const title = courseCard
                ? courseCard.querySelector("h3")
                : null;

            const courseName = title
                ? title.textContent.trim()
                : "Course";

            openWhatsApp(
                "Hello SIYA Skill Academy!\n\n" +
                "I am interested in joining: " + courseName + "\n\n" +
                "Please share course fees, registration and class details."
            );

        });

    });

    // =================================================
    // 4. TEACHER REGISTRATION FORM
    // =================================================

    const teacherForm = document.getElementById("teacherForm");

    if (teacherForm) {

        teacherForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(teacherForm);

            const phone = String(formData.get("phone") || "").trim();

            if (!/^[6-9]\d{9}$/.test(phone)) {
                alert("Please enter a valid 10-digit mobile number.");
                return;
            }

            const message =
                "🎓 SIYA SKILL ACADEMY - TEACHER REGISTRATION\n\n" +
                "Name: " + formData.get("name") + "\n" +
                "Mobile: " + phone + "\n" +
                "City: " + formData.get("city") + "\n" +
                "Category: " + formData.get("category") + "\n" +
                "Qualification: " + formData.get("qualification") + "\n" +
                "Experience: " + formData.get("experience") + "\n" +
                "Details: " + (formData.get("details") || "Not provided");

            openWhatsApp(message);

        });

    }

    // =================================================
    // 5. STUDENT ENQUIRY FORM
    // =================================================

    const studentForm = document.getElementById("studentForm");

    if (studentForm) {

        studentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(studentForm);

            const phone = String(formData.get("phone") || "").trim();

            if (!/^[6-9]\d{9}$/.test(phone)) {
                alert("Please enter a valid 10-digit mobile number.");
                return;
            }

            const message =
                "📚 SIYA SKILL ACADEMY - STUDENT ENQUIRY\n\n" +
                "Name: " + formData.get("name") + "\n" +
                "Mobile: " + phone + "\n" +
                "Course: " + formData.get("course") + "\n" +
                "City: " + formData.get("city") + "\n\n" +
                "Please share admission, fees and class details.";

            openWhatsApp(message);

        });

    }

    // =================================================
    // 6. FLOATING WHATSAPP BUTTON
    // =================================================

    const whatsappFloat = document.querySelector(".whatsapp-float");

    if (whatsappFloat) {

        whatsappFloat.addEventListener("click", function (event) {

            event.preventDefault();

            openWhatsApp(
                "Hello SIYA Skill Academy! I want to know more about your courses."
            );

        });

    }

    // =================================================
    // 7. AUTOMATIC FOOTER YEAR
    // =================================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =================================================
    // 8. SIYA ACADEMY 10-SLIDE AUTOMATIC SLIDER
    // =================================================

    const slider = document.querySelector(".siya-slider");
    const slides = document.querySelectorAll(
        ".siya-slider .siya-slide"
    );
    const dotsContainer = document.getElementById("siyaDots");

    if (slider && slides.length > 0 && dotsContainer) {

        let currentSlide = 0;
        let autoSlideTimer = null;

        // Create dots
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

        const dots = dotsContainer.querySelectorAll(".siya-dot");

        // Display selected slide
        function showSlide(index) {

            currentSlide = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {

                slide.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });

            dots.forEach(function (dot, i) {

                dot.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });

        }

        // Previous and next buttons
        window.moveSiyaSlide = function (direction) {

            showSlide(currentSlide + direction);
            restartAutoSlide();

        };

        // Automatic slide every 4 seconds
        function startAutoSlide() {

            clearInterval(autoSlideTimer);

            autoSlideTimer = setInterval(function () {

                showSlide(currentSlide + 1);

            }, 4000);

        }

        // Restart timer after manual navigation
        function restartAutoSlide() {

            startAutoSlide();

        }

        // Pause while mouse is over slider
        slider.addEventListener("mouseenter", function () {
            clearInterval(autoSlideTimer);
        });

        slider.addEventListener("mouseleave", function () {
            startAutoSlide();
        });

        // Start slider from first slide
        showSlide(0);
        startAutoSlide();

        console.log("SIYA Academy 10-slide slider initialized successfully.");

    } else {

        console.error(
            "SIYA Slider Error: Check .siya-slider, .siya-slide and #siyaDots in HTML."
        );

    }

    // =================================================
    // 9. SMOOTH SCROLL
    // =================================================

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

            }

        });

    });

    // =================================================
    // WEBSITE INITIALIZED
    // =================================================

    console.log("SIYA Skill Academy website loaded successfully.");

});
