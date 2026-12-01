// Script para manejar el cambio de tema oscuro/claro
export function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.getElementById('sunIcon');
  const moonIcon = document.getElementById('moonIcon');
  const htmlElement = document.documentElement;

  // Validar que los elementos existan
  if (!themeToggle || !sunIcon || !moonIcon) {
    console.warn('Elementos de tema no encontrados en el DOM');
    return;
  }

  // Actualizar iconos basado en el tema actual
  function updateIcons() {
    if (htmlElement.classList.contains('dark')) {
      sunIcon.classList.remove('hidden');
      moonIcon.classList.add('hidden');
    } else {
      sunIcon.classList.add('hidden');
      moonIcon.classList.remove('hidden');
    }
  }

  // Inicializar iconos
  updateIcons();

  // Manejar click en el botón
  themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    const isDark = htmlElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateIcons();
  });
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThemeToggle);
} else {
  initThemeToggle();
}
