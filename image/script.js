
/* =========================================
   1. TYPING ANIMATION
========================================= */

const typingText = document.querySelector(".typing-text");

const words = [
    "Frontend Developer",
    "Web Designer",
    "HTML & CSS Developer",
    "JavaScript Learner",
    "Creative Web Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {

        speed = 1500;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;

    }

    setTimeout(typeAnimation, speed);
}

typeAnimation();


/* =========================================
   2. MOBILE NAVBAR
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

    });

    document.querySelectorAll(".navbar a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}


/* =========================================
   3. DARK / LIGHT THEME
========================================= */

const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn?.querySelector("i");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    if (themeIcon) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    }

}

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        localStorage.setItem(
            "portfolioTheme",
            isLight ? "light" : "dark"
        );

        if (themeIcon) {

            themeIcon.classList.toggle("fa-moon", !isLight);
            themeIcon.classList.toggle("fa-sun", isLight);

        }

    });

}


/* =========================================
   4. AI ROBOT ASSISTANT
========================================= */

const robotBtn = document.getElementById("robotBtn");
const robotBox = document.getElementById("robotBox");
const closeRobot = document.getElementById("closeRobot");

const speakBtn = document.getElementById("speakBtn");
const stopSpeakBtn = document.getElementById("stopSpeakBtn");

let isSpeaking = false;

if (robotBtn && robotBox) {

    robotBtn.addEventListener("click", () => {

        robotBox.classList.toggle("active");

    });

}

if (closeRobot && robotBox) {

    closeRobot.addEventListener("click", () => {

        robotBox.classList.remove("active");

    });

}


// Robot introduction message

const robotMessage = `
Hello everyone!

Welcome to the portfolio of Ghulam Hyder.

Ghulam Hyder is an aspiring Frontend Web Developer.

He is learning web development at Aptech Learning.

He works with HTML, CSS, JavaScript, Bootstrap and jQuery.

He enjoys creating modern, responsive and user-friendly websites.

He has created projects including Smart Mobile Store,
Hyder Fashion Mall, Pizza Restaurant Website and Hospital Website.

You can connect with him through LinkedIn, Upwork,
Freelancer, GitHub or WhatsApp.

Thank you for visiting his portfolio!
`;


// Start Robot Voice

if (speakBtn) {

    speakBtn.addEventListener("click", () => {

        if (!("speechSynthesis" in window)) {

            alert("Sorry! Your browser does not support voice.");
            return;

        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(robotMessage);

        speech.lang = "en-US";
        speech.rate = 0.9;
        speech.pitch = 1;
        speech.volume = 1;

        speech.onstart = () => {
            isSpeaking = true;
            speakBtn.innerHTML =
                '<i class="fas fa-volume-high"></i> Speaking...';
        };

        speech.onend = () => {
            isSpeaking = false;
            speakBtn.innerHTML =
                '<i class="fas fa-volume-high"></i> Speak About Hyder';
        };

        speech.onerror = () => {
            isSpeaking = false;
            speakBtn.innerHTML =
                '<i class="fas fa-volume-high"></i> Speak About Hyder';
        };

        window.speechSynthesis.speak(speech);

    });

}


// Stop Robot Voice

if (stopSpeakBtn) {

    stopSpeakBtn.addEventListener("click", () => {

        window.speechSynthesis.cancel();

        isSpeaking = false;

        if (speakBtn) {

            speakBtn.innerHTML =
                '<i class="fas fa-volume-high"></i> Speak About Hyder';

        }

    });

}


// Stop speech if user closes the robot

if (closeRobot) {

    closeRobot.addEventListener("click", () => {

        window.speechSynthesis.cancel();
        isSpeaking = false;

    });

}


/* =========================================
   5. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .skill-card, .service-card, .project-card, .freelance-card, .contact-container"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        element.classList.add("reveal-hidden");
        revealObserver.observe(element);

    });

}


/* =========================================
   6. BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (backToTop) {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   7. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   8. CONTACT FORM TO WHATSAPP
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            alert("Please fill in all fields.");

            return;

        }

        const whatsappNumber = "923282436203";

        const whatsappMessage = `
Hello Ghulam Hyder!

My Name: ${name}

My Email: ${email}

Subject: ${subject}

Message: ${message}
        `;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

        contactForm.reset();

    });

}


/* =========================================
   9. PROJECT IMAGE HOVER EFFECT
========================================= */

const projectImages = document.querySelectorAll(".project-image img");

projectImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transition = "0.5s";

    });

});


/* =========================================
   10. FOOTER YEAR AUTOMATION
========================================= */

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Ghulam Hyder. All Rights Reserved.`;

}


/* =========================================
   11. PAGE LOAD ANIMATION
========================================= */

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

    console.log("Ghulam Hyder Portfolio Loaded Successfully!");

});


/* =========================================
   END OF PORTFOLIO JAVASCRIPT
========================================= */
