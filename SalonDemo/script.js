/* ==========================================
   Sticky Navigation
========================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* ==========================================
   Mobile Menu
========================================== */

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    hamburger.classList.toggle("active");

});

/* ==========================================
   Before / After Slider
========================================== */

const slider = document.querySelector(".comparison-slider");

const afterImage = document.querySelector(".after-image");

const sliderLine = document.querySelector(".slider-line");

const sliderHandle = document.querySelector(".slider-handle");

if (slider) {

    slider.addEventListener("input", () => {

        const value = slider.value;

        afterImage.style.width = value + "%";

        sliderLine.style.left = value + "%";

        sliderHandle.style.left = value + "%";

    });

}

/* ==========================================
   Scroll Reveal Animation
========================================== */

const revealElements = document.querySelectorAll(".fade-up");

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.15

    }

);

revealElements.forEach((element) => {

    revealObserver.observe(element);

});