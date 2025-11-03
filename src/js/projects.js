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

    const firstColumnTitles = gsap.utils.toArray('.first-column .project-title');
    const secondColumnTitles = gsap.utils.toArray('.second-column .project-title');

    const firstColumnLocations = gsap.utils.toArray('.first-column .project-location');
    const secondColumnLocations = gsap.utils.toArray('.second-column .project-location');

    const columns = [
        { images: firstColumnImages, titles: firstColumnTitles, locations: firstColumnLocations, fromX: '-100%' },
        { images: secondColumnImages, titles: secondColumnTitles, locations: secondColumnLocations, fromX: '100%' }
    ];

    columns.forEach(({ images, titles, locations, fromX }) => {
        // Images animation
        images.forEach((img) => {
            gsap.from(img, {
                x: fromX,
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

        // Titles animation
        titles.forEach((title) => {
            gsap.from(title, {
                x: fromX === '-100%' ? '-50%' : '50%', //If fromX is '-100%' (left column), use '-50%' for a smaller slide; otherwise (right column), use '50%'.
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: title,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                },
            });
        });

        // Locations animation
        locations.forEach((location) => {
            gsap.from(location, {
                x: fromX === '-100%' ? '-50%' : '50%',
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: location,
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
