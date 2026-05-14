document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Navbar Scroll Effect
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeBtn = document.querySelector('.close-btn');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    /* ==========================================================================
       Scroll Reveal Animations
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       Smooth Scrolling for Anchor Links
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Active link state
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                if (this.classList.contains('nav-link')) {
                    this.classList.add('active');
                }
            }
        });
    });

    /* ==========================================================================
       Active Link During Scroll
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    /* ==========================================================================
       Multi-language Support
       ========================================================================== */
    const translations = {
        th: {
            "nav-home": "หน้าแรก",
            "nav-services": "ตัวอย่างผลงาน",
            "nav-about": "เกี่ยวกับเรา",
            "nav-brands": "SKILLS",
            "nav-contact": "ติดต่อเรา",
            "hero-title": "WELCOME TO MY<br><span class=\"highlight\">PORTFOLIO</span>",
            "hero-subtitle": "ยินดีต้อนรับสู่พื้นที่รวมผลงาน ทักษะ และประสบการณ์ในการพัฒนาเว็บไซต์ของฉัน",
            "btn-services": "ดูผลงานของฉัน",
            "btn-contact": "ติดต่อสอบถาม",
            "stat-years": "ปี ประสบการณ์",
            "stat-parts": "โปรเจกต์ที่เสร็จสิ้น",
            "stat-clients": "ความพึงพอใจ",
            "services-title": "ตัวอย่าง <span class=\"highlight\">ผลงาน</span>",
            "services-desc": "รวบรวมโปรเจกต์และการพัฒนาเว็บไซต์ที่ผ่านมาของฉัน",
            "service-1-title": "Web Development",
            "service-1-desc": "พัฒนาเว็บไซต์ด้วย HTML, CSS, Javascript และ Framework สมัยใหม่",
            "service-2-title": "Mobile Application",
            "service-2-desc": "พัฒนาโมบายแอปพลิเคชันด้วย Flutter และเทคโนโลยีประสิทธิภาพสูง",
            "service-3-title": "Backend & Database",
            "service-3-desc": "ออกแบบและจัดการฐานข้อมูล Node.js, PHP, MySQL, MongoDB",
            "service-4-title": "UI/UX Design",
            "service-4-desc": "ออกแบบส่วนต่อประสานผู้ใช้ที่สวยงามและใช้งานง่าย",
            "service-5-title": "Software Engineering",
            "service-5-desc": "ประยุกต์ใช้หลักการวิศวกรรมในการพัฒนาซอฟต์แวร์ที่มีคุณภาพ",
            "service-6-title": "Maintenance & Support",
            "service-6-desc": "ดูแลรักษาและปรับปรุงระบบให้ทันสมัยอยู่เสมอ",
            "about-label": "แฟ้มสะสมผลงาน (Portfolio)",
            "about-title": "นางสาวอรวรรณ เอี่ยมทราย <span class=\"highlight\">Computer Engineering & IT</span>",
            "about-text-1": "นิสิตคณะวิศวกรรมศาสตร์และเทคโนโลยี สาขาวิศวกรรมคอมพิวเตอร์และสารสนเทศ ผู้มีความเชี่ยวชาญในการพัฒนาซอฟต์แวร์ทั้ง Web และ Mobile Application ด้วยทักษะที่หลากหลายตั้งแต่ Frontend จนถึง Backend",
            "about-text-2": "มีความมุ่งมั่นที่จะพัฒนาตนเองอยู่เสมอ พร้อมเรียนรู้เทคโนโลยีใหม่ๆ และมีความรับผิดชอบต่องานที่ได้รับมอบหมาย เพื่อก้าวสู่การเป็น Full Stack Developer มืออาชีพ",
            "feature-1": "มีความรับผิดชอบและตรงต่อเวลา",
            "feature-2": "มีวินัยในการทำงาน",
            "feature-3": "พร้อมเรียนรู้สิ่งใหม่ๆ ตลอดเวลา",
            "feature-4": "มุ่งเน้นการพัฒนาตนเองอย่างต่อเนื่อง",
            "gallery-label": "MY WORK",
            "gallery-title": "ตัวอย่างผลงาน<span class=\"highlight\">ของเรา</span>",
            "process-title": "MY <span class=\"highlight\">PROCESS</span>",
            "process-desc": "ขั้นตอนการทำงานที่เป็นระบบและได้มาตรฐาน",
            "step-1-title": "วิเคราะห์ความต้องการ",
            "step-1-desc": "พูดคุยรายละเอียดและวิเคราะห์ความต้องการของโปรเจกต์",
            "step-2-title": "ออกแบบ",
            "step-2-desc": "วางแผนและออกแบบโครงสร้างและหน้าตาของระบบ",
            "step-3-title": "พัฒนา",
            "step-3-desc": "ดำเนินการเขียนโปรแกรมตามแผนที่วางไว้",
            "step-4-title": "ส่งมอบ",
            "step-4-desc": "ทดสอบและส่งมอบผลงานที่มีคุณภาพ",
            "contact-title": "GET IN <span class=\"highlight\">TOUCH</span>",
            "contact-desc": "ต้องการสอบถามข้อมูลเพิ่มเติม ติดต่อได้ตามช่องทางด้านล่าง",
            "contact-location-title": "ที่อยู่ปัจจุบัน",
            "contact-location-desc": "ลาดพร้าว 107 แยก 7 <br>เขตบางกะปิ กรุงเทพฯ",
            "contact-phone-title": "เบอร์โทรศัพท์",
            "contact-clock-title": "เวลาติดต่อสอบถาม",
            "contact-clock-desc": "สอบถามได้ตลอด 24 ชม.<br>ทุกวัน",
            "btn-google-maps": "ดูแผนที่ผ่าน Google Maps"
        },
        en: {
            "nav-home": "Home",
            "nav-services": "Portfolio",
            "nav-about": "About Me",
            "nav-brands": "SKILLS",
            "nav-contact": "Contact",
            "hero-title": "WELCOME TO MY<br><span class=\"highlight\">PORTFOLIO</span>",
            "hero-subtitle": "Welcome to my space of projects, skills, and web development experience.",
            "btn-services": "View My Work",
            "btn-contact": "Contact Me",
            "stat-years": "Years of Experience",
            "stat-parts": "Completed Projects",
            "stat-clients": "Client Satisfaction",
            "services-title": "MY <span class=\"highlight\">PORTFOLIO</span>",
            "services-desc": "A collection of my past web development projects.",
            "service-1-title": "Web Development",
            "service-1-desc": "Developing websites using HTML, CSS, JS, and modern frameworks.",
            "service-2-title": "Mobile Application",
            "service-2-desc": "Developing mobile apps using Flutter and high-performance tech.",
            "service-3-title": "Backend & Database",
            "service-3-desc": "Database design and management with Node.js, PHP, MySQL, MongoDB.",
            "service-4-title": "UI/UX Design",
            "service-4-desc": "Designing beautiful and user-friendly interfaces.",
            "service-5-title": "Software Engineering",
            "service-5-desc": "Applying engineering principles for quality software development.",
            "service-6-title": "Maintenance & Support",
            "service-6-desc": "Maintaining and updating systems to stay current.",
            "about-label": "Portfolio",
            "about-title": "Orawan Iamsai <span class=\"highlight\">Computer Engineering & IT</span>",
            "about-text-1": "Student of Faculty of Engineering and Technology, Computer and Information Engineering. Specialized in Web and Mobile Application development from Frontend to Backend.",
            "about-text-2": "Committed to self-improvement, learning new technologies, and responsible for assigned tasks to become a professional Full Stack Developer.",
            "feature-1": "Responsible and Punctual",
            "feature-2": "Disciplined in working",
            "feature-3": "Always ready to learn new things",
            "feature-4": "Focus on continuous development",
            "gallery-label": "MY WORK",
            "gallery-title": "Our <span class=\"highlight\">Portfolio</span>",
            "process-title": "MY <span class=\"highlight\">PROCESS</span>",
            "process-desc": "Systematic and standardized work process.",
            "step-1-title": "Requirement Analysis",
            "step-1-desc": "Discuss details and analyze project requirements.",
            "step-2-title": "Design",
            "step-2-desc": "Plan and design system structure and interface.",
            "step-3-title": "Development",
            "step-3-desc": "Execute programming as planned.",
            "step-4-title": "Delivery",
            "step-4-desc": "Test and deliver quality work.",
            "contact-title": "GET IN <span class=\"highlight\">TOUCH</span>",
            "contact-desc": "For more information, please contact via channels below.",
            "contact-location-title": "Current Address",
            "contact-location-desc": "Ladprao 107, Yaek 7 <br>Bang Kapi, Bangkok",
            "contact-phone-title": "Phone Number",
            "contact-clock-title": "Inquiry Hours",
            "contact-clock-desc": "Available 24/7<br>Everyday",
            "btn-google-maps": "View on Google Maps"
        },
        zh: {
            "nav-home": "首页",
            "nav-services": "作品集",
            "nav-about": "关于我",
            "nav-brands": "技能",
            "nav-contact": "联系我",
            "hero-title": "欢迎来到我的<br><span class=\"highlight\">作品集</span>",
            "hero-subtitle": "欢迎来到我的空间，展示我的项目、技能和网站开发经验。",
            "btn-services": "查看我的作品",
            "btn-contact": "联系我",
            "stat-years": "年经验",
            "stat-parts": "完成的项目",
            "stat-clients": "客户满意度",
            "services-title": "我的 <span class=\"highlight\">作品集</span>",
            "services-desc": "我过去开发的网站项目集合。",
            "service-1-title": "网站开发",
            "service-1-desc": "使用 HTML, CSS, JS 和现代框架开发网站。",
            "service-2-title": "移动应用",
            "service-2-desc": "使用 Flutter 和高性能技术开发移动应用。",
            "service-3-title": "后端与数据库",
            "service-3-desc": "使用 Node.js, PHP, MySQL, MongoDB 进行数据库设计和管理。",
            "service-4-title": "UI/UX 设计",
            "service-4-desc": "设计美观且用户友好的界面。",
            "service-5-title": "软件工程",
            "service-5-desc": "应用工程原理进行高质量软件开发。",
            "service-6-title": "维护与支持",
            "service-6-desc": "维护和更新系统以保持最新状态。",
            "about-label": "作品集",
            "about-title": "Orawan Iamsai <span class=\"highlight\">计算机工程与 IT</span>",
            "about-text-1": "工程与技术学院，计算机与信息工程系学生。擅长从前端到后端的 Web 和移动应用开发。",
            "about-text-2": "致力于自我提升，学习新技术，并对分配的任务负责，旨在成为专业的全栈开发人员。",
            "feature-1": "负责且准时",
            "feature-2": "工作严谨",
            "feature-3": "随时准备学习新事物",
            "feature-4": "注重持续发展",
            "gallery-label": "我的作品",
            "gallery-title": "我们的 <span class=\"highlight\">作品集</span>",
            "process-title": "我的 <span class=\"highlight\">流程</span>",
            "process-desc": "系统化和标准化的工作流程。",
            "step-1-title": "需求分析",
            "step-1-desc": "讨论细节并分析项目需求。",
            "step-2-title": "设计",
            "step-2-desc": "规划和设计系统结构和界面。",
            "step-3-title": "开发",
            "step-3-desc": "按计划执行编程。",
            "step-4-title": "交付",
            "step-4-desc": "测试并交付高质量作品。",
            "contact-title": "联系 <span class=\"highlight\">我们</span>",
            "contact-desc": "如需更多信息，请通过以下渠道联系。",
            "contact-location-title": "当前地址",
            "contact-location-desc": "曼谷邦甲必区 Ladprao 107 巷 7 分支",
            "contact-phone-title": "电话号码",
            "contact-clock-title": "咨询时间",
            "contact-clock-desc": "24/7 全天候咨询服务",
            "btn-google-maps": "在谷歌地图上查看"
        }
    };

    const langBtn = document.querySelector('.lang-btn');
    const langDropdown = document.querySelector('.lang-dropdown');
    const langOptions = document.querySelectorAll('.lang-dropdown a');

    // Toggle dropdown
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
    });

    // Close dropdown on click outside
    document.addEventListener('click', () => {
        langDropdown.classList.remove('active');
    });

    // Language switching logic
    function setLanguage(lang) {
        localStorage.setItem('preferredLang', lang);
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Update active state in dropdown
        langOptions.forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
        });
        
        // Update document lang attribute
        document.documentElement.lang = lang;
    }

    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = option.getAttribute('data-lang');
            setLanguage(lang);
            langDropdown.classList.remove('active');
        });
    });

    // Initialize with stored language or default to Thai
    const savedLang = localStorage.getItem('preferredLang') || 'th';
    setLanguage(savedLang);

    /* ==========================================================================
       Floating Action Button (FAB) Toggle
       ========================================================================== */
    const fabTrigger = document.getElementById('fabTrigger');
    const fabContainer = document.getElementById('fabContainer');

    if (fabTrigger && fabContainer) {
        fabTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            fabContainer.classList.toggle('active');
        });

        // Close FAB when clicking outside
        document.addEventListener('click', (e) => {
            if (!fabContainer.contains(e.target)) {
                fabContainer.classList.remove('active');
                if (fabPhoneList) fabPhoneList.classList.remove('active');
            }
        });

        // Phone numbers list toggle
        const fabPhoneTrigger = document.getElementById('fabPhoneTrigger');
        const fabPhoneList = document.getElementById('fabPhoneList');

        if (fabPhoneTrigger && fabPhoneList) {
            fabPhoneTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                fabPhoneList.classList.toggle('active');
            });
        }
    }
});
