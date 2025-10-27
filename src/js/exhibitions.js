// =========================
// Hero Section Animations
// =========================

function exhibitionHeaderAnimation() {
    const exhibitionHeader = document.getElementById('exhibitionHeader');
    //const headerTitle = document.getElementById('headerTitle');
    const downArrow = document.querySelector('.down-arrow');
    const dateCheck = document.getElementById('dateCheck');

    if (!exhibitionHeader || !downArrow) return;

    const timeline = gsap.timeline();

    timeline

        .to(exhibitionHeader, { x: 0, opacity: 1, duration: 1, delay: 0.5 })
        //.to(headerTitle, { opacity: 1, duration: 0.5 })
        .to(dateCheck, { duration: 0.1, opacity: 1, ease: "power1.inOut" })

        .to({}, { duration: 0.2 }) // empty tween for delay 

        // Fade in arrow
        .to(downArrow, { opacity: 1, duration: 0.5 })
        // Start arrow bouncing
        .to(downArrow, { y: "+=30", duration: 0.1, ease: "power1.inOut", repeat: -1, yoyo: true })
}


function exhibitionsAnimation() {
    gsap.utils.toArray('.exhibition-wrap').forEach((wrap) => {
        const singleExhibition = wrap.querySelectorAll('.single-exhibition');

        // At the beginning, it should only move within the wrap.
        gsap.set(singleExhibition, { y: '-100%', opacity: 0 });

        singleExhibition.forEach((service) => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: service,
                    start: 'top 80%',
                }
            });

            timeline.to(service, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                stagger: 0.6
            });
        });
    });
}

// =========================
// Init (Start all functions)
// =========================


function initAnimations() {
    exhibitionHeaderAnimation();
    exhibitionsAnimation();
}

// Start on page load

document.addEventListener('DOMContentLoaded', initAnimations);
