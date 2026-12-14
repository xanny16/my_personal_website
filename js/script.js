
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function() {
        navbar.classList.toggle("show");
    });

}


// CLOSE MENU AFTER CLICKING

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbar) {
            navbar.classList.remove("show");
        }

    });

});


// AUTOMATIC YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        // Change to your actual email address
        const myEmail = "your-email@example.com";

        const subject = encodeURIComponent(
            "Website message from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage: " + message
        );

        window.location.href =
            "mailto:" + myEmail +
            "?subject=" + subject +
            "&body=" + body;

    });

}
