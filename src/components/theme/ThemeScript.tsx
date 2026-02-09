export function ThemeScript() {
  const script = `
    (function() {
      var stored = localStorage.getItem('theme');
      var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      var theme = stored === 'light' || stored === 'dark' ? stored : (prefersLight ? 'light' : 'dark');
      document.documentElement.classList.add(theme);
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
