// =============================================
// Welcome Message
// =============================================

console.log("Portfolio website loaded successfully!");


// =============================================
// Smooth Scroll Navigation
// =============================================

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));
        section.scrollIntoView({ behavior: "smooth" });
    });
});


// =============================================
// Skill Card Scroll Animation
// =============================================

const cards = document.querySelectorAll(".skill-category");

// Initial state (hidden, shifted down)
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";
});

// Reveal cards as they enter the viewport, and animate their skill bars
window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const cardPosition = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (cardPosition < screenPosition && card.style.opacity !== "1") {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

            // Trigger each bar's fill animation (width is already set inline via style)
            card.querySelectorAll(".skill-fill").forEach(fill => {
                const targetWidth = fill.style.width;
                fill.style.width = "0%";
                requestAnimationFrame(() => {
                    fill.style.width = targetWidth;
                });
            });
        }
    });
});


// =============================================
// Dynamic Copyright Year
// =============================================

const copyright = document.getElementById("copyright");
const year = new Date().getFullYear();

copyright.innerHTML = `© ${year} Edosa Tesfaye. All Rights Reserved.`;


// =============================================
// Dark Mode Toggle
// =============================================

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.innerHTML = "☀️ Light";
            localStorage.setItem("theme", "dark");
        } else {
            themeButton.innerHTML = "🌙 Dark";
            localStorage.setItem("theme", "light");
        }
    });

    // Load saved theme preference
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.innerHTML = "☀️ Light";
    }
}


// =============================================
// Typing Effect
// =============================================

const words = [
    "Software Engineering Student",
    "Frontend Developer",
    "Java Programmer",
    "Web Designer"
];

let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function typeEffect() {
    if (charIndex < words[wordIndex].length) {
        typing.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typing.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(typeEffect, 500);
    }
}

typeEffect();


// =============================================
// EmailJS Contact Form
// =============================================

emailjs.init({
    publicKey: "HNUYyNZlfciIjCr8l"
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("service_skkb5zl", "template_3ww6xw9", this)
        .then(function () {
            alert("Message sent successfully!");
            contactForm.reset();
        })
        .catch(function (error) {
            alert("Failed to send message.");
            console.error(error);
        });
});


// =============================================
// Back To Top Button
// =============================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});