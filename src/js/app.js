// =========================
// Sticky Header
// =========================

const stickHeader = document.getElementById('sticky-header');
let sticky = stickHeader.offsetTop;

//sticky header

window.onscroll = function () {
    stickyHeaderTop()
}

function stickyHeaderTop() {
    if (window.scrollY > sticky) {
        stickHeader.classList.add('sticky')
    } else {
        stickHeader.classList.remove('sticky')
    }
}


// nav link adding number in span element

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((link, index) => {
    //create span element
    let span = document.createElement('span');
    span.textContent = (index + 1).toString().padStart(2, '0');

    link.prepend(span);
    //add span element before link element
})


// =========================
// Mouse animation
// =========================

let mouseX = 0;
let mouseY = 0;
let xp = 0;
let yp = 0;
let firstMove = false; // track the first movement

const mouseCircle = document.getElementById('mouseCircle');

document.addEventListener('mousemove', function (e) {
     mouseX = e.clientX + window.scrollX - 8;
     mouseY = e.clientY + window.scrollY - 8; 

    if (!firstMove) {
        xp = mouseX;
        yp = mouseY;
        mouseCircle.style.left = xp + 'px';
        mouseCircle.style.top = yp + 'px';
        mouseCircle.style.opacity = '1';        // show the circle on first move
        mouseCircle.classList.add('active');   // start border animation
        firstMove = true;
    }
});

// window.addEventListener('scroll', function () {
//     mouseCircle.style.left = (xp = mouseX) + 'px';
//     mouseCircle.style.top = (yp = mouseY) + 'px';
// });

setInterval(function () {
    if (!firstMove) return; // do not move the circle before the mouse moves
    xp += (mouseX - xp) / 4;
    yp += (mouseY - yp) / 4;
    mouseCircle.style.left = xp + 'px';
    mouseCircle.style.top = yp + 'px';
}, 20);



// =========================
// Smooth scrolling
// =========================

// Initialize Lenis 
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on('scroll', (e) => {
  console.log(e);
});

