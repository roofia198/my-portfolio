
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        console.log("Contact form not found!");
        return;
    }

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const status = document.getElementById("formStatus");

        status.textContent = "Thank you, " + name + "! Your message is submitted.";

        contactForm.reset();

    });

});
