// ===== AGÊNCIA DE FOTOGRAFIA - SCRIPT PRINCIPAL =====

// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {
  
  // ===== SCROLL SUAVE PARA OS BOTÕES =====
  const headerBtn = document.getElementById('headerContatoBtn');
  const heroBtn = document.getElementById('heroContatoBtn');
  const portfolioBtn = document.getElementById('portfolioBtn');
  
  const contatoSection = document.getElementById('contato');
  const portfolioSection = document.getElementById('portfolio');

  // Função auxiliar para scroll suave
  function scrollToElement(element) {
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  }

  // Event listeners para os botões
  if (headerBtn) {
    headerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(contatoSection);
    });
  }

  if (heroBtn) {
    heroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(contatoSection);
    });
  }

  if (portfolioBtn) {
    portfolioBtn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(portfolioSection);
    });
  }

  // ===== FORMULÁRIO DE CONTATO =====
  const form = document.getElementById('formContato');
  const toast = document.getElementById('toastMsg');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Validação dos campos
      const nome = document.getElementById('nome')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const interesse = document.getElementById('interesse')?.value;

      // Validação básica
      if (!nome || !email || !interesse) {
        alert('Por favor, preencha nome, e-mail e selecione o tipo de ensaio.');
        return;
      }

      // Validação simples de email
      if (!isValidEmail(email)) {
        alert('Por favor, insira um e-mail válido.');
        return;
      }

      // Mostra toast de sucesso
      toast.style.display = 'block';
      toast.style.backgroundColor = '#2e7d5e';
      
      // Simula envio (aqui você poderia adicionar uma requisição AJAX)
      console.log('Formulário enviado:', { nome, email, interesse });

      // Esconde o toast após 4 segundos
      setTimeout(() => {
        toast.style.display = 'none';
      }, 4000);

      // Limpa os campos do formulário
      form.reset();

      // Opcional: feedback adicional
      showTemporaryMessage('Mensagem enviada com sucesso!', 'success');
    });
  }

  // Função auxiliar para validar email
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ===== EFEITO DO HEADER NO SCROLL =====
  window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 60) {
      header.style.backgroundColor = 'rgba(255, 250, 240, 0.95)';
      header.style.backdropFilter = 'blur(12px)';
    } else {
      header.style.backgroundColor = 'rgba(255, 250, 240, 0.85)';
    }
  });

  // ===== ANIMAÇÃO DOS CARDS (OPCIONAL) =====
  const cards = document.querySelectorAll('.card');
  
  // Observer para animar cards quando aparecerem na tela
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Aplica estado inicial e observa cada card
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });

  // ===== MENU MOBILE (FUNCIONALIDADE BÁSICA) =====
  // Nota: Para uma implementação completa de menu mobile,
  // você precisaria adicionar um botão hamburger no HTML
  function setupMobileMenu() {
    // Esta função pode ser expandida futuramente
    const navLinks = document.querySelector('.nav-links');
    const logo = document.querySelector('.logo');
    
    // Exemplo: se a largura da tela for menor que 960px
    if (window.innerWidth <= 960) {
      // Aqui você pode adicionar lógica para menu mobile
      console.log('Modo mobile ativado');
    }
  }

  // Executa no carregamento e no redimensionamento
  setupMobileMenu();
  window.addEventListener('resize', setupMobileMenu);

  // ===== MENSAGENS DE FEEDBACK ADICIONAIS =====
  function showTemporaryMessage(message, type = 'info') {
    // Cria elemento de mensagem temporária
    const msgDiv = document.createElement('div');
    msgDiv.textContent = message;
    msgDiv.style.position = 'fixed';
    msgDiv.style.bottom = '20px';
    msgDiv.style.right = '20px';
    msgDiv.style.padding = '12px 24px';
    msgDiv.style.borderRadius = '50px';
    msgDiv.style.backgroundColor = type === 'success' ? '#2e7d5e' : '#c97c5b';
    msgDiv.style.color = 'white';
    msgDiv.style.zIndex = '1000';
    msgDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    
    document.body.appendChild(msgDiv);
    
    setTimeout(() => {
      msgDiv.remove();
    }, 3000);
  }

  // ===== CLIQUE NAS REDES SOCIAIS =====
  const redesSociais = document.querySelectorAll('.redes i');
  redesSociais.forEach(rede => {
    rede.addEventListener('click', () => {
      // Aqui você pode redirecionar para as redes sociais reais
      const redeNome = rede.classList[1].replace('fa-', '');
      console.log(`Clicou em ${redeNome}`);
      showTemporaryMessage(`Siga-nos no ${redeNome}!`, 'info');
    });
  });

  // ===== VALIDAÇÃO EM TEMPO REAL DO FORMULÁRIO =====
  const emailInput = document.getElementById('email');
  if (emailInput) {
    emailInput.addEventListener('blur', function() {
      if (this.value && !isValidEmail(this.value)) {
        this.style.borderColor = '#ff6b6b';
        showTemporaryMessage('E-mail inválido', 'error');
      } else {
        this.style.borderColor = '#e2dbd3';
      }
    });
  }

  // ===== SCROLL SUAVE PARA LINKS DO MENU =====
  const menuLinks = document.querySelectorAll('.nav-links a');
  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      
      if (targetId === '#') {
        // Scroll para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          scrollToElement(targetSection);
        }
      }
    });
  });

  // ===== ANIMAÇÃO DE CARREGAMENTO DAS IMAGENS =====
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    
    // Se a imagem já estiver carregada
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.3s ease';
    }
  });

  console.log('Landing page carregada com sucesso!');
});

// ===== EXPORTAÇÃO DE FUNÇÕES (OPCIONAL) =====
// Se precisar usar funções no console para debug
window.fotoAgência = {
  scrollToContato: () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  },
  validarEmail: (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
};