const mobileBtn = document.querySelector('.btn-mobile');
const navLinks = document.getElementById('nav-links'); // ← correto, esse ID existe
const icon = document.querySelector('.btn-mobile i');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show'); // ← adiciona no UL, que é o menu
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});


const cards = document.querySelectorAll('.card-service');

function showCards() {
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showCards);
showCards()


const beneficios = document.querySelectorAll('.beneficios-content');

function showBeneficios() {
  beneficios.forEach(div => {
    const top = div.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      div.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showBeneficios);
showBeneficios();


window.addEventListener("scroll", showCards);
showCards()




const elements = document.querySelectorAll('.slide-fade');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));
