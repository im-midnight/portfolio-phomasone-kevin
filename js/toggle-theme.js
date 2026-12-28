const themeToggle = document.getElementById('theme-toggle-input')

function applyTheme(dark) {
    if (dark) {
        document.documentElement.setAttribute('data-theme', 'dark')
    } else {
        document.documentElement.removeAttribute('data-theme')
    }
    themeToggle.checked = dark

    const favicon = document.getElementById('favicon')
    if (favicon) {
        favicon.href = dark ? '/assets/images/icon-dark.webp' : '/assets/images/icon.webp'
    }
}

applyTheme(document.documentElement.getAttribute('data-theme') === 'dark')

themeToggle.addEventListener('change', () => {
    applyTheme(themeToggle.checked)
    localStorage.setItem('theme', themeToggle.checked ? 'dark' : 'light')
})