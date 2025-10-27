// =========================
// Hero Section Animations
// =========================

function projectsHeroAnimation() {
    const projectsHeader = document.querySelector('.hero-projects-title');
    const herogetInTouch = document.querySelector('.hero-get-in-touch');
    const timeline = gsap.timeline();
    
    timeline
        .to(projectsHeader, {x:0, opacity:1, delay:1, duration:1})
        .to(herogetInTouch, {opacity:1})
}

function projectsImageAnimation() {
    const firstColumnImages = gsap.utils.toArray('.first-column-project-img');
    const secondColumnImages = gsap.utils.toArray('.second-column-project-img');

    [firstColumnImages, secondColumnImages].forEach((images, index) => {
        images.forEach((img) => {
            gsap.from(img, {
                x: index === 0 ? '-100%' : '100%', //ternary operator index === 0 → this is a condition (a check). ? '-100%' → if the condition is true, use this value. : '100%' → if the condition is false, use this value instead
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: img, 
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                },
            });
        });
    });
}


function initAnimations() {
    projectsHeroAnimation();
    projectsImageAnimation();
    projectsImageMouseAnimation();
}



// Start on page load

document.addEventListener('DOMContentLoaded', initAnimations);
