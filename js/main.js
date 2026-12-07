/* global $ */
$(function () {
    // 1. Бургер-меню: методи on() та toggleClass()
    const $burgerBtn = $('#burger-btn');
    const $mainMenu = $('#main-menu');

    $burgerBtn.on('click', function () {
        $mainMenu.toggleClass('show');
    });

    $mainMenu.find('.menu-link').on('click', function () {
        $mainMenu.removeClass('show');
    });

    // 2. Перемикач теми (синхронізація в межах сесії)
    const $html = $('html');
    const $themeToggleBtn = $('#theme-toggle');

    const savedTheme = sessionStorage.getItem('site_theme') || 'dark';
    $html.attr('data-theme', savedTheme);

    $themeToggleBtn.on('click', function () {
        const currentTheme = $html.attr('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        $html.attr('data-theme', newTheme);
        sessionStorage.setItem('site_theme', newTheme);
    });

    // noinspection SpellCheckingInspection
    // Словник локалізації (UA / EN)
    const translations = {
        uk: {
            menu_btn: "Меню",
            nav_specialties: "СПЕЦІАЛЬНОСТІ",
            nav_curriculum: "ОСВІТНЯ ПРОГРАМА",
            nav_science: "НАУКА",
            nav_news: "НОВИНИ",
            nav_admission: "ВСТУП 2025",
            nav_grid: "GRID LAYOUT",
            banner_title: "Створюй майбутнє. Тут і зараз!",
            banner_desc: "Вибери не просто освіту — обери шлях до свого технологічного майбутнього! Кафедра ІКТ ХАІ — це місце, де ідеї стають реальністю, а знання відкривають двері до кар’єри мрії. Почни свій шлях вже сьогодні!",
            banner_btn: "ХОЧУ ПОСТУПИТИ",
            specialties_title: "Наші спеціальності",
            specialties_desc: "Ми спеціалізуємось на підготовці фахівців в області мережевих, програмних та інформаційних технологій за двома ключовими напрямками:",
            spec_126: "«Інформаційні системи й технології»",
            spec_172: "«Електронні комунікації та радіотехніка»",
            curriculum_title: "Освітня програма спеціальності «Інжиніринг і програмування інфокомунікаційних систем»",
            curriculum_year: "1 Курс",
            th_sem1: "1 семестр",
            th_credits1: "Кредити",
            th_sem2: "2 семестр",
            th_credits2: "Кредити",
            course_1: "Мовні компетентності (іноземна мова)",
            course_2: "Іноземна мова",
            course_3: "Українські студії",
            course_4: "«Формування системного наукового світогляду» (за вибором)",
            course_5: "Правова компетентність (на вибір)",
            course_6: "Основи теорії кіл",
            course_7: "Вища математика",
            course_8: "Дискретна математика",
            course_9: "Фізика",
            course_10: "Основи інфокомунікацій",
            course_11: "Алгоритми й структури даних",
            course_12: "Програмування на Python",
            course_13: "Навчальна практика",
            curr_desc_1: "Перший предмет \"Основи інфокомунікацій\" розповість про цілі навчання освітньої програми, сучасні тенденції в інфокомунікаціях, інформаційних технологіях та перспективи вашого розвитку. Як і в усьому ХАІ, студент формує свою власну навчальну траєкторію вже на 1 курсі за допомогою дисциплін за вибором: \"Іноземна мова\", \"Українські студії\", \"Гуманітарна або економічна дисципліна за вибором\", \"Правова компетентність за вибором\". Вони розвивають так звані \"м'які навички\" (Soft Skills) і полегшують подальше навчання.",
            curr_desc_2: "Фундаментальні курси \"Вища математика\", \"Дискретна математика\", \"Фізика\" формують основу для вивчення прикладних дисциплін. \"Основи теорії кіл\" знайомлять з апаратною електронікою. В \"Основах програмування\" фундаментально вивчається мова Python, IDE та Git. Курс \"Алгоритми й структури даних\" розвиває інженерне мислення, а \"Навчальна практика\" присвячена операційним системам сімейства Linux.",
            numbers_title: "Якщо в числах",
            stat_1: "Досвідчених викладачів",
            stat_2: "Навчальних дисциплін",
            stat_3: "Талановитих випускників",
            stat_4: "Унікального досвіду",
            feedback_text: "\"Освіта на кафедрі ІКТ дає не лише сучасну технічну базу, але й гнучкість мислення, необхідну для роботи у провідних міжнародних IT-компаніях.\"",
            feedback_author: "Олексій Коваленко",
            feedback_role: "Senior Network Engineer, EPAM Systems",
            audio_title: "Аудіовідгук випускника кафедри:",
            science_title: "Наука та інновації",
            science_subtitle: "Від аудиторії — до реального проєкту.",
            science_desc: "Наші студенти не просто вивчають теорію — вони беруть участь у реальних проєктах, розробляють ІТ-рішення, створюють стартапи та співпрацюють з компаніями-партнерами. На кафедрі діють наукові лабораторії та ініціативи, де кожен знаходить свій вектор розвитку.",
            science_btn: "ДІЗНАТИСЬ БІЛЬШЕ",
            partners_title: "Нам довіряють",
            admission_title: "Вступ 2025",
            form_name: "Ваше ім'я та прізвище",
            form_phone: "Контактний телефон",
            form_email: "Електронна пошта",
            form_city: "Місто / село",
            form_math: "Бал НМТ: Математика",
            form_ua: "Бал НМТ: Українська мова",
            form_hist: "Бал НМТ: Історія України",
            form_fourth: "Четвертий предмет з НМТ і бал",
            form_interests: "Які напрями вас найбільше цікавлять?",
            form_btn: "НАДІСЛАТИ ЗАЯВКУ",
            ph_name: "Введіть відповідь",
            ph_city: "Введіть ваш населений пункт",
            ph_fourth: "Наприклад: Англійська мова — 185",
            ph_interests: "Опишіть ваші інтереси у сфері IT...",
            news_title: "Новини",
            news_item_1: "Відбулась зустріч студентів факультету радіоелектроніки та інфокомунікацій з представниками провідних IT-компаній регіону.",
            news_date_1: "07 січня 2026",
            news_item_2: "Студенти кафедри ІКТ здобули призові місця на всеукраїнському хакатоні з мережевої безпеки та хмарних технологій.",
            news_date_2: "14 лютого 2026",
            news_item_3: "Відкрито набір на безоплатні підготовчі курси з програмування на Python та DevOps-практик для абітурієнтів ХАІ.",
            news_date_3: "03 березня 2026",
            news_item_4: "Кафедра №504 оновила лабораторну базу сучасним мережевим обладнанням та серверами для практичних занять.",
            news_date_4: "25 березня 2026",
            news_item_5: "Запрошуємо на День відкритих дверей кафедри інформаційно-комунікаційних технологій в онлайн та офлайн форматах.",
            news_date_5: "12 квітня 2026",
            news_btn: "БІЛЬШЕ НОВИН",
            grid_hero_title: "CSS Grid Layout",
            grid_hero_desc: "Двовимірна сіткова система компонування елементів на сторінці кафедри ІКТ ХАІ.",
            grid_main_title: "Основна частина сторінки",
            grid_main_desc: "CSS Grid дозволяє одночасно керувати рядками та колонками макета. У цьому блоці продемонстровано розподіл основного контенту та бічної колонки, а також адаптивну галерею зображень.",
            grid_gallery_title: "Галерея зображень",
            gal_1: "Навчання та практика",
            gal_2: "Наукові дослідження",
            gal_3: "Айдентика кафедри №504",
            gal_4: "IT-партнери ХАІ",
            grid_side_title: "Навігація та розділи",
            grid_side_desc: "Швидкий перехід до ключових секцій сайту кафедри:",
            side_home: "← На головну сторінку",
            side_spec: "Спеціальності 126 та 172",
            side_curr: "Освітня програма 1 курсу",
            side_sci: "Наука та інновації",
            side_adm: "Подати заявку на вступ",
            side_badge_title: "Кафедра ІКТ №504",
            side_badge_sub: "НАУ ім. М.Є. Жуковського «ХАІ»",
            footer_addr: "61070, Харківська область, Харків, вул. Вадима Манька, 17<br>НАУ ім. М.Є. Жуковського \"ХАІ\"<br>Кафедра інформаційно-комунікаційних технологій №504"
        },
        en: {
            menu_btn: "Menu",
            nav_specialties: "SPECIALTIES",
            nav_curriculum: "CURRICULUM",
            nav_science: "SCIENCE",
            nav_news: "NEWS",
            nav_admission: "ADMISSION 2025",
            nav_grid: "GRID LAYOUT",
            banner_title: "Shape the Future. Here and Now!",
            banner_desc: "Choose more than just an education — choose the pathway to your tech future! The Department of ICT at KhAI is where ideas become reality and knowledge opens doors to your dream career. Start today!",
            banner_btn: "APPLY NOW",
            specialties_title: "Our Specialties",
            specialties_desc: "We specialize in training experts in networking, software engineering, and information technologies in two key fields:",
            spec_126: "«Information Systems and Technologies»",
            spec_172: "«Electronic Communications and Radio Engineering»",
            curriculum_title: "Curriculum for Specialty «Engineering and Software of Infocommunication Systems»",
            curriculum_year: "Year 1",
            th_sem1: "Semester 1",
            th_credits1: "Credits",
            th_sem2: "Semester 2",
            th_credits2: "Credits",
            course_1: "Language Competences (Foreign Language)",
            course_2: "Foreign Language",
            course_3: "Ukrainian Studies",
            course_4: "Formation of Scientific Worldview (Elective)",
            course_5: "Legal Competence (Elective)",
            course_6: "Circuit Theory Fundamentals",
            course_7: "Higher Mathematics",
            course_8: "Discrete Mathematics",
            course_9: "Physics",
            course_10: "Fundamentals of Infocommunications",
            course_11: "Algorithms and Data Structures",
            course_12: "Python Programming",
            course_13: "Practical Training",
            curr_desc_1: "The course \"Fundamentals of Infocommunications\" introduces educational goals, modern ICT trends, and future career prospects. Students shape their individual educational paths from Year 1 through elective courses, developing essential soft skills.",
            curr_desc_2: "Fundamental courses in Higher Mathematics, Discrete Mathematics, and Physics build the engineering basis. Python is studied in depth along with Git and modern IDEs. Linux training prepares students for building real-world enterprise infrastructure.",
            numbers_title: "Key Figures",
            stat_1: "Experienced Lecturers",
            stat_2: "Academic Courses",
            stat_3: "Successful Alumni",
            stat_4: "Unique Experience",
            feedback_text: "\"Education at the Department of ICT provides not only modern technical background, but also the flexibility of thought required in top international IT enterprises.\"",
            feedback_author: "Oleksii Kovalenko",
            feedback_role: "Senior Network Engineer, EPAM Systems",
            audio_title: "Graduate Audio Feedback:",
            science_title: "Science and Innovations",
            science_subtitle: "From classroom to real-world projects.",
            science_desc: "Our students take part in real projects, build IT solutions, launch startups, and collaborate with tech partners. Department research labs provide a launchpad for professional growth.",
            science_btn: "LEARN MORE",
            partners_title: "Trusted by",
            admission_title: "Admission 2025",
            form_name: "Your Full Name",
            form_phone: "Contact Phone",
            form_email: "Email Address",
            form_city: "City / Town",
            form_math: "NMT Score: Mathematics",
            form_ua: "NMT Score: Ukrainian Language",
            form_hist: "NMT Score: History of Ukraine",
            form_fourth: "Fourth Subject & Score",
            form_interests: "Which IT fields interest you the most?",
            form_btn: "SUBMIT APPLICATION",
            ph_name: "Enter your full name",
            ph_city: "Enter your city or town",
            ph_fourth: "For example: English — 185",
            ph_interests: "Describe your interests in IT...",
            news_title: "News",
            news_item_1: "Meeting between students of the Radio Electronics and Infocommunications faculty and leading IT industry leaders.",
            news_date_1: "07 January 2026",
            news_item_2: "Students of the ICT Department won prizes at the national hackathon on network security and cloud technologies.",
            news_date_2: "14 February 2026",
            news_item_3: "Enrollment is open for free preparatory courses in Python programming and DevOps practices for KhAI applicants.",
            news_date_3: "03 March 2026",
            news_item_4: "Department №504 upgraded its laboratories with modern networking hardware and servers for practical training.",
            news_date_4: "25 March 2026",
            news_item_5: "Join the Open Day of the Department of Information and Communication Technologies in online and offline formats.",
            news_date_5: "12 April 2026",
            news_btn: "MORE NEWS",
            grid_hero_title: "CSS Grid Layout",
            grid_hero_desc: "Two-dimensional grid-based layout system on the Department of ICT KhAI website.",
            grid_main_title: "Main Page Content",
            grid_main_desc: "CSS Grid allows simultaneous control over rows and columns of the layout. This block demonstrates the distribution of main content and sidebar, as well as a responsive image gallery.",
            grid_gallery_title: "Image Gallery",
            gal_1: "Education & Practice",
            gal_2: "Scientific Research",
            gal_3: "Department №504 Identity",
            gal_4: "KhAI IT Partners",
            grid_side_title: "Navigation & Sections",
            grid_side_desc: "Quick navigation to key sections of the department website:",
            side_home: "← Back to Home Page",
            side_spec: "Specialties 126 and 172",
            side_curr: "Year 1 Curriculum",
            side_sci: "Science and Innovations",
            side_adm: "Submit Admission Application",
            side_badge_title: "Department of ICT №504",
            side_badge_sub: "National Aerospace University \"KhAI\"",
            footer_addr: "61070, Kharkiv Oblast, Kharkiv, Vadym Manko St., 17<br>National Aerospace University \"KhAI\"<br>Department of Information and Communication Technologies №504"
        }
    };

    // 3. Мовний перемикач: методи on(), removeClass(), addClass()
    const $langSwitchBox = $('#lang-toggle-btn');
    const $uaLabel = $('.lang-label.ua');
    const $enLabel = $('.lang-label.en');

    let currentLang = sessionStorage.getItem('site_lang') || 'uk';
    applyLanguage(currentLang);

    $uaLabel.on('click', function (e) {
        e.stopPropagation();
        $enLabel.removeClass('is-active active');
        $uaLabel.addClass('is-active active');
        currentLang = 'uk';
        sessionStorage.setItem('site_lang', currentLang);
        applyLanguage(currentLang);
    });

    $enLabel.on('click', function (e) {
        e.stopPropagation();
        $uaLabel.removeClass('is-active active');
        $enLabel.addClass('is-active active');
        currentLang = 'en';
        sessionStorage.setItem('site_lang', currentLang);
        applyLanguage(currentLang);
    });

    $langSwitchBox.on('click', function () {
        if (currentLang === 'uk') {
            $uaLabel.removeClass('is-active active');
            $enLabel.addClass('is-active active');
            currentLang = 'en';
        } else {
            $enLabel.removeClass('is-active active');
            $uaLabel.addClass('is-active active');
            currentLang = 'uk';
        }
        sessionStorage.setItem('site_lang', currentLang);
        applyLanguage(currentLang);
    });

    function applyLanguage(lang) {
        $html.attr('lang', lang);

        if (lang === 'uk') {
            $langSwitchBox.removeClass('is-en');
            $enLabel.removeClass('is-active active');
            $uaLabel.addClass('is-active active');
        } else {
            $langSwitchBox.addClass('is-en');
            $uaLabel.removeClass('is-active active');
            $enLabel.addClass('is-active active');
        }

        $('[data-i18n]').each(function () {
            const key = $(this).attr('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (translations[lang][key].includes('<br>')) {
                    $(this).html(translations[lang][key]);
                } else {
                    $(this).text(translations[lang][key]);
                }
            }
        });

        $('[data-i18n-placeholder]').each(function () {
            const key = $(this).attr('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                $(this).attr('placeholder', translations[lang][key]);
            }
        });
    }

    // 4. Ініціалізація каруселі Slick Slider у секції #news
    const $slickElement = $('#news .news-cards');
    if ($slickElement.length) {
        // noinspection JSUnresolvedReference
        $slickElement.not('.slick-initialized').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: true,
            speed: 500,
            dots: true,
            arrows: true,
            autoplay: true,
            autoplaySpeed: 3500,
            centerMode: true,
            centerPadding: '0',
            cssEase: 'ease-in-out',
            prevArrow: "<button type='button' class='slick-prev pull-left' aria-label='Previous arrow'>&#10094;</button>",
            nextArrow: "<button type='button' class='slick-next pull-right' aria-label='Next arrow'>&#10095;</button>",
            responsive: [
                {
                    breakpoint: 1200,
                    settings: { slidesToShow: 3 }
                },
                {
                    breakpoint: 992,
                    settings: { slidesToShow: 2 }
                },
                {
                    breakpoint: 576,
                    settings: { slidesToShow: 1 }
                }
            ]
        });
    }
});