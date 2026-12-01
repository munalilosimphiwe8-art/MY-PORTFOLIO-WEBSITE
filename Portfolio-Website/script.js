
// SELECT THEME BUTTON
const themeToggle = document.getElementById("theme-toggle");

// CHECK SAVED THEME
const savedTheme = localStorage.getItem("portfolio-theme");

// APPLY SAVED THEME
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

// CHANGE THEME WHEN BUTTON IS CLICKED
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "light");
    }

});

// CONTACT FORM

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const recipient = contactForm.dataset.email;

        if (recipient === "munalilosimphiwe8@gmail.com") {
            alert("Please add your real email address to your portfolio first.");
            return;
        }

        const name = document.getElementById("name").value;
        const senderEmail = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + senderEmail +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:" + recipient +
            "?subject=" + subject +
            "&body=" + body;

    });

}

// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// BACK TO TOP FUNCTIONALITY

const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
