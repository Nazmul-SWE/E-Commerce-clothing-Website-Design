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


// "our happy customers" slider
// not a real carousel - we just move the first/last card to the other end
function setupReviewSlider() {
    const slider = document.getElementById('reviewSlider');

    // category page doesn't have the reviews section, so just skip
    if (!slider) return;

    const track   = slider.querySelector('.review-track');
    const btnNext = document.getElementById('reviewNext');
    const btnPrev = document.getElementById('reviewPrev');

    btnNext.addEventListener('click', function () {
        // first card goes to the back
        track.append(track.firstElementChild);
    });

    btnPrev.addEventListener('click', function () {
        // last card comes to the front
        track.prepend(track.lastElementChild);
    });
}


document.addEventListener('DOMContentLoaded', function () {
    handleNavbarOnScroll();
    setupReviewSlider();
});
