// Cambia entre tema claro y oscuro. El tema inicial lo aplica el script inline del <head>
// para evitar el parpadeo; los iconos sol/luna se alternan solo con clases CSS (dark:).
export function initThemeToggle() {
  const root = document.documentElement;

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Almacenamiento no disponible (modo privado, etc.): el cambio sigue valiendo para la sesión.
    }
  });
}
