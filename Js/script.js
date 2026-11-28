
// ======================================================
// SIYA SKILL ACADEMY - WEBSITE JAVASCRIPT
// ======================================================

(function () {

    function initializeWebsite() {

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

            navMenu.querySelectorAll("a").forEach(function (link) {

                link.addEventListener("click", function () {

                    navMenu.classList.remove("active");
                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.innerHTML = "&#9776;";

                });

            });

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


        // --------------------------------------------------
        // 3. COURSE APPLY BUTTONS
        // --------------------------------------------------

        document.querySelectorAll(".course-apply").forEach(function (button) {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                const courseCard = button.closest(".course-card");
                let courseName = "Course";

                if (courseCard) {
                    const title = courseCard.querySelector("h3");
                    if (title) courseName = title.textContent.trim();
                }

                const message =
                    "Hello SIYA Skill Academy,%0A%0A" +
                    "I am interested in joining the following course:%0A" +
                    "Course: " + encodeURIComponent(courseName) + "%0A%0A" +
                    "Please provide registration, fees and class details.";

                window.open(
                    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message,
                    "_blank"
                );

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

                if (phone.replace(/\D/g, "").length !== 10) {
                    alert("Please enter a valid 10-digit mobile number.");
                    return;
                }

                const message =
                    "🎓 *SIYA SKILL ACADEMY - TEACHER REGISTRATION*%0A%0A" +
                    "*Name:* " + encodeURIComponent(name) + "%0A" +
                    "*Mobile:* " + encodeURIComponent(phone) + "%0A" +
                    "*City:* " + encodeURIComponent(city) + "%0A" +
                    "*Category:* " + encodeURIComponent(category) + "%0A" +
                    "*Qualification:* " + encodeURIComponent(qualification) + "%0A" +
                    "*Experience:* " + encodeURIComponent(experience) + "%0A" +
                    "*Details:* " + encodeURIComponent(details || "Not provided");

                window.open(
                    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message,
                    "_blank"
                );

                alert("Thank you " + name + "! Your details are ready to send on WhatsApp.");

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

                if (phone.replace(/\D/g, "").length !== 10) {
                    alert("Please enter a valid 10-digit mobile number.");
                    return;
                }

                const message =
                    "📚 *SIYA STUDENT COURSE ENQUIRY*%0A%0A" +
                    "*Name:* " + encodeURIComponent(name) + "%0A" +
                    "*Mobile:* " + encodeURIComponent(phone) + "%0A" +
                    "*Course:* " + encodeURIComponent(course) + "%0A" +
                    "*City:* " + encodeURIComponent(city) + "%0A%0A" +
                    "Please provide course admission, fees and class details.";

                window.open(
                    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message,
                    "_blank"
                );

                alert("Thank you " + name + "! Your enquiry is ready to send on WhatsApp.");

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
                    "Hello SIYA Skill Academy! I want to know more about your courses.";

                window.open(
                    "https://wa.me/" + WHATSAPP_NUMBER +
                    "?text=" + encodeURIComponent(message),
                    "_blank"
                );

            });

        }


        // --------------------------------------------------
        // 7. AUTOMATIC FOOTER YEAR
        // --------------------------------------------------

        const yearElement = document.getElementById("currentYear");

        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }


        // --------------------------------------------------
        // 8. SIYA SKILL ACADEMY - 10 SLIDE AUTO SLIDER
        // --------------------------------------------------

        function initializeSiyaSlider() {

            const slides = document.querySelectorAll(".siya-slide");
            const dotsContainer = document.getElementById("siyaDots");

            if (!slides.length) {
                console.error("SIYA Slider: No .siya-slide elements found.");
                return;
            }

            let currentSlide = 0;
            let autoSlideTimer = null;

            function showSlide(index) {

                currentSlide = (index + slides.length) % slides.length;

                slides.forEach(function (slide, i) {
                    slide.classList.toggle("active", i === currentSlide);
                });

                if (dotsContainer) {

                    dotsContainer.querySelectorAll(".siya-dot").forEach(
                        function (dot, i) {
                            dot.classList.toggle("active", i === currentSlide);
                        }
                    );

                }

            }

            function startAutoSlide() {

                clearInterval(autoSlideTimer);

                autoSlideTimer = setInterval(function () {
                    showSlide(currentSlide + 1);
                }, 4000);

            }

            window.moveSiyaSlide = function (direction) {

                showSlide(currentSlide + direction);
                startAutoSlide();

            };

            if (dotsContainer) {

                dotsContainer.innerHTML = "";

                slides.forEach(function (slide, index) {

                    const dot = document.createElement("button");

                    dot.type = "button";
                    dot.className = "siya-dot";
                    dot.setAttribute("aria-label", "Go to slide " + (index + 1));

                    dot.addEventListener("click", function () {
                        showSlide(index);
                        startAutoSlide();
                    });

                    dotsContainer.appendChild(dot);

                });

            }

            showSlide(0);
            startAutoSlide();

            console.log("SIYA Academy automatic slider is running.");

        }

        initializeSiyaSlider();

        console.log("SIYA Skill Academy website loaded successfully!");

    }


    // Run after HTML is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeWebsite);
    } else {
        initializeWebsite();
    }

})();
