(function() {
    var stored = localStorage.getItem('theme');
    var isDark = stored === 'dark';

    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    var iconHref = isDark ? '/assets/images/icon-dark.webp' : '/assets/images/icon.webp';

    var link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.type = 'image/webp';
    link.href = iconHref;

    var faviconlink = document.createElement('link');
    faviconlink.id = 'favicon';
    faviconlink.rel = 'icon';
    faviconlink.type = 'image/webp';
    faviconlink.href = iconHref;

    document.head.appendChild(link);
    document.head.appendChild(faviconlink);
})();
