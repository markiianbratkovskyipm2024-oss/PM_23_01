document.addEventListener('DOMContentLoaded', () => {

    // 1. Логіка перемикачів (з ЛР4)
    const togglers = document.querySelectorAll('.content-toggler');
    togglers.forEach(toggler => {
        toggler.addEventListener('click', (event) => {
            const section = event.currentTarget.closest('section, .dark-section, .p-4');
            if (section) {
                const content = section.querySelector('.collapsible-content');
                if (content) content.classList.toggle('hidden');
            }
            event.currentTarget.classList.toggle('rotate-180');
        });
    });

    // 2. Логіка завантаження JSON (ЛР5)

    // Функція рендеру
    function renderJobExperience(data) {
        const container = document.getElementById('job-experience-container');
        if (!container) return;

        container.innerHTML = data.map(job => `
            <div class="job-entry mb-4">
                <div class="row">
                    <div class="col-md-4">
                        <p class="small mb-0">${job.company}</p>
                        <p class="small text-main-color">${job.period}</p>
                    </div>
                    <div class="col-md-8">
                        <h6 class="fw-bold">${job.title}</h6>
                        <p class="small">${job.description}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // AJAX запит
    fetch('data.json') // Gulp скопіював його в корінь dist, тому шлях просто 'data.json'
        .then(response => {
            if (!response.ok) throw new Error('Помилка мережі');
            return response.json();
        })
        .then(data => {
            // Вставка імені
            const nameEl = document.getElementById('personName');
            if (nameEl && data.personalData) {
                nameEl.textContent = `${data.personalData.firstName} ${data.personalData.lastName}`;
            }
            // Вставка робіт
            if (data.jobExperience) {
                renderJobExperience(data.jobExperience);
            }
        })
        .catch(error => {
            console.error('Error loading JSON:', error);
            const container = document.getElementById('job-experience-container');
            if (container) container.innerHTML = '<p style="color:red">Error loading data.</p>';
        });
});