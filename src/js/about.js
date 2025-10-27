// =========================
// Hero Section Animations
// =========================


function aboutHeroAnimation(){
    const aboutImage = document.getElementById('aboutImage');
    const aboutArtistName = document.getElementById('aboutArtistName');

    const timeline = gsap.timeline();

    // Set starting positions
    gsap.set(aboutImage,{x:'-100%', autoAlpha: 0});
    gsap.set(aboutArtistName,{autoAlpha: 0});

    timeline
        .to(aboutImage,{x:0, autoAlpha: 1, duration:1})
        .to(aboutArtistName,{autoAlpha: 1, duration:1.2})
}


// =========================
// About Content Section Animations
// =========================

function aboutContentAnimation(){
    gsap.utils.toArray('.details-wrapper').forEach((wrap) => {
        const aboutContent = wrap.querySelectorAll('.details');

        // At the beginning, it should only move within the wrap.
        gsap.set(aboutContent, { y: '-100%', opacity: 0 });

        aboutContent.forEach((service) => {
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
    aboutHeroAnimation();
    aboutContentAnimation();
}

// Start on page load

document.addEventListener('DOMContentLoaded', initAnimations);