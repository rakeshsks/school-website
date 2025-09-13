document.addEventListener("DOMContentLoaded", () => {
    // Load header
    fetch('components/header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;

            // Navigation links dynamic content
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', e => {
                    e.preventDefault();
                    const page = link.getAttribute('data-page');

                    if (page === "home") {
                        document.getElementById('content-placeholder').innerHTML = `
                            <h1>Welcome to Maharshi Valmiki Saraswati Shishu Mandir</h1>
                            <p>This is the home page content.</p>
                        `;
                        return;
                    }

                    fetch(page)
                        .then(res => res.text())
                        .then(data => {
                            const parser = new DOMParser();
                            const doc = parser.parseFromString(data, 'text/html');
                            const mainContent = doc.querySelector('main').innerHTML;
                            document.getElementById('content-placeholder').innerHTML = mainContent;
                        })
                        .catch(err => {
                            document.getElementById('content-placeholder').innerHTML = `<p>Content failed to load.</p>`;
                            console.error(err);
                        });
                });
            });

            // Mobile menu toggle
            const toggleBtn = document.querySelector('.mobile-menu-toggle');
            const nav = document.querySelector('.header-nav');
            toggleBtn?.addEventListener('click', () => {
                nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
            });
        });

    // Load footer
    fetch('components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
        });

    // Existing search-button functionality
    const searchBtn = document.querySelector('.search-button');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = document.querySelector('.search-box').value.trim();
            if (query) alert(`Searching for: ${query}`);
        });
    }
});
