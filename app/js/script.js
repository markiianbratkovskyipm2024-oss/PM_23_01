/**
 * Лабораторна робота 4
 * Виконання завдань з маніпуляції DOM
 */

// Весь код виконується після завантаження DOM
document.addEventListener('DOMContentLoaded', () => {

    // --- Завдання 1: Встановлення імені користувача ---
    // (Припускаємо, що в index.html h1 має id="personName")
    const fullName = "Robert L. Alvarez";
    const nameElement = document.getElementById('personName');

    if (nameElement) {
        // Встановлюємо текстовий вміст, як вимагає завдання
        nameElement.textContent = fullName;
    } else {
        console.warn('Елемент з id="personName" не знайдено для Завдання 1.');
    }

    // --- Завдання 2: Перемикачі видимості (Toggle) ---
    // Знаходимо всі іконки-перемикачі
    const togglers = document.querySelectorAll('.content-toggler');

    togglers.forEach(toggler => {
        toggler.addEventListener('click', (event) => {
            const clickedToggler = event.currentTarget;

            // 1. Знаходимо батьківський блок (секцію)
            // .closest() знаходить найближчого предка, що відповідає селектору
            const section = clickedToggler.closest('section, .dark-section, .p-4');

            if (section) {
                // 2. Знаходимо в ньому блок з контентом
                const content = section.querySelector('.collapsible-content');

                if (content) {
                    // Перемикаємо клас 'hidden' для приховування/показу
                    content.classList.toggle('hidden');
                }
            }

            // 3. Перемикаємо клас 'rotate-180' на самій стрілці
            clickedToggler.classList.toggle('rotate-180');
        });
    });

    // --- Завдання 3: Динамічна генерація контенту ---

    // 1. Оголошуємо масив даних (Досвід роботи)
    const jobExperienceData = [
        {
            company: 'Creative Agency . Chicago',
            period: '2020-Present',
            title: 'SENIOR WEB DESIGNER',
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
        },
        {
            company: 'Creative Market . United Kingdom',
            period: '2015-2020',
            title: 'GRAPHIC DESIGNER',
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
        },
        {
            company: 'Marketing Agency . United Kingdom',
            period: '2013-2015',
            title: 'MARKETING MANAGER',
            description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
        }
    ];

    // 2. Функція для генерації розмітки
    function renderJobExperience(data) {
        const container = document.getElementById('job-experience-container');

        // Охоронець (якщо контейнер не знайдено)
        if (!container) {
            console.error('Контейнер "job-experience-container" не знайдено для Завдання 3.');
            return;
        }

        // 3. Очищення контейнера
        container.innerHTML = '';

        // 4. Генерація та вставка нової розмітки
        // Використовуємо .map() для трансформації даних в HTML і .join() для об'єднання
        const markup = data.map(job => `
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

        container.innerHTML = markup;
    }

    // 5. Виклик функції
    renderJobExperience(jobExperienceData);

});