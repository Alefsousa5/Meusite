/**
 * ALEF PRODUÇÕES E EVENTOS
 * Scripts de Interatividade, Simulador de Orçamento, Galeria e Navegação
 */

document.addEventListener('DOMContentLoaded', () => {
  // Configuração padrão do WhatsApp (Número configurável)
  const WHATSAPP_NUMBER = '5511999999999'; // Substitua pelo número real da Alef Produções

  // ==========================================
  // 1. NAVEGAÇÃO E HEADER FIXO
  // ==========================================
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.querySelector('.back-to-top');

  // Efeito de scroll no header e botão Voltar ao Topo
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Destaque do link ativo no scroll
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        targetNavLink?.classList.add('active');
      } else {
        targetNavLink?.classList.remove('active');
      }
    });
  });

  // Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Fechar ao clicar num link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Back to Top Click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 2. SIMULADOR DE ORÇAMENTO INTERATIVO
  // ==========================================
  const eventTypeBtns = document.querySelectorAll('.calc-type-btn');
  const guestSizeBtns = document.querySelectorAll('.calc-size-btn');
  const serviceChecks = document.querySelectorAll('.calc-service-check');
  const summaryTagsContainer = document.getElementById('calc-summary-tags');
  const summaryPackageBadge = document.getElementById('calc-package-badge');
  const btnSendBudgetWhatsApp = document.getElementById('btn-send-budget-wa');

  let selectedEventType = 'Casamento';
  let selectedGuests = '100 a 300 convidados';
  let selectedServices = [
    'Sonorização Profissional',
    'Iluminação Cênica & Robótica',
    'DJ Profissional & Pista'
  ];

  // Seleção de Tipo de Evento
  eventTypeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      eventTypeBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedEventType = btn.getAttribute('data-type') || 'Evento Geral';
      updateBudgetSummary();
    });
  });

  // Seleção de Porte / Convidados
  guestSizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      guestSizeBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedGuests = btn.getAttribute('data-size') || '100 a 300 convidados';
      updateBudgetSummary();
    });
  });

  // Seleção de Serviços Desejados
  serviceChecks.forEach(check => {
    check.addEventListener('change', () => {
      const parent = check.closest('.calc-check-item');
      if (check.checked) {
        parent?.classList.add('active');
      } else {
        parent?.classList.remove('active');
      }

      selectedServices = [];
      serviceChecks.forEach(c => {
        if (c.checked) {
          selectedServices.push(c.value);
        }
      });

      updateBudgetSummary();
    });
  });

  function updateBudgetSummary() {
    if (!summaryTagsContainer || !summaryPackageBadge) return;

    // Atualiza tags visuais
    summaryTagsContainer.innerHTML = '';

    const typeTag = document.createElement('span');
    typeTag.className = 'calc-tag-pill';
    typeTag.textContent = `🎯 ${selectedEventType}`;
    summaryTagsContainer.appendChild(typeTag);

    const guestTag = document.createElement('span');
    guestTag.className = 'calc-tag-pill';
    guestTag.textContent = `👥 ${selectedGuests}`;
    summaryTagsContainer.appendChild(guestTag);

    selectedServices.forEach(srv => {
      const srvTag = document.createElement('span');
      srvTag.className = 'calc-tag-pill';
      srvTag.textContent = `✨ ${srv}`;
      summaryTagsContainer.appendChild(srvTag);
    });

    if (selectedServices.length === 0) {
      const emptyTag = document.createElement('span');
      emptyTag.className = 'calc-tag-pill';
      emptyTag.textContent = '⚠️ Nenhum serviço selecionado';
      summaryTagsContainer.appendChild(emptyTag);
    }

    // Calcula recomendação do Pacote
    let packageName = 'Pacote Sob Medida';
    if (selectedServices.length >= 4) {
      packageName = 'Pacote Experience Full (Completo VIP)';
    } else if (selectedServices.length >= 2) {
      packageName = 'Pacote Master Premium';
    } else if (selectedServices.length === 1) {
      packageName = 'Pacote Essencial';
    }
    summaryPackageBadge.textContent = packageName;

    // Configura o link direto para WhatsApp com mensagem personalizada
    if (btnSendBudgetWhatsApp) {
      const servicesText = selectedServices.length > 0 ? selectedServices.join(', ') : 'A definir';
      const rawMessage = `Olá Alef Produções e Eventos! 🎵\n\nGostaria de solicitar um orçamento personalizado para o meu evento:\n\n` +
        `• *Tipo de Evento:* ${selectedEventType}\n` +
        `• *Porte estimado:* ${selectedGuests}\n` +
        `• *Serviços Selecionados:* ${servicesText}\n` +
        `• *Pacote Recomendado:* ${packageName}\n\n` +
        `Poderiam me informar disponibilidade de datas e valores? Obrigado!`;

      const encodedMessage = encodeURIComponent(rawMessage);
      btnSendBudgetWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    }
  }

  // Inicializa o resumo do simulador
  updateBudgetSummary();

  // ==========================================
  // 3. BOTÕES RÁPIDOS DE SERVIÇOS PARA WHATSAPP
  // ==========================================
  const serviceQuoteBtns = document.querySelectorAll('.service-quote-btn');
  serviceQuoteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service') || 'Serviços para Eventos';
      const msg = encodeURIComponent(`Olá Alef Produções! Vi o serviço de *${serviceName}* no site e gostaria de saber mais informações e valores para minha data!`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    });
  });

  // ==========================================
  // 4. GALERIA DE FOTOS COM FILTROS & LIGHTBOX
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');

  // Filtros de Categoria
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter') || 'all';

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category') || '';
        if (filterValue === 'all' || category.includes(filterValue)) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox Modal Open
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('h4')?.textContent || 'Alef Produções';
      const subtitle = item.querySelector('span')?.textContent || '';

      if (lightboxModal && lightboxImg && img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption) {
          lightboxCaption.textContent = `${title} • ${subtitle}`;
        }
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Fechar Lightbox
  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  // Tecla ESC para fechar modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });

  // ==========================================
  // 5. ACCORDION DE FAQ (PERGUNTAS FREQUENTES)
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Fecha outros itens (opcional, acordeão único)
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
        }
      });

      if (isActive) {
        item.classList.remove('active');
      } else {
        item.classList.add('active');
      }
    });
  });

  // ==========================================
  // 6. FORMULÁRIO DE CONTATO & ORÇAMENTO
  // ==========================================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name')?.value || '';
      const phone = document.getElementById('contact-phone')?.value || '';
      const email = document.getElementById('contact-email')?.value || '';
      const date = document.getElementById('contact-date')?.value || 'A definir';
      const eventType = document.getElementById('contact-type')?.value || 'Não informado';
      const message = document.getElementById('contact-msg')?.value || '';

      if (!name || !phone) {
        showToast('Por favor, preencha pelo menos Nome e WhatsApp para contato.', 'error');
        return;
      }

      // Constrói mensagem para enviar ao WhatsApp ou registrar
      const text = `*Novo Contato via Site - Alef Produções*\n\n` +
        `👤 *Nome:* ${name}\n` +
        `📱 *WhatsApp:* ${phone}\n` +
        `📧 *E-mail:* ${email || 'Não informado'}\n` +
        `📅 *Data do Evento:* ${date}\n` +
        `🎉 *Tipo de Evento:* ${eventType}\n` +
        `💬 *Detalhes:* ${message || 'Gostaria de receber proposta.'}`;

      // Abre WhatsApp diretamente com os dados preenchidos
      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');

      showToast('Mensagem pronta! Redirecionando para o WhatsApp da Alef Produções...', 'success');
      contactForm.reset();
    });
  }

  // ==========================================
  // 7. SISTEMA DE TOAST NOTIFICATIONS
  // ==========================================
  function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
});
