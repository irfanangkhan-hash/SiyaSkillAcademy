
// ======================================================
// GCC - SKILL & EMPLOYMENT PLATFORM
// Website JavaScript
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------------------
    // 1. MOBILE NAVIGATION MENU
    // --------------------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";

        });

        // Close menu when navigation link is clicked
        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            }

        });

    }


    // --------------------------------------------------
    // 2. WHATSAPP CONTACT NUMBERS
    // --------------------------------------------------

    const WHATSAPP_NUMBER = "919058684036";

    const ALTERNATE_WHATSAPP = "917055274773";


    // --------------------------------------------------
    // 3. COURSE APPLY BUTTONS
    // --------------------------------------------------

    const courseButtons = document.querySelectorAll(".course-apply");

    courseButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

          event.preventDefault();
          
            const courseCard = button.closest(".course-card");

            let courseName = "Course";

            if (courseCard) {

                const title = courseCard.querySelector("h3");

                if (title) {
                    courseName = title.textContent.trim();
                }

            }

            const message =
                "Hello GCC Platform,%0A%0A" +
                "I am interested in joining the following course:%0A" +
                "Course: " + encodeURIComponent(courseName) + "%0A%0A" +
                "Please provide me details regarding registration, fees and classes.";

            const whatsappURL =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                message;

            window.open(whatsappURL, "_blank");

        });

    });


    // --------------------------------------------------
    // 4. TEACHER REGISTRATION FORM
    // --------------------------------------------------

    const teacherForm = document.getElementById("teacherForm");

    if (teacherForm) {

        teacherForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(teacherForm);

            const name = formData.get("name") || "";
            const phone = formData.get("phone") || "";
            const city = formData.get("city") || "";
            const category = formData.get("category") || "";
            const qualification = formData.get("qualification") || "";
            const experience = formData.get("experience") || "";
            const details = formData.get("details") || "";

            // Basic mobile number validation
            const cleanPhone = phone.replace(/\D/g, "");

            if (cleanPhone.length !== 10) {

                alert("Please enter a valid 10-digit mobile number.");

                return;

            }

            const message =
                "🎓 *GCC TEACHER REGISTRATION*%0A%0A" +

                "*Name:* " +
                encodeURIComponent(name) +
                "%0A" +

                "*Mobile:* " +
                encodeURIComponent(phone) +
                "%0A" +

                "*City:* " +
                encodeURIComponent(city) +
                "%0A" +

                "*Teaching Category:* " +
                encodeURIComponent(category) +
                "%0A" +

                "*Qualification:* " +
                encodeURIComponent(qualification) +
                "%0A" +

                "*Experience:* " +
                encodeURIComponent(experience) +
                "%0A" +

                "*Additional Details:* " +
                encodeURIComponent(details || "Not provided") +
                "%0A%0A" +

                "Submitted through GCC Skill & Employment Platform.";

            const whatsappURL =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                message;

            window.open(whatsappURL, "_blank");

            alert(
                "Thank you " +
                name +
                "! Your registration details are ready to send on WhatsApp."
            );

            teacherForm.reset();

        });

    }


    // --------------------------------------------------
    // 5. STUDENT ENQUIRY FORM
    // --------------------------------------------------

    const studentForm = document.getElementById("studentForm");

    if (studentForm) {

        studentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(studentForm);

            const name = formData.get("name") || "";
            const phone = formData.get("phone") || "";
            const course = formData.get("course") || "";
            const city = formData.get("city") || "";

            const cleanPhone = phone.replace(/\D/g, "");

            if (cleanPhone.length !== 10) {

                alert("Please enter a valid 10-digit mobile number.");

                return;

            }

            const message =
                "📚 *GCC STUDENT COURSE ENQUIRY*%0A%0A" +

                "*Student Name:* " +
                encodeURIComponent(name) +
                "%0A" +

                "*Mobile Number:* " +
                encodeURIComponent(phone) +
                "%0A" +

                "*Interested Course:* " +
                encodeURIComponent(course) +
                "%0A" +

                "*City:* " +
                encodeURIComponent(city) +
                "%0A%0A" +

                "I want information about course admission, fees, " +
                "classes and certification.%0A%0A" +

                "Submitted through GCC Skill & Employment Platform.";

            const whatsappURL =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                message;

            window.open(whatsappURL, "_blank");

            alert(
                "Thank you " +
                name +
                "! Your enquiry is ready to send on WhatsApp."
            );

            studentForm.reset();

        });

    }


    // --------------------------------------------------
    // 6. FLOATING WHATSAPP BUTTON
    // --------------------------------------------------

    const whatsappFloat = document.querySelector(".whatsapp-float");

    if (whatsappFloat) {

        whatsappFloat.addEventListener("click", function (event) {

            event.preventDefault();

            const message =
                "Hello GCC Platform! I want to know more about your courses and employment opportunities.";

            const whatsappURL =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");

        });

    }


    // --------------------------------------------------
    // 7. CURRENT YEAR AUTOMATICALLY IN FOOTER
    // --------------------------------------------------

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // --------------------------------------------------
    // 8. SMOOTH SCROLL FOR INTERNAL LINKS
    // --------------------------------------------------

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") {
                return;
            }

            const targetElement = document.querySelector(targetID);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // --------------------------------------------------
    // 9. CONSOLE MESSAGE
    // --------------------------------------------------

    console.log(
        "GCC Skill & Employment Platform loaded successfully!"
    );

});


document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".siya-slide");
    const dotsContainer = document.getElementById("siyaDots");

    if (!slides.length) {
        console.error("SIYA Slides not found!");
        return;
    }

    let currentSlide = 0;
    let autoSlide;

    // Create navigation dots
    if (dotsContainer) {
        dotsContainer.innerHTML = "";

        slides.forEach((slide, index) => {
            const dot = document.createElement("button");

            dot.className = "siya-dot";
            dot.type = "button";
            dot.setAttribute("aria-label", "Slide " + (index + 1));

            dot.addEventListener("click", function () {
                showSlide(index);
                restartAutoSlide();
            });

            dotsContainer.appendChild(dot);
        });
    }

    // Show selected slide
    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll(".siya-dot");

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentSlide);
            });
        }
    }

    // Next and Previous buttons
    window.moveSiyaSlide = function (direction) {
        showSlide(currentSlide + direction);
        restartAutoSlide();
    };

    // Automatic sliding every 4 seconds
    function startAutoSlide() {
        clearInterval(autoSlide);

        autoSlide = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 4000);
    }

    // Restart timer after manual click
    function restartAutoSlide() {
        startAutoSlide();
    }

    // Start slider
    showSlide(0);
    startAutoSlide();

    console.log("SIYA Academy Slider Started Successfully!");

});

