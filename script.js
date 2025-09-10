document.addEventListener('DOMContentLoaded', () => {
  /* ====================================
   * Utilidades
   * ==================================== */
  let uid = 0;
  const genId = (prefix) => `${prefix}-${++uid}`;

  /* ====================================
   * Acordeón de Módulos (contenido principal)
   * Estructura esperada:
   * <h3 class="module-title">...</h3>
   * <div class="module-content">...</div>
   * ==================================== */
  const moduleTitles = document.querySelectorAll('.module-title');

  moduleTitles.forEach((title) => {
    const content = title.nextElementSibling;
    if (!content || !content.classList.contains('module-content')) return;

    // Asegura IDs y atributos ARIA para accesibilidad
    if (!content.id) content.id = genId('module-content');
    title.setAttribute('role', 'button');
    title.setAttribute('tabindex', '0');
    title.setAttribute('aria-controls', content.id);
    title.setAttribute('aria-expanded', 'false');

    // Inicial: oculto (tu CSS ya lo oculta con display:none)
    content.style.display = content.style.display || 'none';

    const toggle = () => {
      const isOpen = content.style.display === 'block';
      content.style.display = isOpen ? 'none' : 'block';
      title.classList.toggle('active', !isOpen);
      title.setAttribute('aria-expanded', String(!isOpen));
    };

    title.addEventListener('click', toggle);
    title.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  /* ====================================
   * Menú lateral (sidebar) y submenús
   * ==================================== */
  const menuToggleBtn = document.querySelector('.menu-toggle-btn');
  const sidebarMenu = document.querySelector('.sidebar-menu');

  if (menuToggleBtn && sidebarMenu) {
    // ARIA setup
    if (!sidebarMenu.id) sidebarMenu.id = 'sidebar';
    menuToggleBtn.setAttribute('aria-controls', sidebarMenu.id);
    menuToggleBtn.setAttribute('aria-expanded', 'false');

    menuToggleBtn.addEventListener('click', () => {
      const isActive = sidebarMenu.classList.toggle('active');
      menuToggleBtn.setAttribute('aria-expanded', String(isActive));
    });
  }

  // Submenús: botón .submenu-toggle dentro de .has-submenu
  const submenuToggles = document.querySelectorAll('.submenu-toggle');
  submenuToggles.forEach((btn) => {
    const parent = btn.closest('.has-submenu');
    const submenu = parent ? parent.querySelector('.submenu') : null;
    if (!parent || !submenu) return;

    // Asegura ID/ARIA
    if (!submenu.id) submenu.id = genId('submenu');
    btn.setAttribute('aria-controls', submenu.id);
    btn.setAttribute('aria-expanded', parent.classList.contains('open') ? 'true' : 'false');

    const toggleSubmenu = () => {
      const willOpen = !parent.classList.contains('open');
      parent.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    };

    btn.addEventListener('click', toggleSubmenu);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSubmenu();
      }
    });
  });

  /* ====================================
   * Botones "Ver solución"
   * Estructura esperada:
   * <button class="solucion-btn">Ver Solución</button>
   * <div class="solucion-oculta">...</div>
   * ==================================== */
  document.querySelectorAll('.solucion-btn').forEach((btn) => {
    const box = btn.nextElementSibling;
    if (!box || !box.classList.contains('solucion-oculta')) return;

    // Estado inicial oculto
    box.style.display = box.style.display || 'none';
    box.setAttribute('aria-hidden', 'true');

    btn.addEventListener('click', () => {
      const isVisible = getComputedStyle(box).display !== 'none';
      box.style.display = isVisible ? 'none' : 'block';
      box.setAttribute('aria-hidden', String(isVisible));
      btn.textContent = isVisible ? 'Ver solución' : 'Ocultar solución';
    });
  });

  /* ====================================
   * Enlaces especiales (ej. Contacto)
   * ==================================== */
  const contactLink = document.getElementById('contact-link');
  if (contactLink) {
    contactLink.addEventListener('click', (event) => {
      event.preventDefault();
      alert('¡Gracias por tu interés! Por favor, contacta con nosotros a través de tu plataforma de aprendizaje o por correo electrónico para más información.');
    });
  }

  /* =================================
   * Plantilla (placeholder para tu lógica)
   * ================================= */
  loadTemplate();
});

/* =================================
 * FUNCIONALIDAD DE LA PLANTILLA
 * ================================= */
async function loadTemplate() {
  const headerContainer = document.querySelector('.header-container');
  const footerContainer = document.querySelector('.footer-container');

  if (headerContainer && footerContainer) {
    // Aquí podrías inyectar cabecera y footer comunes vía fetch si lo deseas.
    // Por ahora, dejamos el hook listo.
    console.log('Template loaded successfully.');
  } else {
    console.error('Header or Footer containers not found. Template could not be loaded.');
  }
}
