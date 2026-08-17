// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Booking Form

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("🎉 Your trip has been booked successfully!");

    bookingForm.reset();
});

// Package Buttons

const packageButtons = document.querySelectorAll(".card button");

packageButtons.forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Navbar Background on Scroll

window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.background = "#023e8a";
    } else {
        nav.style.background = "#0077b6";
    }
});