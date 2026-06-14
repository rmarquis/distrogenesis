(function () {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    function applyTheme(dark) {
        if (dark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }

    toggle.addEventListener('click', function () {
        const isDark = document.documentElement.classList.contains('dark');
        applyTheme(!isDark);
    });
})();
