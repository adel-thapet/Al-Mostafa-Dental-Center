// ================= 1. DARK / LIGHT MODE TOGGLE =================
const themeToggleBtn = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('clinicTheme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('clinicTheme', newTheme);
    });
}

// ================= 2. TRANSLATIONS DICTIONARY =================
const translations = {
    ar: {
        mapTag: "موقعنا على الخريطة",
        mapTitle: "تشرفنا زيارتكم في مركز المصطفى الطبي",
        openDirections: "فتح الاتجاهات في خرائط جوجل",
        clinicName: "مركز المصطفى الطبي",
        brandSub: "د. هادي مصطفى الشماع",
        navHome: "الرئيسية",
        navServices: "خدماتنا",
        navAbout: "عن الدكتور",
        navResults: "نتائج الحالات",
        navReviews: "آراء المرضى",
        navContact: "اتصل بنا",
        bookBtn: "احجز موعدك",
        heroBadge: "رعاية متكاملة لابتسامتك",
        heroTitle: "ابتسامة صحية ومشرقة بأحدث تقنيات طب الأسنان",
        heroDesc: "مع د. هادي مصطفى الشماع — أخصائي طب وجراحة الفم والأسنان. رعاية متكاملة وبدون ألم مع أعلى معايير التعقيم والجودة.",
        scheduleVisit: "احجز كشفك الآن",
        trustText: "ثقة أكثر من +1,500 مريض في مركز المصطفى الطبي",
        sterilizationTitle: "تعقيم 100%",
        sterilizationSub: "بأحدث الأجهزة العالمية",
        labelName: "الاسم بالكامل",
        labelPhone: "رقم الهاتف",
        labelService: "اختر الخدمة",
        labelDate: "تاريخ الحجز",
        optCheckup: "كشف واستشارة",
        optImplants: "زراعة الأسنان",
        optWhitening: "تبييض الأسنان بالليزر",
        optOrtho: "تقويم الأسنان",
        optRoot: "حشو وعلاج الجذور",
        optKids: "طب أسنان الأطفال",
        confirmBookBtn: "تأكيد الحجز عبر واتساب",
        servicesTitle: "خدماتنا الطبية الشاملة",
        servicesSub: "نقدم مجموعة متكاملة من العلاجات التجميلية والجراحية تحت إشراف د. هادي مصطفى الشماع",
        srv1Title: "زراعة الأسنان",
        srv1Desc: "تعويض الأسنان المفقودة بأحدث الغرسات العالمية لاستعادة الشكل الطبيعي والقدرة على المضغ بثبات تام.",
        srv2Title: "تبييض الأسنان بالليزر",
        srv2Desc: "تفتيح لون الأسنان درجات متعددة في جلسة واحدة بأمان تام وبدون حساسية للحصول على ابتسامة مشرقة.",
        srv3Title: "تقويم الأسنان",
        srv3Desc: "تعديل اصطفاف الأسنان وعلاج مشاكل الإطباق باستخدام التقويم المعدني والشفاف لجميع الأعمار.",
        srv4Title: "حشو وعلاج الجذور",
        srv4Desc: "علاج العصب وحشوات تجميلية بلون الأسنان الطبيعي في جلسة واحدة بأحدث أجهزة قياس الجذور.",
        srv5Title: "التركيبات الثابتة والمتحركة",
        srv5Desc: "تركيبات الزيركون والايماكس عالية الدقة والجمال لحماية الأسنان الضعيفة وتجميل الابتسامة.",
        srv6Title: "طب أسنان الأطفال",
        srv6Desc: "رعاية خاصة ولطيفة لأسنان الأطفال، جلسات الفلورايد الوقائية، وعلاج التسوس بدون خوف أو ألم.",
        aboutTag: "لماذا مركز المصطفى الطبي؟",
        aboutTitle: "خبرة طبية موثوقة واهتمام بأدق التفاصيل",
        aboutDesc: "في مركز المصطفى الطبي بقيادة د. هادي مصطفى الشماع، نضع راحة المريض وسلامته في مقدمة أولوياتنا، من خلال التشخيص الدقيق ووضع خطة علاجية واضحة تناسب كل حالة.",
        feat1: "بروتوكول تعقيم صارم لجميع الأدوات وفق المعايير الدولية.",
        feat2: "أحدث أجهزة الأشعة الرقمية والتشخيص الدقيق بدون ألم.",
        feat3: "متابعة مستمرة مع المريض بعد الجلسات لضمان أفضل نتيجة.",
        feat4: "موقع مميز وسهل الوصول على طريق إدفينا المحمودية - فزارة.",
        stat1: "مريض سعيد",
        stat2: "تعقيم وأمان",
        stat3: "خدمات تخصصية",
        stat4: "تقييم المرضى",
        baTag: "نتائج حقيقية",
        baTitle: "تحول الابتسامة قبل وبعد العلاج",
        baSub: "اسحب المؤشر يميناً ويساراً لمشاهدة الفرق في تجميل وتبييض الأسنان",
        beforeLabel: "قبل",
        afterLabel: "بعد",
        revTag: "آراء مرضانا",
        revTitle: "ماذا يقول مرضانا عن تجربتهم في المركز؟",
        rev1Text: "\"دكتور هادي محترم جداً وشاطر ما شاء الله، عملت حشو عصب وتبييض بدون أي ألم والعيادة نظيفة جداً والتعقيم ممتاز.\"",
        rev1Name: "محمد عبد الرحمن",
        rev2Text: "\"أفضل مركز أسنان في المحمودية وفزارة، الالتزام بالمواعيد ممتاز وتعامل راقي جداً مع الأطفال والكبار.\"",
        rev2Name: "سارة محمود",
        rev3Text: "\"تجربة ممتازة في تركيبات الزيركون، النتيجة طبيعية جداً والدكتور بيشرح كل خطوة قبل ما يبدأ. أنصح بيه بشدة.\"",
        rev3Name: "أحمد السيد",
        revRole: "مريض بالمركز",
        footerDesc: "أخصائي طب وجراحة الفم والأسنان. نسعى دائماً لتقديم أفضل رعاية طبية وتجميلية لأسنانك بأحدث التقنيات.",
        contactHeading: "بيانات التواصل والعنوان",
        clinicAddress: "طريق إدفينا المحمودية، فزارة - بجوار كوبري ساري",
        hoursHeading: "مواعيد العمل",
        workDays: "السبت إلى الخميس: 2:00 ظهراً - 10:00 مساءً",
        fridayOff: "الجمعة: إجازة أسبوعية",
        copyright: "© 2025 مركز المصطفى الطبي - د. هادي مصطفى الشماع. جميع الحقوق محفوظة."
    },
    en: {
        mapTag: "Our Location",
        mapTitle: "Visit Us at Al Mostafa Dental Center",
        openDirections: "Get Directions on Google Maps",
        clinicName: "Al Mostafa Dental Center",
        brandSub: "Dr. Hady Mostafa El-Shamaa",
        navHome: "Home",
        navServices: "Services",
        navAbout: "About Doctor",
        navResults: "Before & After",
        navReviews: "Reviews",
        navContact: "Contact",
        bookBtn: "Book Appointment",
        heroBadge: "Complete Care for Your Smile",
        heroTitle: "Healthy, Bright Smiles with Modern Dentistry",
        heroDesc: "With Dr. Hady Mostafa El-Shamaa — Specialist in Oral & Dental Medicine and Surgery. Pain-free care with the highest sterilization standards.",
        scheduleVisit: "Schedule Your Visit",
        trustText: "Trusted by +1,500 happy patients at Al Mostafa Dental Center",
        sterilizationTitle: "100% Sterilized",
        sterilizationSub: "International sterilization standards",
        labelName: "Full Name",
        labelPhone: "Phone Number",
        labelService: "Select Treatment",
        labelDate: "Booking Date",
        optCheckup: "Checkup & Consultation",
        optImplants: "Dental Implants",
        optWhitening: "Laser Teeth Whitening",
        optOrtho: "Orthodontics",
        optRoot: "Fillings & Root Canal",
        optKids: "Pediatric Dentistry",
        confirmBookBtn: "Confirm via WhatsApp",
        servicesTitle: "Comprehensive Dental Services",
        servicesSub: "Full range of cosmetic and surgical treatments supervised by Dr. Hady Mostafa El-Shamaa",
        srv1Title: "Dental Implants",
        srv1Desc: "Replace missing teeth with top international implants to restore natural aesthetics and chewing function.",
        srv2Title: "Laser Teeth Whitening",
        srv2Desc: "Brighten your smile several shades in a single safe, sensitivity-free session.",
        srv3Title: "Orthodontics",
        srv3Desc: "Align teeth and correct bite issues using metal and clear aligners for all ages.",
        srv4Title: "Fillings & Root Canal",
        srv4Desc: "Pain-free root canal therapy and tooth-colored cosmetic fillings in a single visit.",
        srv5Title: "Crowns & Bridges",
        srv5Desc: "High-precision Zirconia and E-Max restorations to protect teeth and enhance your smile.",
        srv6Title: "Pediatric Dentistry",
        srv6Desc: "Gentle dental care for children, preventive fluoride sessions, and fear-free cavity treatments.",
        aboutTag: "Why Al Mostafa Center?",
        aboutTitle: "Trusted Expertise & Attention to Detail",
        aboutDesc: "At Al Mostafa Dental Center led by Dr. Hady Mostafa El-Shamaa, patient comfort and safety come first through accurate diagnosis and clear treatment plans.",
        feat1: "Strict sterilization protocol for all instruments.",
        feat2: "Modern digital X-rays and pain-free diagnostics.",
        feat3: "Continuous follow-up after sessions to ensure lasting results.",
        feat4: "Convenient location on Edfina El-Mahmoudia Road, Fazara.",
        stat1: "Happy Patients",
        stat2: "Sterilization",
        stat3: "Dental Services",
        stat4: "Patient Rating",
        baTag: "Real Results",
        baTitle: "Smile Transformations Before & After",
        baSub: "Drag the slider left and right to see the difference",
        beforeLabel: "Before",
        afterLabel: "After",
        revTag: "Testimonials",
        revTitle: "What Our Patients Say",
        rev1Text: "\"Dr. Hady is very professional and skilled. I had root canal treatment and whitening with zero pain. Very clean clinic.\"",
        rev1Name: "Mohamed Abdelrahman",
        rev2Text: "\"Best dental center in El-Mahmoudia and Fazara. Punctual appointments and great care for both kids and adults.\"",
        rev2Name: "Sara Mahmoud",
        rev3Text: "\"Amazing experience with Zirconia crowns. Very natural look and the doctor explains every step clearly.\"",
        rev3Name: "Ahmed El-Sayed",
        revRole: "Verified Patient",
        footerDesc: "Specialist in Oral & Dental Medicine and Surgery. Dedicated to providing top cosmetic and medical dental care.",
        contactHeading: "Contact & Location",
        clinicAddress: "Edfina El-Mahmoudia Road, Fazara - Next to Sary Bridge",
        hoursHeading: "Working Hours",
        workDays: "Saturday - Thursday: 2:00 PM - 10:00 PM",
        fridayOff: "Friday: Closed",
        copyright: "© 2025 Al Mostafa Dental Center - Dr. Hady Mostafa El-Shamaa. All rights reserved."
    }
};

