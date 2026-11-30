    // 1. dark mode
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateButtonIcon(savedTheme);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let currentTheme = htmlElement.getAttribute('data-theme');
            
            if (currentTheme === 'dark') {
                htmlElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                updateButtonIcon('light');
            } else {
                htmlElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                updateButtonIcon('dark');
            }
        });
    }

    function updateButtonIcon(theme) {
        if (themeToggleBtn) {
            themeToggleBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
        }
    }
});
    // 2. Karuselis
    const carousels = document.querySelectorAll('.mini-carousel');

    carousels.forEach((carousel) => {
        const images = carousel.querySelectorAll('.carousel-img');
        const prevBtn = carousel.querySelector('.prev-slide');
        const nextBtn = carousel.querySelector('.next-slide');
        let currentIndex = 0;

        const dotsContainer = document.createElement('div');
        dotsContainer.classList.add('carousel-dots');
        const dots = [];

        images.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Attēls ${i + 1}`);
            
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel(currentIndex);
            });

            dotsContainer.appendChild(dot);
            dots.push(dot);
        });

        carousel.appendChild(dotsContainer);

        function updateCarousel(index) {
            images.forEach((img, i) => {
                img.classList.toggle('active', i === index);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + images.length) % images.length;
                updateCarousel(currentIndex);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % images.length;
                updateCarousel(currentIndex);
            });
        }
    });
    // 3. Celojuma konfigurators
    const flightSelect = document.getElementById('flightClass');
    const hotelSelect = document.getElementById('hotelTier');
    const travelersInput = document.getElementById('travelersCount');
    const extraCheckboxes = document.querySelectorAll('.calc-extra');
    const totalPriceEl = document.getElementById('totalPrice');
    const breakdownEl = document.getElementById('priceBreakdown');

    function updateTripCalculator() {
        if (!flightSelect || !hotelSelect) return;

        const flightPrice = Number(flightSelect.value);
        const hotelPerNight = Number(hotelSelect.value);
        const travelers = Math.max(1, Number(travelersInput.value) || 1);
        const nights =  14;

        let extrasPerPerson = 0;
        extraCheckboxes.forEach((box) => {
            if (box.checked) {
                extrasPerPerson += Number(box.value);
            }
        });

        const total = (flightPrice + extrasPerPerson) * travelers + (hotelPerNight * nights * travelers);

        totalPriceEl.textContent = total.toLocaleString('lv-LV');
        breakdownEl.textContent = `${travelers} ${travelers === 1 ? 'persona' : 'personas'} · ${nights} naktis`;
    }

    [flightSelect, hotelSelect, travelersInput].forEach((el) => {
        if (el) el.addEventListener('input', updateTripCalculator);
    });

    extraCheckboxes.forEach((box) => {
        box.addEventListener('change', updateTripCalculator);
    });

    updateTripCalculator();