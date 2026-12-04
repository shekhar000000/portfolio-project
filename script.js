
// ======================================
// 1. MOBILE NAVIGATION MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a navigation link

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ======================================
// 2. ACTIVE NAVIGATION LINK
// ======================================

const pageSections = document.querySelectorAll("main section[id]");

function updateActiveLink() {

    let currentSection = "home";

    pageSections.forEach((section) => {

        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navItems.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });
}


// ======================================
// 3. BACK TO TOP BUTTON
// ======================================

const backToTop = document.getElementById("backToTop");

function handleScroll() {

    updateActiveLink();

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 450
    );

}

window.addEventListener("scroll", handleScroll);

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// 4. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");

const formNote = document.getElementById("formNote");

// Replace with your real email address
const portfolioEmail = "YOUR_EMAIL@example.com";

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Check required fields
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    // Get form values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Validate empty fields
    if (!name || !email || !message) {

        formNote.textContent =
            "Please complete all fields before continuing.";

        return;
    }

    // Check email configuration
    if (portfolioEmail === "YOUR_EMAIL@example.com") {

        formNote.textContent =
            "Please add your real email address in script.js and index.html.";

        return;
    }

    // Prepare email
    const subject = encodeURIComponent(
        `Portfolio contact from ${name}`
    );

    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    // Open default email application
    window.location.href =
        `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;

    formNote.textContent =
        "Your email application should open with the message prepared.";

});


// ======================================
// 5. AUTOMATIC COPYRIGHT YEAR
// ======================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ======================================
// 6. INITIALIZE WEBSITE
// ======================================

handleScroll();
