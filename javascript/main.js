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
    duration: 3000,
    reset: true
});


sr.reveal(`.home__title, .home__image, .home__buttons-container, .social__media-handle`, {
    interval: 400
});

const slideUp = {
    distance: '150%',
    origin: 'left',
    duration: 2000,
    opacity: null
};

ScrollReveal().reveal('.home__subtitle, .contact__form , .contact__title, .testimonial__container', slideUp);


const slideRight = {
    distance: '150%',
    origin: 'right',
    opacity: null
};

ScrollReveal().reveal(' .home__image, .contact__address', slideRight);

const slideBottom = {
    distance: '150%',
    origin: 'bottom',
    opacity: null
};

ScrollReveal().reveal(' .home__description, .testimonial__title, .gallery__heading, .menu__title, .about__heading', slideBottom);


const slideLeft = {
    distance: '150%',
    origin: 'left',
    opacity: null
};
ScrollReveal().reveal(' .about-img', slideLeft);


const slideRightDescription = {
    distance: '150%',
    origin: 'right',
    opacity: null,
    scale: 0.75,

};
ScrollReveal().reveal(' .about__description', slideRightDescription);

ScrollReveal().reveal(".gallery__card, .menu__details", {
    origin: "right",
    scale: 0.89,
    distance: "100%",
    interval:300,
    duration: 3000,
})




// ========== Swiper Animation ========== //
const swiper = new Swiper('.swiper', {
    spaceBetween: 30,
    speed: 500,
    slidesPerView: 2,
    spaceBetween: 10,
    slidesOffsetBefore: 30,
    loop: true,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },

    breakpoints: {
        504: { slidesPerView: 1, centeredSlides: true, },
        992: { slidesPerView: 2, centeredSlides: true, },
        1024: { slidesPerView: 3, centeredSlides: true, }
    }
});


// ========== Scroll up  ========== //
function scrollUP() {
    const scrollup = document.querySelector(".scrollup");

    if (this.scrollY >= 350) {
        scrollup.classList.add("show-scroll")
    } else {
        scrollup.classList.remove("show-scroll")
    }
}
window.addEventListener("scroll", scrollUP);

// ========== Change header background color  ========== //
function headerBg() {
    const header = document.querySelector(".header");

    if (this.scrollY >= 350) {
        header.classList.add("header__bg")
    } else {
        header.classList.remove("header__bg")
    }
}
window.addEventListener("scroll", headerBg);