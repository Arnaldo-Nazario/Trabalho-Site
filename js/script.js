// Tema Claro/Escuro
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function toggleTheme() {
  if (body.classList.contains('light')) {
    body.classList.remove('light');
    body.classList.add('dark');
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark');
    body.classList.add('light');
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'light');
  }
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light');
    themeToggle.textContent = '☀️';
  } else {
    body.classList.add('dark');
    themeToggle.textContent = '🌙';
  }
}

// Marcar página ativa no menu
function setActiveMenu() {
  const currentPage = window.location.pathname.split('/').pop(); 

  const links = document.querySelectorAll('.menu-fixo a');

  links.forEach(link => {
    const href = link.getAttribute('href');
    
    link.classList.remove('active');

    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Formulário de Contato
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (!nome || !email || !mensagem) {
      alert('❌ Por favor, preencha todos os campos!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('❌ Por favor, insira um e-mail válido!');
      return;
    }

    // Simulação de envio
    setTimeout(() => {
      alert('✅ Mensagem enviada com sucesso!');
      contactForm.reset();
    }, 700);
  });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  setActiveMenu();           
  themeToggle.addEventListener('click', toggleTheme);
});