// ========== UI ELEMENTS ========== //
const toggMenu = document.querySelector(".nav__toggle"),
    closeMenu = document.querySelector(".nav__close"),
    navMenu = document.querySelector(".nav__menu");


// ========== MENU TOGGLE FUNCTION ========== //

toggMenu.addEventListener("click", function () {
    navMenu.classList.add("show__menu");
})

closeMenu.addEventListener("click", function () {
    navMenu.classList.remove("show__menu");
})


// ========= REMOVE SHOW MENU ON EACH OF THE NAV__LINKS CLICKED ========== //

const navLinks = document.querySelectorAll(".nav__link");

function navLinkAction() {
    navMenu.classList.remove("show__menu")
}

navLinks.forEach(n => n.addEventListener("click", navLinkAction));

// ========== Scroll Reveal Animation ========== //

const sr = ScrollReveal({
    origin: "top",
    distance: "30px",
    duration: 2000,
    reset: true
});


sr.reveal(`.home__title, .home__image, .home__buttons-container`, {
    interval: 200
});

const slideUp = {
    distance: '150%',
    origin: 'left',
    opacity: null
};

ScrollReveal().reveal('.home__subtitle', slideUp);


const slideRight = {
    distance: '150%',
    origin: 'right',
    opacity: null
};

ScrollReveal().reveal(' .home__image', slideRight);

const slideBottom = {
    distance: '150%',
    origin: 'bottom',
    opacity: null
};

ScrollReveal().reveal(' .home__description', slideBottom);