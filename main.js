const toggle = document.querySelector("#toggle");
const menu = document.querySelector("nav ul");

toggle.onclick = () => {
    menu.classList.toggle("active");
};

// const slides = document.querySelectorAll(".home-box");
// let current = 0;

// function showNext() {
//     slides[current].classList.remove("active");
//     current < slides.length - 1 ? current++ : (current = 0);
//     slides[current].classList.add("active");
// }

// setInterval(showNext, 2000);

const slides = document.querySelectorAll(".home-box");
let currentIndex = 0;

document.getElementById("next").addEventListener("click", () => {
  changeSlides(currentIndex + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  changeSlides(currentIndex - 1);
});

function changeSlides(newIndex) {
  slides[currentIndex].classList.remove("active");
  currentIndex = (newIndex + slides.length) % slides.length;
  slides[currentIndex].classList.add("active");
}

const up = document.querySelector("#up")

window.onscroll = function () {
  if(window.scrollY >= 450) {
    up.classList.add("active")
  }else {
    up.classList.remove("active")
  }
}
up.onclick = () => {
  window.scrollTo(0,0)
}

const sections = document.querySelectorAll("section")
const navLinks = document.querySelectorAll("nav ul a")

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      navLinks.forEach(nav => nav.classList.remove('active'))
      let activeLink = entry.target.id
      document.querySelector(`nav ul [href="#${activeLink}"]`).classList.add('active');
    }
  })
}, {threshold: 0.5 })

sections.forEach(section => observer.observe(section))
