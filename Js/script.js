
// ======================================================
// SIYA SKILL ACADEMY - FINAL WEBSITE JAVASCRIPT
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------------------
    // 1. SIYA 10 SLIDE SLIDER
    // --------------------------------------------------

    const slider = document.querySelector(".siya-slider");
    const slides = document.querySelectorAll(".siya-slider .siya-slide");
    const dotsContainer = document.getElementById("siyaDots");

    let currentSlide = 0;
    let sliderInterval = null;

    if (slider && slides.length > 0 && dotsContainer) {

        // Create slider dots
        dotsContainer.innerHTML = "";

        slides.forEach(function (slide, index) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "siya-dot";
            dot.setAttribute("aria-label", "Go to slide " + (index + 1));

            dot.addEventListener("click", function () {
                showSiyaSlide(index);
                restartSiyaAutoplay();
            });

            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll(".siya-dot");

        // Show selected slide
        function showSiyaSlide(index) {

            currentSlide = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {

                const isActive = i === currentSlide;

                slide.classList.toggle("active", isActive);
                slide.style.display = isActive ? "grid" : "none";

            });

            dots.forEach(function (dot, i) {

                dot.classList.toggle("active", i === currentSlide);

            });
        }

        // Make arrow function globally available
        window.moveSiyaSlide = function (direction) {

            showSiyaSlide(currentSlide + direction);
            restartSiyaAutoplay();

        };

        // Automatic slider
        function startSiyaAutoplay() {

            clearInterval(sliderInterval);

            sliderInterval = setInterval(function () {

                showSiyaSlide(currentSlide + 1);

            }, 4000);
        }

        function stopSiyaAutoplay() {
            clearInterval(sliderInterval);
        }

        function restartSiyaAutoplay() {
            startSiyaAutoplay();
        }

        // Pause when mouse enters slider
        slider.addEventListener("mouseenter", stopSiyaAutoplay);
        slider.addEventListener("mouseleave", startSiyaAutoplay);

        // Pause while touching slider on mobile
        slider.addEventListener("touchstart", stopSiyaAutoplay, { passive: true });
        slider.addEventListener("touchend", startSiyaAutoplay, { passive: true });

        // Start first slide and autoplay
        showSiyaSlide(0);
        startSiyaAutoplay();

        console.log("SIYA Slider successfully initialized:", slides.length, "slides");

    } else {

        console.error("SIYA Slider Error: Slider, slides, or dots container not found.");

    }


    // --------------------------------------------------
    // 2. MOBILE NAVIGATION
    // --------------------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
            });

        });
    }


    // --------------------------------------------------
    // 3. CURRENT YEAR
    // --------------------------------------------------

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // --------------------------------------------------
    // 4. TEACHER REGISTRATION FORM
    // --------------------------------------------------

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
                "Additional Details: " + data.get("details");

            window.open(
                "https://wa.me/919058684036?text=" + encodeURIComponent(message),
                "_blank"
            );

        });
    }


    // --------------------------------------------------
    // 5. STUDENT ENQUIRY FORM
    // --------------------------------------------------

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

            window.open(
                "https://wa.me/919058684036?text=" + encodeURIComponent(message),
                "_blank"
            );

        });
    }

});
