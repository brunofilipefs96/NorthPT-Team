const toggleThemeBtn = document.getElementById('toggleTheme');
const body = document.body;
const logo = document.getElementById('logo');

document.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark-mode') {
        body.classList.add('dark-mode');
        toggleThemeBtn.textContent = '☀️';
        logo.src = 'Assets/Images/topperformancerehab-dark.png';
    } else {
        body.classList.add('light-mode');
        toggleThemeBtn.textContent = '🌙';
        logo.src = 'Assets/Images/topperformancerehab-light.png';
    }

    loadContent('pt');
});

toggleThemeBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        toggleThemeBtn.textContent = '🌙';
        logo.src = 'Assets/Images/topperformancerehab-light.png';
        localStorage.setItem('theme', 'light-mode');
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        toggleThemeBtn.textContent = '☀️';
        logo.src = 'Assets/Images/topperformancerehab-dark.png';
        localStorage.setItem('theme', 'dark-mode');
    }
});

function switchLanguage(language) {
    loadContent(language);
}

function loadContent(lang) {
    fetch('Assets/Data/content.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao carregar o JSON');
            }
            return response.json();
        })
        .then(data => {
            console.log('Conteúdo carregado:', data);
            const content = data[lang];
            document.getElementById('about-title').innerText = data[lang].aboutTitle;
            document.getElementById('about-description').innerText = data[lang].aboutDescription;
            document.getElementById('project-title').innerText = data[lang].projectsTitle;
            document.getElementById('project-description').innerText = data[lang].projectDescription;
            document.getElementById('visit-website-button').innerText = data[lang].visitWebsiteButton;
            document.getElementById('contact-title').innerText = data[lang].contactTitle;
            document.getElementById('contact-message').innerText = data[lang].contactMessage;
            document.getElementById('footer-text').innerText = data[lang].footerText;

            const visitWebsiteButton = document.querySelector('.view-button');
            visitWebsiteButton.innerText = content.visitWebsiteButton;
            visitWebsiteButton.disabled = false;
        })
        .catch(error => {
            console.error('Erro ao carregar o conteúdo:', error);
        });
}
