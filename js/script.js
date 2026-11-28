/*
 * SHOP.CO - small bits of interaction
 * (bootstrap.bundle handles dropdowns, offcanvas etc, this is just the extra stuff)
 */

// give the sticky navbar a white background once the page is scrolled a bit
const SCROLL_OFFSET = 50;

function handleNavbarOnScroll() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    window.addEventListener('scroll', function () {
        const scrolledDown = window.scrollY > SCROLL_OFFSET;
        nav.classList.toggle('bg-white', scrolledDown);
    });
}


document.addEventListener('DOMContentLoaded', function () {
    handleNavbarOnScroll();
});
