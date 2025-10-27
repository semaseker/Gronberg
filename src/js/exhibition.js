// =========================
// Single Exhibition hero Animations
// =========================

function singleExhibitionAnimation (){
    const heroHeader = document.getElementById('heroHeader');
    const heroImage = document.getElementById('heroImage');
    const timeline = gsap.timeline();

    gsap.set(heroHeader,{opacity:0})
    gsap.set(heroImage,{opacity:0})
    timeline
        .to(heroHeader,{opacity:1, duration:0.5, delay:0.5})
        .to(heroImage,{opacity:1, duration:0.8})
}

// =========================
// CTA get tickets -arrow Animation
// =========================

function getTicketAnimation() {
    const getTicketsArrow = document.getElementById('getTickets');

    if (!getTicketsArrow) return;

    let tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(getTicketsArrow, { x: 8, duration: 0.8, ease: 'power1.inOut' });
}

// =========================
// Init (Start all functions)
// =========================

function initAnimations() {
   singleExhibitionAnimation ();
   getTicketAnimation ();
}

// Start on page load

document.addEventListener('DOMContentLoaded', initAnimations);