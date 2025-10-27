// =========================
// Cursor (View) mouse animation
// =========================

function projectsImageMouseAnimation() {
    const projectsImages = document.querySelectorAll('.viewCursor');
    const circleText = document.querySelector('.circleText');

    projectsImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            mouseCircle.classList.add('hovered');
            circleText.textContent = 'view';
        });
        img.addEventListener('mouseleave', () => {
            mouseCircle.classList.remove('hovered');
            circleText.textContent = '';
        });
    });
}


// =========================
// Ham Menu Open  Animations
// =========================

function openMenu(menu, navLinks) {
    menu.classList.add('opened-menu');
    menu.style.display = 'flex';

    gsap.fromTo(menu, { height: 0 }, { height: '100vh', duration: 0.5, ease: 'power2.out' });
    gsap.fromTo(navLinks, { opacity: 0, y: -100 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.1
    });
}


function closeMenu(menu, navLinks) {
    gsap.to(navLinks, {
        opacity: 0,
        y: -100,
        duration: 0.3,
        stagger: 0.1,
        ease: 'power2.in',
        onComplete: () => {
            setTimeout(() => {
                gsap.to(menu, {
                    height: 0,
                    duration: 0.2,
                    ease: 'power2.inOut',
                    onComplete: () => {
                        menu.classList.remove('opened-menu');
                        menu.style.display = 'none';
                    }
                });
            }, 100);
        }
    });
}

// =========================
// Ham menu Animation
// =========================

function hamMenuAnimation() {
    const menu = document.getElementById('menu');
    const menuBtn = document.getElementById('ham-menu-open');
    const navLinks = document.querySelectorAll('.nav-link');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('opened-ham');

        if (!menu.classList.contains('opened-menu')) {
            openMenu(menu, navLinks);
        } else {
            closeMenu(menu, navLinks);
        }
    });
}

// =========================
// Header Animation (logo & hamburger)
// =========================

function headerAnimation() {
    const logo = document.getElementById('logo');
    const menuBtn = document.getElementById('ham-menu-open');

    gsap.from(logo, { duration: 1, opacity: 0.5 });
    gsap.from(menuBtn, { delay: 0.5, opacity: 0.5 });
}

// =========================
// Hero section Animations
// =========================

function heroAnimation() {
    const subtitle = document.querySelectorAll('.subtitle');
    const jacobBox = document.getElementById('jacob-box');
    //const jacobCta = document.getElementById('jacobCta');
    //const outerLine = document.querySelector('.outer-line');

    // Set starting positions
    gsap.set(subtitle, { opacity: 1 });
    gsap.set(jacobBox, { x: '-100%', opacity: 0 });
    //gsap.set(jacobCta, { scale: 0, duration: 3, ease: 'back.out(1.7)' });
    //gsap.set(outerLine, { scale: 0, ease: 'back.out(1.7)' });

    // Timeline
    const logo = document.getElementById('logo');
    const menuBtn = document.getElementById('ham-menu-open');

    let timeline = gsap.timeline();

    timeline
        .from(logo, { x: '-300px' })
        .from(menuBtn, { y: '-80px' })
        .from(subtitle, { opacity: 0 })
        .to(jacobBox, { x: 0, opacity: 1 })
    //.to(jacobCta, { scale: 1 })
    //.to(outerLine, { scale: 1 });
}


// =========================
// Down Arrow, ViewAll-arrow Animations
// =========================

function downArrowAnimation() {
    const downArrow = document.querySelector('.down-arrow');

    if (!downArrow) return;

    let tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(downArrow, { y: 30, duration: 0.8, ease: 'power1.inOut' });
}

function viewAllArrow() {
    const viewAllArrow = document.querySelectorAll('.viewAllArrow');
    if (!viewAllArrow) return;

    let tl = gsap.timeline({repeat: -1, yoyo: true});
    tl.to(viewAllArrow, {x: 10, duration:0.8, ease:'power1.inOut' });
} 

// =========================
// Services section Animation
// =========================

function singleServiceAnimation() {

    gsap.utils.toArray('.content-wrap').forEach((wrap) => {

        const singleServices = wrap.querySelectorAll('.single-service');

        singleServices.forEach((service) => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: service,
                    start: 'top 60%',
                }
            });

            gsap.set(singleServices, { y: '-100%', opacity: 0 });
            timeline.to(singleServices, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                stagger: 0.2
            });
        });
    });
}

// =========================
// Works section Animation
// =========================

// !OLD CODE
// function singleWorkImgAnimation() {
//     gsap.utils.toArray('.single-work-up-img-container').forEach((upContainer) => {
//         let upImage = upContainer.querySelectorAll('.single-work-up-img')

