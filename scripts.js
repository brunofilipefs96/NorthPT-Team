(function () {
    'use strict';

    var root = document.documentElement;
    var header = document.querySelector('.site-header');
    var video = document.querySelector('.hero-video');
    var copyBtn = document.getElementById('copyEmail');
    var copyStatus = document.querySelector('.copy-status');
    var content = null;
    var currentLang = 'pt';

    /* ---------- ano no rodapé ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();

    /* ---------- tema ---------- */
    document.getElementById('themeToggle').addEventListener('click', function () {
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        localStorage.setItem('theme', next);
    });

    /* ---------- header sólido depois do hero ---------- */
    function updateHeader() {
        header.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.6);
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader);
    updateHeader();

    /* ---------- vídeo: respeita "reduzir movimento" ---------- */
    if (video && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.removeAttribute('autoplay');
        video.pause();
    }

    /* ---------- idioma ---------- */
    var langButtons = document.querySelectorAll('[data-lang]');

    function applyLanguage(lang) {
        var dict = content && content[lang];
        if (!dict) return;
        currentLang = lang;
        root.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var value = dict[el.dataset.i18n];
            if (value) el.textContent = value;
        });

        document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            var parts = el.dataset.i18nAttr.split(':');
            var value = dict[parts[1]];
            if (value) el.setAttribute(parts[0], value);
        });

        langButtons.forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
        });

        copyStatus.textContent = '';
        localStorage.setItem('lang', lang);
    }

    function loadContent() {
        return fetch('Assets/Data/content.json')
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function (data) { content = data; });
    }

    var savedLang = localStorage.getItem('lang');
    var contentReady = loadContent()
        .then(function () {
            if (savedLang && savedLang !== 'pt') applyLanguage(savedLang);
        })
        .catch(function (err) {
            // A página já tem o texto em português no HTML; só a troca de idioma fica indisponível.
            console.warn('Não foi possível carregar as traduções:', err);
        });

    langButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            contentReady.then(function () { applyLanguage(btn.dataset.lang); });
        });
    });

    /* ---------- copiar email ---------- */
    copyBtn.addEventListener('click', function () {
        var email = copyBtn.dataset.email;
        var done = function () {
            var dict = content && content[currentLang];
            copyStatus.textContent = (dict && dict.contactCopied) || 'Endereço copiado';
        };

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email).then(done);
        } else {
            var tmp = document.createElement('textarea');
            tmp.value = email;
            tmp.setAttribute('readonly', '');
            tmp.style.position = 'absolute';
            tmp.style.left = '-9999px';
            document.body.appendChild(tmp);
            tmp.select();
            document.execCommand('copy');
            document.body.removeChild(tmp);
            done();
        }
    });
})();
