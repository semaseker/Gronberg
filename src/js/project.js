// =========================
// Hero section Animations
// =========================

function heroTitleAnimation() {
  const heroTitle = document.querySelector('.hero-title');
  const heroImage = document.querySelector('.hero-img');

  gsap.set(heroImage, { y: '-200%', autoAlpha: 0 });
  gsap.set(heroTitle, { autoAlpha: 0 });

  gsap.to(heroImage, { y: 0,
    autoAlpha: 1,// autoAlpha controls both opacity and visibility, This prevents flicker before/after animations.
    duration: 1.2,
    delay:0.5,
    ease: 'power2.out'
  });

  gsap.to(heroTitle, {
    autoAlpha: 1, // autoAlpha controls both opacity and visibility, This prevents flicker before/after animations.
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: heroTitle,
      start: 'top 80%',
    }
  });
}


// =========================
// Project Images section Animations
// =========================

function projectImagesAnimation() {
    const animations = [
        { selector: '.imgs-first-row', imgClass: '.single-img', fromX: '-100%' },
        //{ selector: '.imgs-second-row', imgClass: '.single-img', fromX: '100%'},
        { selector: '.imgs-third-row', imgClass: '.single-img', fromX: '100%' },
    ];

    animations.forEach(({ selector, imgClass, fromX, delay }) => {
        gsap.utils.toArray(selector).forEach((container) => {
            const images = container.querySelectorAll(imgClass);

            gsap.from(images, {
                x: fromX,
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                delay,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: container,
                    start: 'top 50%',
                },
            });
        });
    });
}

function nextProjectAnimation (){
    const nextProjectHeader = document.querySelector('.nextProjectHeader');
    const fashionWeek = document.querySelector('.fashionWeek');

    gsap.set(nextProjectHeader, {opacity:0})

    gsap.set(fashionWeek, {opacity:0})

    const timeline = gsap.timeline(
        {
            scrollTrigger: {
                trigger: nextProjectHeader,
                start: 'top 50%',
                stagger: 0.5,
            }
        }
    );

    timeline.to(nextProjectHeader, {opacity:1, ease: 'power2.out'})
    timeline.to(fashionWeek, {opacity:1, duration:0.5, ease: 'power2.out'})
}

// =========================
// Init (Start all functions)
// =========================

window.addEventListener("load", () => {
  heroTitleAnimation();
});

function initAnimations() {
   projectImagesAnimation();
   nextProjectAnimation ();
}

// Start on page load

document.addEventListener('DOMContentLoaded', initAnimations);