//         // timeline
//         const tl = gsap.timeline({
//             scrollTrigger: {
//                 trigger: upImage,
//                 start: 'top 50%',
//                 markers: true
//             }
//         });

//         gsap.set(upImage, { x: '-100%', opacity:0});
//         tl.to(upImage, { opacity: 1, x:0, duration: 0.5, ease: 'power2.out', delay: 0.2 })
//     })

//     gsap.utils.toArray('.single-work-down-img-container').forEach((downContainer) => {
//         let downImage = downContainer.querySelectorAll('.single-work-down-img')

//         const tl = gsap.timeline({
//             scrollTrigger: {
//                 trigger: downImage,
//                 start: 'top 50%',
//                 markers: true
//             }
//         });

//         gsap.set(downImage, { x: '500%', opacity:0});
//         tl.to(downImage, { opacity: 1, x:0, duration: 0.5, ease: 'power2.out', delay: 0.3 })
//     }) 
// } 

function singleWorkImgAnimation() {

    const animations = [
        { selector: '.single-work-up-img-container', imgClass: '.single-work-up-img', fromX: '-100%'},
        { selector: '.single-work-down-img-container', imgClass: '.single-work-down-img', fromX: '100%'},
    ];  // selector: Defines which HTML elements the animation targets (like a CSS class or ID).

    animations.forEach(({ selector, imgClass, fromX, delay }) => {
        gsap.utils.toArray(selector).forEach((container) => {
            const images = container.querySelectorAll(imgClass);

            gsap.from(images, {
                x: fromX,
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                delay,
                stagger: 0.1, //  When there are multiple images, they will animate in one after another.
                scrollTrigger: {
                    trigger: container,
                    start: 'top 70%',
                },
            });
        });
    });
}


// =========================
// Exhibitions section Animation
// =========================

function exhibitionAnimation() {
    gsap.utils.toArray('.exhibition-image-wrapper').forEach((exhibitionWrapper) => {
        const exhibitionImage = exhibitionWrapper.querySelectorAll('.exhibitionImage')

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: exhibitionImage,
                start: 'top 90%',
            }
        })
        gsap.set(exhibitionImage, { opacity: 0 });
        tl.to(exhibitionImage, { opacity: 1, duration: 0.8, ease: 'power1.out', delay: 0.5 })
    })
}

// =========================
// Clients section Animation
// =========================


function clientsLeftAnimation() {
 // Left-side pin animation

    const leftSide = document.querySelector('.clients-left-side');
    const contentHeader = document.querySelector('.content-header');
    const rightSide = document.querySelector('.clients-right-side');

    if (!leftSide || !rightSide || !contentHeader) return;
    // Exit if any element is missing
    
    const offsetTop = 100;
    // Distance from top to start trigger

    const buffer = 40;
    // Small offset to avoid overlap at the end

    ScrollTrigger.create({
        trigger: leftSide,
        start: `top ${offsetTop}px`, // Start pinning when top of element hits 100px from top
        end: () => `+=${rightSide.offsetHeight-contentHeader.offsetHeight - buffer}`, // End pinning based on right-side height minus header height and buffer
        pin: true, // Keep left-side element fixed during scroll
    })
}

function clientsRightAnimation() {
    gsap.utils.toArray('.single-feedback').forEach((feedback) => {
        const images = feedback.querySelectorAll('.person-img img');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: feedback,
                start: 'top 90%',
                end: 'bottom bottom',
            }
        });

        images.forEach(img => {
            gsap.set(img, { opacity: 0 });
            tl.to(img, { opacity: 1, duration: 0.8, ease: 'power1.out' }, '<0.2');
        });
    });
}


// =========================
// Footer section Animation
// =========================

function footerAnimation() {
    gsap.utils.toArray('.get-in-touch-title').forEach((title, i) => {
    
        // timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: title,
                start: 'top 70%',
            }
        });
    
        gsap.set(title, {x: '-100px', opacity: 0})
    
        tl.to(title, {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            daley: i * 0.2,
        })
    })
}


// =========================
// Init (Start all functions)
// =========================

function initAnimations() {
    projectsImageMouseAnimation()
    hamMenuAnimation();
    headerAnimation();
    heroAnimation();
    downArrowAnimation();
    viewAllArrow();
    singleServiceAnimation();
    singleWorkImgAnimation();
    exhibitionAnimation();
    clientsLeftAnimation();
    clientsRightAnimation();
    footerAnimation();
}

// Start on page load

document.addEventListener('DOMContentLoaded', initAnimations);
