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
        const travelers = Math.min(25, Math.max(1, Math.ceil(Number(travelersInput.value)) || 1));
        const nights =  13;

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
    
    if (travelersInput) {
        travelersInput.addEventListener('change', () => {
            travelersInput.value = Math.min(25, Math.max(1, Math.ceil(Number(travelersInput.value)) || 1));
        });
    }

    updateTripCalculator();
    // 4. Formas validation
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const comment = document.getElementById('comment');
        const successBanner = document.getElementById('formSuccess');

        function setError(input, errorId, message) {
            const errorEl = document.getElementById(errorId);
            if (message) {
                input.classList.add('invalid');
                errorEl.textContent = message;
            } else {
                input.classList.remove('invalid');
                errorEl.textContent = '';
            }
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            successBanner.style.display = 'none';

            // 1. Vārds (vismaz 2 burti, tikai burti un defise)
            const nameRegex = /^[a-zA-ZāčēģīķļņšūžĀČĒĢĪĶĻŅŠŪŽ\s-]{2,}$/;
            if (!nameRegex.test(firstName.value.trim())) {
                setError(firstName, 'firstNameError', 'Ievadi derīgu vārdu (vismaz 2 burti).');
                isValid = false;
            } else {
                setError(firstName, 'firstNameError', '');
            }

            // 2. Uzvārds
            if (!nameRegex.test(lastName.value.trim())) {
                setError(lastName, 'lastNameError', 'Ievadi derīgu uzvārdu (vismaz 2 burti).');
                isValid = false;
            } else {
                setError(lastName, 'lastNameError', '');
            }

            // 3. E-pasts
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                setError(email, 'emailError', 'Ievadi korektu e-pasta adresi.');
                isValid = false;
            } else {
                setError(email, 'emailError', '');
            }

            // 4. Telefona numurs (atļauj +, atstarpes un 8 līdz 15 ciparus)
            const phoneDigits = phone.value.replace(/[\s+-]/g, '');
            if (!/^\d{8,15}$/.test(phoneDigits)) {
                setError(phone, 'phoneError', 'Ievadi derīgu telefona numuru (8–15 cipari).');
                isValid = false;
            } else {
                setError(phone, 'phoneError', '');
            }

            // 5. Komentārs (vismaz 10 simboli)
            if (comment.value.trim().length < 10) {
                setError(comment, 'commentError', 'Komentāram jābūt vismaz 10 simbolus garam.');
                isValid = false;
            } else {
                setError(comment, 'commentError', '');
            }

            if (isValid) {
                successBanner.style.display = 'block';
                contactForm.reset();
            }
        });
    }