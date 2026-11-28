(function() {
    'use strict';

    /* ============ ПЕРЕВОДЫ ============ */
    const translations = {
        ru: {
            nav_about: 'О нас', nav_services: 'Услуги', nav_prices: 'Цены', nav_process: 'Как работаем', nav_contact: 'Контакты',
            hero_title: 'Автосервис <span>RED LINE</span>',
            hero_sub: 'Полный цикл ремонта и обслуживания автомобилей: от планового ТО до капитального ремонта двигателя. Работаем с 2012 года.',
            hero_cta: 'Записаться онлайн',
            about_title: 'О нашем <span>сервисе</span>',
            about_text1: 'RED LINE — это современный автосервис с собственным цехом, диагностическим оборудованием и складом оригинальных запчастей. Мы обслуживаем легковые автомобили всех марок — от бюджетных седанов до премиальных внедорожников.',
            about_text2: 'В штате работают 25 сертифицированных мастеров с опытом от 5 лет. Каждый ремонт сопровождается гарантией и подробным отчётом о выполненных работах. Мы не навязываем лишних услуг — только то, что действительно нужно вашему автомобилю.',
            services_title: 'Чем мы <span>занимаемся</span>',
            s1_t: 'Компьютерная диагностика', s1_d: 'Считывание и расшифровка ошибок всех электронных блоков, проверка датчиков, анализ работы двигателя и трансмиссии на стенде.',
            s2_t: 'Техническое обслуживание', s2_d: 'Замена моторного масла, воздушных и салонных фильтров, свечей, тормозных колодок и жидкостей по регламенту производителя.',
            s3_t: 'Ремонт двигателя', s3_d: 'Капитальный и текущий ремонт ДВС, замена ремня/цепи ГРМ, регулировка клапанов, устранение течей и посторонних шумов.',
            s4_t: 'Шиномонтаж и развал', s4_d: 'Сезонная смена шин, балансировка колёс, ремонт проколов, а также регулировка развала-схождения на 3D-стенде.',
            s5_t: 'Кузовной ремонт', s5_d: 'Рихтовка, покраска в камере, восстановление геометрии кузова после ДТП, полировка и антикоррозийная обработка.',
            s6_t: 'Электрика и электроника', s6_d: 'Ремонт проводки, замена генераторов и стартеров, установка сигнализаций, камер и мультимедийных систем.',
            prices_title: 'Цены на <span>работы</span>',
            pr1_t: 'Компьютерная диагностика', pr1_d: 'Подключение сканера к OBD-разъёму, считывание ошибок всех блоков, проверка датчиков.',
            pr2_t: 'Плановое ТО', pr2_d: 'Замена масла, фильтров, свечей и проверка уровней жидкостей по регламенту.',
            pr3_t: 'Ремонт двигателя', pr3_d: 'Текущий и капитальный ремонт ДВС, замена ГРМ, регулировка клапанов.',
            pr4_t: 'Шиномонтаж и развал', pr4_d: 'Смена шин, балансировка, ремонт проколов и развал-схождение на 3D-стенде.',
            pr5_t: 'Кузовной ремонт', pr5_d: 'Рихтовка, покраска в камере, восстановление геометрии после ДТП, полировка.',
            pr6_t: 'Электрика и электроника', pr6_d: 'Ремонт проводки, замена генератора и стартера, установка сигнализаций и камер.',
            from: 'от',
            process_title: 'Как мы <span>работаем</span>',
            p1_t: 'Заявка', p1_d: 'Оставляете заявку на сайте или звоните. Мы уточняем характер проблемы и подбираем удобное время.',
            p2_t: 'Диагностика', p2_d: 'Мастер проводит осмотр и компьютерную диагностику, после чего согласовывает с вами смету и сроки.',
            p3_t: 'Ремонт', p3_d: 'Выполняем работы в собственном цехе на профессиональном оборудовании с оригинальными запчастями.',
            p4_t: 'Гарантия', p4_d: 'Выдаём гарантийный талон и отчёт о работах. При необходимости — бесплатная повторная диагностика.',
            stat1: 'лет опыта', stat2: 'довольных клиентов', stat3: 'мастеров', stat4: '% гарантия',
            map_title: 'Мы на <span>карте</span>',
            contact_title: 'Свяжитесь <span>с нами</span>',
            ph_name: 'Ваше имя', ph_phone: 'Телефон', ph_msg: 'Опишите проблему',
            form_btn: 'Отправить заявку',
            form_sending: 'Отправка…',
            form_ok: 'Заявка отправлена! Мы свяжемся с вами.',
            form_err: 'Ошибка отправки. Попробуйте ещё раз.',
            footer: '© 2024 Автосервис RED LINE. Все права защищены.',
            langBtn: 'RU'
        },
        en: {
            nav_about: 'About', nav_services: 'Services', nav_prices: 'Prices', nav_process: 'Process', nav_contact: 'Contacts',
            hero_title: 'Car Service <span>RED LINE</span>',
            hero_sub: 'Full-cycle car repair and maintenance: from scheduled service to major engine overhaul. Working since 2012.',
            hero_cta: 'Book online',
            about_title: 'About <span>our service</span>',
            about_text1: 'RED LINE is a modern car service with its own workshop, diagnostic equipment and a stock of original spare parts. We service passenger cars of all brands — from budget sedans to premium SUVs.',
            about_text2: 'Our team includes 25 certified technicians with 5+ years of experience. Every repair comes with a warranty and a detailed report. We never push unnecessary services — only what your car really needs.',
            services_title: 'What we <span>do</span>',
            s1_t: 'Computer diagnostics', s1_d: 'Reading and decoding errors from all electronic units, sensor checks, engine and transmission analysis on a test bench.',
            s2_t: 'Scheduled maintenance', s2_d: 'Engine oil, air and cabin filter, spark plug, brake pad and fluid replacement according to the manufacturer schedule.',
            s3_t: 'Engine repair', s3_d: 'Major and minor engine repairs, timing belt/chain replacement, valve adjustment, leak and noise elimination.',
            s4_t: 'Tire service & alignment', s4_d: 'Seasonal tire changes, wheel balancing, puncture repair and 3D wheel alignment.',
            s5_t: 'Body repair', s5_d: 'Dent removal, oven painting, body geometry restoration after accidents, polishing and anti-corrosion treatment.',
            s6_t: 'Electrical & electronics', s6_d: 'Wiring repair, alternator and starter replacement, alarm, camera and multimedia system installation.',
            prices_title: 'Our <span>prices</span>',
            pr1_t: 'Computer diagnostics', pr1_d: 'Connecting a scanner to the OBD port, reading errors from all units, checking sensors.',
            pr2_t: 'Scheduled service', pr2_d: 'Oil, filter, spark plug replacement and fluid level checks according to schedule.',
            pr3_t: 'Engine repair', pr3_d: 'Major and minor engine repairs, timing belt replacement, valve adjustment.',
            pr4_t: 'Tire service & alignment', pr4_d: 'Tire changes, balancing, puncture repair and 3D wheel alignment.',
            pr5_t: 'Body repair', pr5_d: 'Dent removal, oven painting, geometry restoration after accidents, polishing.',
            pr6_t: 'Electrical & electronics', pr6_d: 'Wiring repair, alternator and starter replacement, alarm and camera installation.',
            from: 'from',
            process_title: 'How we <span>work</span>',
            p1_t: 'Request', p1_d: 'Leave a request on the website or call us. We clarify the issue and pick a convenient time.',
            p2_t: 'Diagnostics', p2_d: 'A technician inspects the car and runs computer diagnostics, then agrees on the estimate and timeline with you.',
            p3_t: 'Repair', p3_d: 'We perform the work in our own workshop using professional equipment and original spare parts.',
            p4_t: 'Warranty', p4_d: 'We issue a warranty card and a report. If needed — free follow-up diagnostics.',
            stat1: 'years of experience', stat2: 'happy clients', stat3: 'technicians', stat4: '% warranty',
            map_title: 'Find <span>us</span>',
            contact_title: 'Contact <span>us</span>',
            ph_name: 'Your name', ph_phone: 'Phone', ph_msg: 'Describe the problem',
            form_btn: 'Send request',
            form_sending: 'Sending…',
            form_ok: 'Request sent! We will contact you.',
            form_err: 'Sending failed. Please try again.',
            footer: '© 2024 RED LINE Car Service. All rights reserved.',
            langBtn: 'EN'
        }
    };

    let currentLang = 'ru';
    const langBtn = document.getElementById('langBtn');
    const langText = document.getElementById('langIcon');
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = document.getElementById('themeIcon');

    function applyLanguage(lang) {
        currentLang = lang;
        const dict = translations[lang];
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            if (dict[key] !== undefined) el.placeholder = dict[key];
        });
        if (langText) langText.textContent = dict.langBtn;
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'ru' ? 'en' : 'ru');
        });
    }

    /* ============ ТЕМА (только иконка) ============ */
    const sunIcon = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    const moonIcon = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';

    let currentTheme = 'dark';

    function applyTheme(theme) {
        currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        if (themeIcon) themeIcon.innerHTML = (theme === 'dark') ? sunIcon : moonIcon;
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    /* ============ ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ ============ */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.classList.contains('stat')) {
                    animateCounter(entry.target.querySelector('.stat-num'));
                }
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.section-title, .service-card, .price-card, .reveal, .contact-form, .process-step').forEach(el => {
        observer.observe(el);
    });

    document.querySelectorAll('.service-card, .price-card').forEach((card, i) => {
        card.style.transitionDelay = (i * 0.08) + 's';
    });

    /* ============ СЧЁТЧИКИ ============ */
    function animateCounter(el) {
        if (!el || el.dataset.done) return;
        el.dataset.done = 'true';
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1800;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString('ru-RU');
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString('ru-RU');
        }
        requestAnimationFrame(tick);
    }

    /* ============ КНОПКА ВВЕРХ ============ */
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            scrollTopBtn.classList.toggle('show', window.scrollY > 500);
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ============ ФОРМА + ОТПРАВКА НА СЕРВЕР ============ */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const API_URL = '/api/contact';

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const dict = translations[currentLang];
            const btn = contactForm.querySelector('button');
            const original = btn.textContent;

            const data = {
                name: contactForm.name.value.trim(),
                phone: contactForm.phone.value.trim(),
                message: contactForm.message.value.trim()
            };

            if (!data.name || !data.phone) {
                if (formStatus) {
                    formStatus.textContent = currentLang === 'ru'
                        ? 'Заполните имя и телефон.'
                        : 'Please fill in name and phone.';
                    formStatus.className = 'form-status err';
                }
                return;
            }

            btn.disabled = true;
            btn.textContent = dict.form_sending;
            if (formStatus) { formStatus.textContent = ''; formStatus.className = 'form-status'; }

            try {
                const res = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...data, lang: currentLang, ts: new Date().toISOString() })
                });
                if (!res.ok) throw new Error('HTTP ' + res.status);

                if (formStatus) {
                    formStatus.textContent = dict.form_ok;
                    formStatus.className = 'form-status ok';
                }
                btn.style.background = '#2e7d32';
                contactForm.reset();
                setTimeout(() => {
                    btn.textContent = original;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 2200);
            } catch (err) {
                console.error(err);
                if (formStatus) {
                    formStatus.textContent = dict.form_err;
                    formStatus.className = 'form-status err';
                }
                btn.textContent = original;
                btn.disabled = false;
            }
        });
    }

    /* ============ ПЛАВНЫЙ СКРОЛЛ ============ */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ============ ИНИЦИАЛИЗАЦИЯ ============ */
    applyTheme('dark');
    applyLanguage('ru');
})();