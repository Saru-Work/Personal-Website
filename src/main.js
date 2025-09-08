import "./style.css";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import InertiaPlugin from "gsap/InertiaPlugin";
import Physics2DPlugin from "gsap/Physics2DPlugin";
// Registering Plugins
gsap.registerPlugin(
  ScrollSmoother,
  ScrollTrigger,
  SplitText,
  Draggable,
  InertiaPlugin,
  Physics2DPlugin
);
window.addEventListener("scroll", () => {});
// Creating a scrollSmoother
ScrollSmoother.create({
  wrapper: "#wrapper",
  content: "#content",
});
const cards = document.querySelectorAll(".card");
const cardsArray = Array.from(cards)
  .reverse()
  .filter((a, i) => i != cards.length - 1);
cards.forEach((card, i) => {
  const fac = (i * Math.random() - Math.random() * 10) % 2 ? 1 : -1;
  card.style.transform = `rotate(${
    Math.random() *
    (i * 10 - i * i - i - i * 2 * Math.random() * Math.random()) *
    fac
  }deg)`;
});
gsap.to(cardsArray, {
  opacity: 0.5,
  yPercent: -150,
  x: 150,
  stagger: 0.1,
  rotate: "-=10",
  scrollTrigger: {
    trigger: "#second",
    pin: true,
    scrub: true,
    end: "+=2000",
  },
});
const menuBtn = document.querySelector("#menu-btn");
menuBtn.addEventListener("click", () => {
  const tl6 = gsap.timeline();
  tl6
    .to("#menu", {
      duration: 1,
      css: {
        scale: 5,
        borderRadius: 0,
      },
    })
    .to("#menu", {
      duration: 0,
      css: {
        scale: 1,
      },
    })
    .to("#menu ul", {
      opacity: 1,
      duration: 0.5,
    });
});

document.getElementById("menu").addEventListener("click", (e) => {
  if (e.target.classList.contains("menu-item")) {
    return;
  }
  const tl7 = gsap.timeline();
  tl7
    .to("#menu", {
      duration: 0,
      css: {
        scale: 0.01,
        borderBottomLeftRadius: "60%",
        borderBottomRightRadius: "50%",
        borderTopLeftRadius: "50%",
      },
    })
    .to("#menu ul", {
      duration: 0,
      opacity: 0,
    });
});
const imgContainer = document.querySelector(".imgs");
const admin_imgs = document.querySelectorAll(".admin-img");
// gsap.to(".box h1", {
//   scale: 50,
//   y: "-400px",
//   scrollTrigger: {
//     trigger: "#first",
//     // pin: true,
//     scrub: true,
//     start: "top top",
//   },
// });

gsap.to("#first .box div p", {
  opacity: 0,
  scrollTrigger: {
    trigger: "#first",
    scrub: true,
    start: "top top",
  },
});
let posX = 0,
  posY = 0;

let mouseX = 0,
  mouseY = 0;

gsap.to("#cursor", {
  duration: 0.018,
  repeat: -1,
  onRepeat: function () {
    posX += (mouseX - posX) / 8;
    posY += (mouseY - posY) / 8;

    gsap.set("#cursor", {
      css: {
        left: posX - 1,
        top: posY - 2,
      },
    });
  },
});
gsap.to(".point", {
  duration: 0.018,
  repeat: -1,
  onRepeat: function () {
    posX += (mouseX - posX) / 8;
    posY += (mouseY - posY) / 8;

    gsap.set(".point", {
      css: {
        left: posX - 1,
        top: posY - 2,
      },
    });
  },
});

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

ScrollTrigger.create({
  trigger: "#second",
  start: "top bottom",
  onEnter: () => {
    gsap.to("#second", {
      scrollTop: 0,
      duration: 1.2,
      ease: "power2.out",
    });
  },
});

document.querySelectorAll(".target").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    document.getElementById("cursor").classList.add("inverter");
    gsap.to("#cursor", {
      scale: 2,
      opacity: 0.7,
      duration: 0.3,
      ease: "power3.out",
    });
    gsap.to(".point", { opacity: 1 });
  });
  el.addEventListener("mouseleave", () => {
    document.getElementById("cursor").classList.remove("inverter");
    gsap.to("#cursor", {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: "power3.out",
    });
  });
});

const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const num = 80;
const maxDist = 120;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.r = 2;
    this.dx = gsap.utils.random(-0.6, 0.6);
    this.dy = gsap.utils.random(-0.6, 0.6);
  }
  update() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
  }
}

// Create particles
for (let i = 0; i < num; i++) {
  particles.push(new Particle());
}

let mouse = { x: null, y: null };
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxDist) {
        ctx.strokeStyle = `rgba(0,0,0,${1 - dist / maxDist})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.update();

    // mouse attraction
    if (mouse.x && mouse.y) {
      let dx = mouse.x - p.x;
      let dy = mouse.y - p.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.x += dx * 0.01;
        p.y += dy * 0.01;
      }
    }

    p.draw();
  });

  connectParticles();
  requestAnimationFrame(animate);
}

animate();

// Handle resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const fadeOutEls = document.querySelectorAll(
  "#second h2, #second p, #third h2, #third p, #forth h2, #third .saru-img,#contact .contact-item"
);

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        gsap.to(entry.target, {
          opacity: 1,
          y: 0,
          duration: 1,
        });
        gsap.set(entry.target, { opacity: 0, y: 100 });
      }
    });
  },
  { threshold: 0.1 }
);

fadeOutEls.forEach((el) => {
  gsap.set(el, { opacity: 0, y: 100 });
  observer.observe(el);
});

gsap.to(".wheel", {
  rotate: 900,
  x: "300%",
  scrollTrigger: {
    trigger: "#third",
    scrub: true,
  },
});
const gt = gsap.timeline({
  scrollTrigger: {
    trigger: "#forth",
    scrub: true,
    start: "top 60%",
    end: "bottom 90%",
  },
});

gt.fromTo(
  ".frontend h3,.frontend .logo-list li",
  { y: 100, opacity: 0, rotation: 15, transformOrigin: "0% 0%" },
  {
    y: 0,
    opacity: 1,
    rotation: 0,
    stagger: 0.3, // delay between items
    duration: 1,
    ease: "power2.out",
  }
)
  .fromTo(
    ".backend h3,.backend .logo-list li",
    { y: 100, opacity: 0, rotation: 15, transformOrigin: "0% 0%" },
    {
      y: 0,
      opacity: 1,
      rotation: 0,
      stagger: 0.3, // delay between items
      duration: 1,
      ease: "power2.out",
    }
  )
  .fromTo(
    ".database h3,.database .logo-list li",
    { y: 100, opacity: 0, rotation: 15, transformOrigin: "0% 0%" },
    {
      y: 0,
      opacity: 1,
      rotation: 0,
      stagger: 0.3, // delay between items
      duration: 1,
      ease: "power2.out",
    }
  )
  .fromTo(
    ".tools h3,.tools .logo-list li",
    { y: 100, opacity: 0, rotation: 15, transformOrigin: "0% 0%" },
    {
      y: 0,
      opacity: 1,
      rotation: 0,
      stagger: 0.3, // delay between items
      duration: 1,
      ease: "power2.out",
    }
  );
