export const initThemeToggle = (buttonId) => {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    const applyTheme = (theme) => {
        document.body.setAttribute('data-theme', theme);
        btn.innerText = theme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('theme', theme);
    };
    const saved = localStorage.getItem('theme') || 'light';
    applyTheme(saved);
    btn.addEventListener('click', () => {
        const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });
};