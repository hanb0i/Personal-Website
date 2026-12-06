// Theme toggle: dark by default, remembers the choice in localStorage.
// The initial theme is set by a tiny inline script in each page's <head>
// (so there is no flash of the wrong theme); this file wires up the button.
(function () {
    const root = document.documentElement;

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) { /* private mode */ }
        document.querySelectorAll('.theme-toggle').forEach(btn => {
            btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        setTheme(root.getAttribute('data-theme') || 'dark');
        document.querySelectorAll('.theme-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
            });
        });

        const year = document.getElementById('year');
        if (year) year.textContent = new Date().getFullYear();
    });
})();
