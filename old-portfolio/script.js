const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("formStatus");

    if (name === "" || email === "" || message === "") {
        status.textContent = "Please fill all fields!";
        return;
    }

    status.textContent = "Thank you, " + name + "! Your message is submitted.";

    contactForm.reset();

});
