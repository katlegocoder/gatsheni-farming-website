
// GATSHENI FARMING WEBSITE

// Select the navigation menu
const menu = document.querySelector(".navbar ul");

// Select the menu button
const menuButton = document.querySelector(".menu-toggle");

// Open and close the navigation menu
menuButton.addEventListener("click", function () {

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        menuButton.textContent = "Close ✕";
    } else {
        menuButton.textContent = "Menu ☰";
    }

});

// Close the menu after clicking a navigation link
const navigationLinks = document.querySelectorAll(".navbar ul a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {
        menu.classList.remove("active");
        menuButton.textContent = "Menu ☰";
    });

});

// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const organisation = document.getElementById("organisation").value;
    const email = document.getElementById("email").value;
    const enquiry = document.getElementById("enquiry").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent(
        "Website Enquiry: " + enquiry
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nOrganisation: " + organisation +
        "\nEmail: " + email +
        "\nEnquiry: " + enquiry +
        "\nMessage: " + message
    );

    const mailtoLink =
        "mailto:mbhashazantokozo@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = mailtoLink;

});