// ================= 3. LANGUAGE SWITCHER LOGIC =================
let currentLang = 'ar';
const langToggleBtn = document.getElementById('langToggle');
const langLabel = document.getElementById('langLabel');

if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        htmlElement.lang = currentLang;
        htmlElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        if (langLabel) langLabel.textContent = currentLang === 'ar' ? 'English' : 'العربية';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });

            const nameInput = document.getElementById('patientName');
            if (nameInput) nameInput.placeholder = currentLang === 'ar' ? 'أدخل اسمك' : 'Enter your name';

            const dateInput = document.getElementById('bookingDate');
            if (dateInput) dateInput.placeholder = currentLang === 'ar' ? 'اختر تاريخ الحجز' : 'Select booking date';

    });
}

// ================= 4. MOBILE MENU TOGGLE =================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// ================= 5. BEFORE & AFTER SLIDER (FIXED) =================
const baContainer = document.getElementById('baContainer');
const baBeforeImg = document.getElementById('baBeforeImg');
const baLine = document.getElementById('baLine');

if (baContainer && baBeforeImg && baLine) {
    let isDragging = false;

    const slideTo = (clientX) => {
        const rect = baContainer.getBoundingClientRect();
        let x = clientX - rect.left;
        if (x < 0) x = 0;
        if (x > rect.width) x = rect.width;

        const percent = (x / rect.width) * 100;
        const rightInset = 100 - percent;

        baBeforeImg.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
        baBeforeImg.style.webkitClipPath = `inset(0 ${rightInset}% 0 0)`;
        baLine.style.left = `${percent}%`;
    };

    // Mouse Events
    baContainer.addEventListener('pointerdown', (e) => {
        isDragging = true;
        baContainer.setPointerCapture(e.pointerId);
        slideTo(e.clientX);
    });

    baContainer.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        slideTo(e.clientX);
    });

    baContainer.addEventListener('pointerup', (e) => {
        isDragging = false;
        baContainer.releasePointerCapture(e.pointerId);
    });
}

// ================= 6. WHATSAPP DIRECT BOOKING =================
const bookingForm = document.getElementById('whatsappBookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('patientName').value.trim();
        const phone = document.getElementById('patientPhone').value.trim();
        const service = document.getElementById('serviceSelect').value;
        const date = document.getElementById('bookingDate').value;

        const clinicWhatsApp = "201097139122";

                const message = `مرحباً مركز المصطفى الطبي، أرغب في حجز موعد:%0A` +
                        `👤 *الاسم:* ${name}%0A` +
                        `📱 *الموبايل:* ${phone}%0A` +
                        `🦷 *الخدمة:* ${service}%0A` +
                        `📅 *التاريخ المفضل:* ${date}`;

        const whatsappURL = `https://wa.me/201097139122?text=${message}`;
        window.open(whatsappURL, '_blank');
    });
}

