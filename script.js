document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // LUCIDE ICONS
    // =====================================================

    if (window.lucide) {
        lucide.createIcons();
    }




    // =====================================================
    // LANGUAGE
    // =====================================================

    let currentLang =
        localStorage.getItem("kokos-lang") || "ka";


    // =====================================================
    // NAVIGATION
    // =====================================================

    const navbar =
        document.querySelector(".navbar");


    if (navbar) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {

                navbar.style.background =
                    "rgba(255,255,255,0)";

                navbar.style.backdropFilter =
                    "blur(20px)";

                navbar.style.webkitBackdropFilter =
                    "blur(20px)";

            } else {

                navbar.style.background =
                    "rgba(255,255,255,0)";

                navbar.style.backdropFilter =
                    "blur(10px)";

                navbar.style.webkitBackdropFilter =
                    "blur(10px)";
            }

        });

    }


    // =====================================================
    // MOBILE PRICING ACCORDION
    // =====================================================

    const toggleHeaders =
        document.querySelectorAll(".toggle-header");


    toggleHeaders.forEach(header => {

        header.addEventListener("click", () => {

            if (window.innerWidth > 768) {
                return;
            }


            const card =
                header.closest(".pricing-card");


            if (!card) {
                return;
            }


            document
                .querySelectorAll(".pricing-card")
                .forEach(otherCard => {

                    if (otherCard !== card) {
                        otherCard.classList.remove("active");
                    }

                });


            card.classList.toggle("active");

        });

    });


    // =====================================================
    // PLAN DATA
    // =====================================================

    function getPlanDetails(lang) {

        const isKa = lang === "ka";


        const t = {
            feature:
                isKa
                    ? "ფუნქციების ჩამონათვალი"
                    : "Feature Breakdown",

            perfectFor:
                isKa
                    ? "ვისთვის არის"
                    : "Perfect For",

            what:
                isKa
                    ? "რას ნიშნავს:"
                    : "What it means:",

            consultation:
                isKa
                    ? "უფასო კონსულტაცია"
                    : "Get a Free Consultation",

            book:
                isKa
                    ? "ამ პაკეტის დაჯავშნა"
                    : "Book This Package"
        };


        return {

            // =================================================
            // STARTER
            // =================================================

            starter: {

                title:
                    isKa
                        ? "🚀 Starter პაკეტი"
                        : "🚀 Starter Package",

                description:
                    isKa
                        ? "იდეალურია ფრილანსერებისთვის, პირადი საიტებისთვის და მცირე ბიზნესისთვის."
                        : "Perfect for freelancers, personal websites, and small businesses.",

                btn_book: t.book,


                content: `

                    <div class="modal-grid">

                        <div class="modal-section">

                            <h3>
                                ✨ ${t.feature}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ადაპტირებადი დიზაინი"
                                                    : "Responsive Design"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "საიტის დიზაინი ავტომატურად ერგება ტელეფონების, ტაბლეტებისა და კომპიუტერების ეკრანებს."
                                                    : "The website layout automatically adapts to mobile phones, tablets, and desktop screens."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "სუფთა კოდი"
                                                    : "Clean Code"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "ხელით დაწერილი HTML/CSS მძიმე ბილდერების გარეშე, რაც უზრუნველყოფს სწრაფ და ეფექტურ მუშაობას."
                                                    : "Hand-written, optimized HTML/CSS without heavy builders, ensuring fast and efficient performance."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "საკონტაქტო ფორმა"
                                                    : "Contact Form"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "მარტივი და ფუნქციური ფორმა, რომლის საშუალებითაც ვიზიტორებს შეუძლიათ პირდაპირ დაგიკავშირდნენ."
                                                    : "A simple and functional form that allows visitors to contact you directly."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "სწრაფი ჩაბარება"
                                                    : "Fast Delivery"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "პროექტზე მუშაობა მიმდინარეობს შეთანხმებული ვადების მიხედვით, რათა თქვენი საიტი სწრაფად გაეშვას."
                                                    : "The project is developed according to an agreed timeline so your website can go live quickly."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-section">

                            <h3>
                                🎯 ${t.perfectFor}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ფრილანსერები"
                                                    : "Freelancers"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "პირადი პორტფოლიოსა და პროფესიული ონლაინ-პრეზენტაციისთვის."
                                                    : "For personal portfolios and professional online presence."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "პირადი საიტები"
                                                    : "Personal Websites"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "მათთვის, ვისაც სურს საკუთარი საქმიანობის, პროექტების ან გამოცდილების წარმოჩენა."
                                                    : "For showcasing your work, projects, experience, or personal brand."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "მცირე ბიზნესი"
                                                    : "Small Businesses"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "მცირე კომპანიებისთვის, რომლებსაც სჭირდებათ პროფესიული ონლაინ-წარმოდგენა."
                                                    : "For small businesses that need a professional online presence."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-cta-box">

                            <h4>
                                ${
                                    isKa
                                        ? "გჭირდებათ დახმარება არჩევანში?"
                                        : "Need help deciding?"
                                }
                            </h4>

                            <p>
                                ${
                                    isKa
                                        ? "დავჯავშნოთ მოკლე ზარი და გავარკვიოთ, რა სჭირდება თქვენს ბრენდს."
                                        : "Let's schedule a quick chat to figure out exactly what your brand needs."
                                }
                            </p>

                            <a
                                href="consult.html"
                                class="modal-cta-btn"
                            >
                                ${t.consultation}
                            </a>

                        </div>

                    </div>

                `
            },
            // =================================================
            // BUSINESS
            // =================================================

            business: {

                title:
                    isKa
                        ? "💼 Business პაკეტი"
                        : "💼 Business Package",

                description:
                    isKa
                        ? "იდეალურია რესტორნებისთვის, მზარდი კომპანიებისა და სააგენტოებისთვის."
                        : "Perfect for restaurants, growing companies, and agencies.",

                btn_book: t.book,


                content: `

                    <div class="modal-grid">

                        <div class="modal-section">

                            <h3>
                                ✨ ${t.feature}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ყველაფერი Starter-იდან"
                                                    : "Everything in Starter"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "მოიცავს Starter პაკეტის ყველა ძირითად ფუნქციას."
                                                    : "Includes the main features of the Starter package."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "გალერეა"
                                                    : "Gallery"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "ფოტოებისა და პორტფოლიოს გამოსაჩენი დახვეწილი გალერეა."
                                                    : "Beautifully structured image galleries for your products, portfolio, or team."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "მუქი და ნათელი თემები"
                                                    : "Dark & Light Themes"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "მომხმარებელს შეუძლია საიტის ფერის თემის გადართვა."
                                                    : "Users can switch between dark and light visual themes."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            Google Maps
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "ინტერაქტიული რუკა, რათა კლიენტებმა მარტივად მიგაგნონ."
                                                    : "Interactive maps integrated directly into your website."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "SEO ოპტიმიზაცია"
                                                    : "SEO Optimization"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "საიტის სტრუქტურისა და კონტენტის ოპტიმიზაცია საძიებო სისტემებისთვის."
                                                    : "Optimization of website structure and content for better search visibility."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-section">

                            <h3>
                                🎯 ${t.perfectFor}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "რესტორნები"
                                                    : "Restaurants"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "რესტორნებისთვის, კაფეებისთვის და კვების ობიექტებისთვის."
                                                    : "For restaurants, cafes, and food businesses."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "კომპანიები"
                                                    : "Companies"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "კომპანიებისთვის, რომლებსაც სჭირდებათ პროფესიული მრავალგვერდიანი საიტი."
                                                    : "For companies that need a professional multi-page website."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "სააგენტოები"
                                                    : "Agencies"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "სააგენტოებისთვის, რომლებსაც სჭირდებათ ძლიერი ონლაინ-წარმოდგენა."
                                                    : "For agencies that need a strong professional online presence."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-cta-box">

                            <h4>
                                ${
                                    isKa
                                        ? "გსურთ ბიზნესის გაძლიერება ონლაინ?"
                                        : "Ready to grow your business online?"
                                }
                            </h4>

                            <p>
                                ${
                                    isKa
                                        ? "მოდით განვიხილოთ თქვენი მიზნები და შევქმნათ საიტი, რომელიც თქვენს ბიზნესს რეალურად მოემსახურება."
                                        : "Let's discuss your goals and build a website that actually works for your business."
                                }
                            </p>

                            <a
                                href="consult.html"
                                class="modal-cta-btn"
                            >
                                ${t.consultation}
                            </a>

                        </div>

                    </div>

                `
            },


            // =================================================
            // PREMIUM
            // =================================================

            premium: {

                title:
                    isKa
                        ? "👑 Premium პაკეტი"
                        : "👑 Premium Package",

                description:
                    isKa
                        ? "მძლავრი, სრულმასშტაბიანი ვებ-გვერდი კომპანიებისა და დიდი პროექტებისთვის."
                        : "A powerful, full-scale website for companies and larger projects.",

                btn_book: t.book,


                content: `

                    <div class="modal-grid">

                        <div class="modal-section">

                            <h3>
                                ✨ ${t.feature}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ყველაფერი Business-იდან"
                                                    : "Everything in Business"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "მოიცავს Business პაკეტის ყველა ძირითად ფუნქციას."
                                                    : "Includes the main features of the Business package."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "კონტენტის მართვის სისტემა"
                                                    : "Content Management System"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "საიტის კონტენტის მართვა ტექნიკური ცოდნის გარეშე."
                                                    : "Manage and update website content without requiring technical knowledge."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "გაფართოებული SEO"
                                                    : "Advanced SEO"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "საიტის ტექნიკური ელემენტებისა და სტრუქტურის ღრმა ოპტიმიზაცია."
                                                    : "Deeper optimization of website structure and technical elements."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "წარმადობის ოპტიმიზაცია"
                                                    : "Performance Optimization"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "საიტის ჩატვირთვისა და მუშაობის გაუმჯობესება ოპტიმიზირებული კოდითა და რესურსებით."
                                                    : "Improved loading speed and performance through optimized code and assets."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "დოკუმენტაცია"
                                                    : "Documentation"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "პროექტის ძირითადი ფუნქციებისა და გამოყენების წესების დოკუმენტაცია."
                                                    : "Documentation covering the main project features and usage instructions."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ანალიტიკის ინტეგრაცია"
                                                    : "Analytics Integration"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "ვიზიტორებისა და საიტის გამოყენების მონაცემების შეგროვებისა და ანალიზის შესაძლებლობა."
                                                    : "The ability to collect and analyze visitor and website usage data."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-section">

                            <h3>
                                🎯 ${t.perfectFor}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "დიდი კომპანიები"
                                                    : "Large Companies"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "კომპანიებისთვის, რომლებსაც სჭირდებათ ძლიერი და მასშტაბური ონლაინ-წარმოდგენა."
                                                    : "For companies that need a powerful and scalable online presence."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            E-commerce
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "ონლაინ ბიზნესებისთვის, რომლებსაც სჭირდებათ კომპლექსური ფუნქციონალი და ინტეგრაციები."
                                                    : "For online businesses requiring advanced functionality and integrations."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-cta-box">

                            <h4>
                                ${
                                    isKa
                                        ? "გჭირდებათ სრულმასშტაბიანი ვებ-პროექტი?"
                                        : "Need a full-scale web project?"
                                }
                            </h4>

                            <p>
                                ${
                                    isKa
                                        ? "მოდით განვიხილოთ თქვენი მიზნები, მოთხოვნები და პროექტის მასშტაბი."
                                        : "Let's discuss your goals, requirements, and project scope."
                                }
                            </p>

                            <a
                                href="consult.html"
                                class="modal-cta-btn"
                            >
                                ${t.consultation}
                            </a>

                        </div>

                    </div>

                `
            },


            // =================================================
            // CUSTOM
            // =================================================

            custom: {

                title:
                    isKa
                        ? "🛠️ Custom პაკეტი"
                        : "🛠️ Custom Package",

                description:
                    isKa
                        ? "სრულად ინდივიდუალურად შექმნილი ვებ-პროექტი თქვენი კონკრეტული მოთხოვნების მიხედვით."
                        : "A fully custom web project built around your specific requirements.",

                btn_book:
                    isKa
                        ? "დავიწყოთ საუბარი"
                        : "Let's Talk",


                content: `

                    <div class="modal-grid">

                        <div class="modal-section">

                            <h3>
                                ✨ ${t.feature}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "Figma დიზაინიდან ვებსაიტამდე"
                                                    : "Figma to Website"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "თქვენი არსებული დიზაინის ზუსტად და ფუნქციურად გადატანა რეალურ ვებსაიტში."
                                                    : "Turning your existing Figma design into a real functional website."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ინდივიდუალური ფუნქციები"
                                                    : "Custom Features"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "ფუნქციები, რომლებიც კონკრეტულად თქვენი პროექტის საჭიროებებისთვის იქმნება."
                                                    : "Features developed specifically around your project's requirements."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ინდივიდუალური UI/UX"
                                                    : "Custom UI/UX"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "უნიკალური ინტერფეისი და მომხმარებლის გამოცდილება, რომელიც თქვენს ბრენდს ერგება."
                                                    : "A unique interface and user experience tailored to your brand."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "კომპლექსური ინტეგრაციები"
                                                    : "Complex Integrations"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "გარე სერვისების, API-ებისა და სხვა სისტემების ინდივიდუალური ინტეგრაცია."
                                                    : "Custom integration of external services, APIs, and other systems."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ყველაფერი Premium-იდან"
                                                    : "Everything in Premium"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "Premium პაკეტის ძირითადი შესაძლებლობები დამატებული ინდივიდუალურ ფუნქციონალთან ერთად."
                                                    : "Premium capabilities combined with custom functionality."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-section">

                            <h3>
                                🎯 ${t.perfectFor}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "სტარტაპები"
                                                    : "Startups"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "სტარტაპებისთვის, რომლებსაც სჭირდებათ უნიკალური ციფრული პროდუქტი."
                                                    : "For startups that need a unique digital product."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "უნიკალური პროექტები"
                                                    : "Unique Projects"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "პროექტებისთვის, რომლებიც სტანდარტულ ვებსაიტის პაკეტებში ვერ ჯდება."
                                                    : "For projects that do not fit standard website packages."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "თქვენი დიზაინები"
                                                    : "Your Designs"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "თუ უკვე გაქვთ დიზაინი და გჭირდებათ მისი პროფესიონალურად აწყობა."
                                                    : "For clients who already have a design and need it professionally developed."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-cta-box">

                            <h4>
                                ${
                                    isKa
                                        ? "გაქვთ უნიკალური იდეა?"
                                        : "Have a unique idea?"
                                }
                            </h4>

                            <p>
                                ${
                                    isKa
                                        ? "მომიყევით თქვენს პროექტზე და ერთად განვსაზღვროთ მისი ტექნიკური და ვიზუალური მიმართულება."
                                        : "Tell me about your project and let's define its technical and visual direction together."
                                }
                            </p>

                            <a
                                href="consult.html"
                                class="modal-cta-btn"
                            >
                                ${
                                    isKa
                                        ? "დავიწყოთ საუბარი"
                                        : "Let's Talk"
                                }
                            </a>

                        </div>

                    </div>

                `
            },


            // =================================================
            // E-COMMERCE
            // =================================================

            ecommerce: {

                title:
                    isKa
                        ? "🛒 E-commerce პაკეტი"
                        : "🛒 E-commerce Package",

                description:
                    isKa
                        ? "სრული ონლაინ მაღაზია პროდუქტების, კალათის, შეკვეთისა და გადახდის სისტემით."
                        : "A complete online store with products, shopping cart, checkout, payments, and order management.",

                btn_book:
                    isKa
                        ? "ამ პაკეტის განხილვა"
                        : "Discuss This Package",


                content: `

                    <div class="modal-grid">

                        <div class="modal-section">

                            <h3>
                                ✨ ${t.feature}
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "პროდუქტების კატალოგი"
                                                    : "Product Catalog"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "პროდუქტების, კატეგორიების, სურათების, ფასებისა და დეტალური გვერდების ორგანიზებული სისტემა."
                                                    : "A structured catalog for products, categories, images, prices, and detailed product pages."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "სავაჭრო კალათა"
                                                    : "Shopping Cart"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "მომხმარებელს შეუძლია პროდუქტების დამატება, რაოდენობის შეცვლა და შეკვეთის გადამოწმება."
                                                    : "Customers can add products, update quantities, remove items, and review their order."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "შეკვეთის გაფორმება"
                                                    : "Checkout System"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "მოწესრიგებული checkout პროცესი, სადაც მომხმარებელი ავსებს საჭირო ინფორმაციას და ადასტურებს შეკვეთას."
                                                    : "A streamlined checkout flow where customers enter the required information and confirm their order."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "გადახდის ინტეგრაცია"
                                                    : "Payment Integration"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "შესაბამისი ონლაინ გადახდის პროვაიდერის ინტეგრაცია."
                                                    : "Integration with the appropriate online payment provider."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "შეკვეთების მართვა"
                                                    : "Order Management"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "შემომავალი შეკვეთებისა და მათი სტატუსების მართვის სისტემა."
                                                    : "A system for managing incoming orders and order statuses."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        ✓
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "მობილურზე ოპტიმიზებული მაღაზია"
                                                    : "Mobile-Optimized Store"
                                            }
                                        </strong>

                                        <p>
                                            <strong>
                                                ${t.what}
                                            </strong>

                                            ${
                                                isKa
                                                    ? "ონლაინ მაღაზია სრულად ადაპტირებულია ტელეფონებისთვის, ტაბლეტებისა და კომპიუტერებისთვის."
                                                    : "The online store is fully responsive across phones, tablets, and desktop screens."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-section">

                            <h3>
                                🧩 ${
                                    isKa
                                        ? "როგორ ვქმნით მაღაზიას"
                                        : "How We Build Your Store"
                                }
                            </h3>


                            <div class="feature-list">

                                <div class="feature-item">

                                    <span class="feature-icon">
                                        01
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "მოთხოვნების განსაზღვრა"
                                                    : "Discovery & Architecture"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "ვადგენთ პროდუქტების სტრუქტურას, კატეგორიებს, მომხმარებლის გზასა და საჭირო ფუნქციებს."
                                                    : "We define the product structure, categories, customer journey, and required functionality."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        02
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "UI/UX დიზაინი"
                                                    : "UI/UX Design"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "ვქმნით თანამედროვე, მარტივ და კონვერსიაზე ორიენტირებულ მაღაზიის ინტერფეისს."
                                                    : "We create a modern, intuitive, and conversion-focused store interface."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        03
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "დეველოპმენტი"
                                                    : "Development"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "დიზაინს ვაქცევთ ფუნქციურ, სწრაფ და responsive ონლაინ მაღაზიად."
                                                    : "We turn the approved design into a functional, fast, and responsive online store."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        04
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ინტეგრაციები"
                                                    : "Integrations"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "ვაერთიანებთ გადახდის, შეკვეთების და საჭირო გარე სერვისებს."
                                                    : "We integrate payment, order management, and required third-party services."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        05
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "ტესტირება"
                                                    : "Testing"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "ვამოწმებთ კალათას, checkout-ს, გადახდებს, responsive დიზაინსა და ძირითად user flow-ებს."
                                                    : "We test the cart, checkout, payments, responsive behavior, and key user flows."
                                            }
                                        </p>

                                    </div>

                                </div>


                                <div class="feature-item">

                                    <span class="feature-icon">
                                        06
                                    </span>

                                    <div class="feature-text">

                                        <strong>
                                            ${
                                                isKa
                                                    ? "გაშვება და ჩაბარება"
                                                    : "Deployment & Launch"
                                            }
                                        </strong>

                                        <p>
                                            ${
                                                isKa
                                                    ? "საბოლოო ოპტიმიზაციის შემდეგ მაღაზია განთავსდება სერვერზე და მზად იქნება მომხმარებლებისთვის."
                                                    : "After final optimization, the store is deployed and prepared for real customers."
                                            }
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <div class="modal-cta-box">

                            <h4>
                                ${
                                    isKa
                                        ? "გსურთ ონლაინ გაყიდვების დაწყება?"
                                        : "Ready to Sell Online?"
                                }
                            </h4>

                            <p>
                                ${
                                    isKa
                                        ? "მომწერეთ თქვენი იდეისა და პროდუქციის შესახებ და ერთად განვსაზღვროთ თქვენი ონლაინ მაღაზიის საუკეთესო სტრუქტურა."
                                        : "Tell me about your products and goals, and let's define the right structure for your online store."
                                }
                            </p>

                            <a
                                href="consult.html"
                                class="modal-cta-btn"
                            >
                                ${t.consultation}
                            </a>

                        </div>

                    </div>

                `
            }

        };

    }


    // =====================================================
    // MODAL
    // =====================================================

    const modalOverlay =
        document.getElementById("details-modal");


    const modalBodyContent =
        document.getElementById("modal-body-content");


    const closeModalBtn =
        document.querySelector(".close-modal-btn");


    let activeModalPlan = null;


    function renderModalContent(planType) {

        if (!modalBodyContent) {
            return;
        }


        const plans =
            getPlanDetails(currentLang);


        const data =
            plans[planType];


        if (!data) {
            console.warn(
                "Unknown plan:",
                planType
            );

            return;
        }


        activeModalPlan =
            planType;


        modalBodyContent.innerHTML = `

            <h2 id="modal-title">
                ${data.title}
            </h2>


            <p>
                <strong>
                    ${data.description}
                </strong>
            </p>


            <hr
                style="
                    margin:24px 0;
                    opacity:.2;
                "
            >


            ${data.content}


            <a
                href="cont.html"
                class="primary-btn"
                style="
                    display:inline-flex;
                    margin-top:24px;
                    text-decoration:none;
                "
            >
                ${data.btn_book}
            </a>

        `;


        if (window.lucide) {
            lucide.createIcons();
        }

    }


    function openModal(planType) {

        if (!modalOverlay) {
            return;
        }


        renderModalContent(
            planType
        );


        if (!activeModalPlan) {
            return;
        }


        modalOverlay.classList.remove(
            "hidden"
        );


        modalOverlay.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "modal-open"
        );

    }


    function closeModal() {

        if (!modalOverlay) {
            return;
        }


        modalOverlay.classList.add(
            "hidden"
        );


        modalOverlay.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "modal-open"
        );


        activeModalPlan = null;

    }


    // =====================================================
    // DETAILS BUTTONS
    // =====================================================
    //
    // IMPORTANT:
    // ვიყენებთ EVENT DELEGATION-ს.
    // ეს არის მთავარი შესწორება.
    // =====================================================

    document.addEventListener(
        "click",
        event => {

            const detailsButton =
                event.target.closest(
                    ".details-btn[data-plan]"
                );


            if (detailsButton) {

                event.preventDefault();
                event.stopPropagation();


                const planType =
                    detailsButton.getAttribute(
                        "data-plan"
                    );


                if (planType) {
                    openModal(
                        planType
                    );
                }


                return;
            }


            // Close button

            const clickedClose =
                event.target.closest(
                    ".close-modal-btn"
                );


            if (clickedClose) {

                event.preventDefault();

                closeModal();

                return;
            }

        }
    );


    // =====================================================
    // CLOSE WHEN CLICKING OUTSIDE
    // =====================================================

    if (modalOverlay) {

        modalOverlay.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    modalOverlay
                ) {

                    closeModal();

                }

            }
        );

    }


    // =====================================================
    // ESC TO CLOSE
    // =====================================================

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modalOverlay &&
                !modalOverlay.classList.contains(
                    "hidden"
                )
            ) {

                closeModal();

            }

        }
    );

    // =====================================================
// TRANSLATION SYSTEM
// =====================================================

const translations = {

    en: {

        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_work: "Approach",
        nav_contact: "Contact",
        nav_courses: "Courses",
        home_projects_link: "See selected projects",
        home_showcase_tag: "Recent work · BusinessOS",
        cont_info_desc: "Write or call, whichever is easier for you.",
        web_panel_title: "Packages",
        web_panel_quote: "Custom quote",
        web_panel_custom_meta: "Built to your needs",
        web_panel_foot: "Every package: responsive design, clean code and a free consultation first.",
        plan_ios_title: "📱 iOS & macOS App",
        plan_ios_sub: "iPhone, iPad and Mac",
        plan_ios_f1: "Native App in Swift & SwiftUI",
        plan_ios_f2: "Apple-Style UI/UX Design",
        plan_ios_f3: "iCloud, Notifications & Widgets",
        plan_ios_f4: "TestFlight & App Store Publishing",
        plan_ios_f5: "Support After Launch",
        plan_ios_t2: "Businesses Going Mobile",
        plan_ios_t3: "Productivity & Utility Apps",
        plan_ios_more: "See my apps",
        home_ios_kicker: "iOS &amp; macOS DEVELOPMENT",
        home_ios_title: "Apps for iPhone, iPad and Mac.",
        home_ios_desc: "Native apps built with Swift and SwiftUI. Fast, clean and designed the way Apple users expect.",
        home_ios_point_one: "Native iOS and macOS apps in Swift and SwiftUI",
        home_ios_point_two: "Interface design that follows Apple’s guidelines",
        home_ios_point_three: "iPhone, iPad and Mac from one shared codebase",
        home_ios_point_four: "iCloud sync, notifications and widgets",
        home_ios_point_five: "TestFlight testing and App Store publishing",
        home_ios_point_six: "Updates and support after launch",
        home_ios_more: "Learn more",
        need_app_btn: "Need an app?",
        about_ios_kicker: "iOS &amp; macOS APPS",
        about_ios_title: "Software made for Apple devices.",
        about_ios_desc: "Native applications I design and build myself, from the first sketch to the last pixel.",
        about_ios_status: "macOS · v0.1 · IN DEVELOPMENT",
        about_papers_desc: "A focused writing app for books and long documents. You write on real pages, see exactly how the printed book will look, and export it when it is ready.",
        about_papers_f1: "Real A4, A5, Letter and custom pages with live pagination",
        about_papers_f2: "Title, chapter, heading and body styles in one click",
        about_papers_f3: "Lists, checklists, tables, page breaks and page numbers",
        about_papers_f4: "Comments, search, tags and iCloud Drive",
        about_papers_f5: "PDF and Word export, Pages import",
        about_papers_f6: "App icon modeled in Blender",
        about_papers_shot: "Papers: editor with a demo chapter",
        about_papers_shot2: "Papers: choosing the page size for a new book",
        about_chiplab_desc: "A 3D design tool for stacked chips (3D-IC). Plan each layer, place cores, caches, memory and through-silicon vias, and see area and power estimates update as you work.",
        about_chiplab_f1: "GPU-rendered 3D view with Exploded and Real stack modes",
        about_chiplab_f2: "Layers, blocks, TSVs, power and area estimates",
        about_chiplab_f3: "Blender-style panels, shortcuts and navigation",
        about_chiplab_f4: "Measuring, dimensions, undo / redo, project files",
        about_chiplab_f5: "Fully translated into Georgian",
        about_chiplab_shot: "ChipLab: a two-tier chip stack in 3D",
        about_ios_cta_title: "Have an idea for an app?",
        about_ios_cta_desc: "Tell me about it. We'll work out what it needs, how long it takes and what it costs.",
        app_modal_kicker: "iOS &amp; macOS APPS",
        app_modal_title: "Need an app?",
        app_modal_desc: "I build native apps for iPhone, iPad and Mac, from the idea to the App Store. Here is what that includes and how we would work together.",
        app_modal_inc_title: "What's included",
        app_modal_inc_1_t: "Design",
        app_modal_inc_1_d: "Screens, flows and a clickable prototype before any code is written.",
        app_modal_inc_2_t: "Native development",
        app_modal_inc_2_d: "Swift and SwiftUI: fast, smooth and right at home on Apple devices.",
        app_modal_inc_3_t: "Features you need",
        app_modal_inc_3_d: "Accounts, payments, iCloud sync, notifications, widgets, offline mode.",
        app_modal_inc_4_t: "App Store launch",
        app_modal_inc_4_d: "TestFlight beta, screenshots, store listing and review submission.",
        app_modal_inc_5_t: "Support",
        app_modal_inc_5_d: "Fixes, updates for new iOS versions and new features after launch.",
        app_modal_proc_title: "How we work",
        app_modal_step_1_t: "Free consultation",
        app_modal_step_1_d: "We talk about the idea, the users and the goal.",
        app_modal_step_2_t: "Plan and design",
        app_modal_step_2_d: "Feature list, timeline, price and the first screens.",
        app_modal_step_3_t: "Build and test",
        app_modal_step_3_d: "You get test builds on your own iPhone along the way.",
        app_modal_step_4_t: "Launch",
        app_modal_step_4_d: "We publish to the App Store and keep improving it.",
        app_modal_cta_title: "The price depends on the app.",
        app_modal_cta_desc: "Let's start with a free consultation. No obligation, just a clear plan.",
        app_modal_cta_consult: "Book a free consultation",
        app_modal_cta_contact: "Contact me",
        app_modal_close: "Close",
        about_portrait_alt: "Tornike Dolidze",
        about_portrait_tag: "Tbilisi · open to projects",
        about_cv_ka: "CV in Georgian",
        about_cv_en: "CV in English",
        app_modal_work_title: "Apps I've built",
        app_modal_work_desc: "Two of my own Mac apps, built from scratch. Your app gets the same care.",
        app_work_idea: "Idea",
        app_work_challenge: "Challenge",
        app_work_stack: "Built with",
        app_work_papers_lead: "A writing app for Mac that shows real printed pages while you type.",
        app_work_papers_idea: "Writers usually draft in one app and lay out the book in another. Papers does both in one window.",
        app_work_papers_challenge: "Keeping page breaks, numbering and styles right on every keystroke, even in long documents.",
        app_work_papers_stack: "Swift, SwiftUI and AppKit, with iCloud Drive and PDF / Word export.",
        app_work_chiplab_lead: "An engineering tool for designing stacked 3D chips, with a live 3D view.",
        app_work_chiplab_idea: "Plan a stacked chip visually: every layer, block and via in 3D instead of in tables.",
        app_work_chiplab_challenge: "Smooth real-time 3D on a Mac: a Vulkan renderer running on Metal through MoltenVK.",
        app_work_chiplab_stack: "C++20, Vulkan, Metal and Dear ImGui, with a full Georgian interface.",
        app_work_more: "Both projects in detail",
        cont_form_sending: "Sending…",
        cont_form_success: "Thanks! Your message has been sent. I'll reply to the email you entered.",
        cont_form_error: "The message could not be sent. Your email app will open instead.",
        consult_intro_desc: "A short call to understand your project, goals and budget, with no obligation.",
        consult_cta_write: "Write a message",
        consult_cta_call: "Call now",
        course_cta_plans: "View course plans",
        course_cta_ask: "Ask a question",
        web_hire_note: "Hiring a developer for your company?",
        web_hire_link: "View developer profile",

        home_page_title:
            "KOKOS-LAB | Web Development & 3D Visualization",

        web_page_title:
            "KOKOS-LAB | Web Development",

        about_page_title:
            "About — KOKOS-LAB",

        consult_page_title:
            "KOKOS-LAB | Free Consultation",

        cont_page_title:
            "KOKOS-LAB | Contact",

        home_eyebrow:
            "KOKOS-LAB · DIGITAL STUDIO",

        home_hero_title:
            "The websites and apps<br><span>you need.</span>",

        home_hero_desc:
            "I build modern websites and create 3D product visuals that turn ideas into polished digital experiences.",

        home_hero_primary:
            "Explore Services",

        home_hero_secondary:
            "Start a Conversation",

        home_person_name:
            "Tornike Dolidze",

        home_person_role:
            "Developer · 3D Artist",

        home_trust_note:
            "Built with detail, performance, and purpose.",

        home_services_kicker:
            "WHAT I DO",

        home_services_title:
            "Three disciplines. One creative studio.",

        home_services_desc:
            "From the interface your customers use to the visuals they remember.",

        service_web_title:
            "Web Development",

        home_web_long_desc:
            "Modern, responsive, high-performance websites built around your goals, your content, and your audience.",

        home_view_service:
            "View service",

        home_3d_badge:
            "3D SERVICE",

        service_3d_title:
            "3D Visualization",

        home_3d_long_desc:
            "Realistic product models and visualizations designed to present products before they ever reach the camera.",

        home_talk_about_3d:
            "Learn Blender — a powerful, industry-standard 3D tool",

        home_position_kicker:
            "WHY KOKOS-LAB",

        home_position_title:
            "Not just a finished screen. A finished experience.",

        home_position_desc:
            "Every project is approached as a complete experience — from the first idea and structure to the final responsive result.",

        home_point_one_title:
            "Purpose first",

        home_point_one_desc:
            "The structure starts with what the project needs to achieve.",

        home_point_two_title:
            "Clean execution",

        home_point_two_desc:
            "Responsive layouts, clean code, and attention to the small details.",

        home_point_three_title:
            "Direct collaboration",

        home_point_three_desc:
            "You work directly with the person building your project.",

        home_process_kicker:
            "THE APPROACH",

        home_process_title:
            "From idea to final result.",

        home_process_one_title:
            "Discovery",

        home_process_one_desc:
            "We discuss your business, goals, audience, references, and project requirements.",

        home_process_two_title:
            "Structure",

        home_process_two_desc:
            "We define the pages, content hierarchy, user flow, and visual direction.",

        home_process_three_title:
            "Development",

        home_process_three_desc:
            "The approved direction becomes a polished, responsive, and functional website.",

        home_process_four_title:
            "Launch",

        home_process_four_desc:
            "Final testing, optimization, deployment, and handover.",

        home_blender_kicker:
            "BLENDER TRAINING",

        home_blender_title:
            "Learn Blender.<br><span>Create in 3D.</span>",

        home_blender_desc:
            "Learn Blender, a powerful, industry-standard 3D creation tool. Build practical skills in modeling, materials, lighting, camera setup, and rendering through a guided learning experience.",

        home_blender_topic_model:
            "3D Modeling",

        home_blender_topic_materials:
            "Materials & Textures",

        home_blender_topic_lighting:
            "Lighting",

        home_blender_topic_render:
            "Camera & Rendering",

        home_blender_button:
            "Explore the Blender course",

        home_web_feature_kicker:
            "WEB DEVELOPMENT",

        home_web_feature_desc:
            "Purpose-built websites and web applications with responsive design, thoughtful user experience, and reliable functionality.",

        home_web_tag_one:
            "Responsive Websites",

        home_web_tag_two:
            "Web Applications",

        home_web_tag_three:
            "UI & UX",

        home_web_feature_button:
            "Explore web services",

        home_cta_kicker:
            "READY TO START?",

        home_cta_title:
            "Let's build something worth remembering.",

        home_cta_desc:
            "Tell me about your project and let's find the right direction.",

        home_cta_button:
            "Start a Conversation",

        about_eyebrow:
            "KOKOS-LAB · ABOUT",

        about_hero_title:
            "AI-assisted software <span>development.</span>",

        about_hero_desc:
            "I build practical digital products — web applications and native iOS apps in Swift — with AI-assisted development, combining cloud models, local models, and hands-on code review.",

        about_meta_name_label:
            "NAME",

        about_meta_focus_label:
            "CURRENT FOCUS",

        about_meta_focus:
            "Software · AI · iOS · Swift · SwiftUI · JavaScript · React · TypeScript · 3D",

        about_intro_kicker:
            "PROFESSIONAL PROFILE",

        about_intro_title:
            "Turning ideas into useful software.",

        about_intro_desc:
            "I combine product thinking, modern web development, and AI-assisted workflows to build and improve digital products.",

        about_intro_text_1:
            "I’m Tornike Dolidze, a software developer focused on building web applications, native iOS apps with Swift and SwiftUI, interactive interfaces, and practical digital tools.",

        about_intro_text_2:
            "I work with AI as a development partner — using cloud and local models for research, implementation, debugging, and review while keeping testing and understanding of the code central to the process.",

        about_education_kicker:
            "EDUCATION",

        about_education_title:
            "The academic path behind the work.",

        about_education_desc:
            "A combination of social sciences, psychology, and emerging technology.",

        education_1_label:
            "BACHELOR'S DEGREE",

        education_1_title:
            "International Relations",

        education_1_desc:
            "Academic background in international relations and global affairs.",

        education_2_label:
            "DOCTORATE",

        education_2_title:
            "Psychology",

        education_2_desc:
            "Academic work focused on psychology, human behavior, and cognition.",

        education_3_label:
            "CURRENT PROGRAM",

        education_3_title:
            "Neuroengineering",

        education_3_desc:
            "Currently studying the intersection of neuroscience and engineering.",

        about_certification_kicker:
            "CERTIFICATION",

        about_certification_title:
            "Visual technology and 3D.",

        certification_label:
            "PROFESSIONAL CERTIFICATE",

        certification_title:
            "3D Graphics",

        certification_desc:
            "Professional certification in 3D graphics and digital visualization.",

        about_focus_kicker:
            "AREAS OF FOCUS",

        about_focus_title:
            "Where curiosity becomes projects.",

        about_focus_desc:
            "The fields I am currently exploring, developing, and combining.",

        focus_ai_title:
            "Artificial Intelligence",

        focus_ai_desc:
            "Building and training local AI systems and experimenting with generative models.",

        focus_software_title:
            "Software Development",

        focus_software_desc:
            "Developing applications, tools, and digital products.",

        focus_3d_title:
            "3D & Visualization",

        focus_3d_desc:
            "Creating 3D assets, environments, visualizations, and digital experiences.",

        focus_games_title:
            "Game Development",

        focus_games_desc:
            "Creating original game concepts, worlds, systems, and experiences.",

        about_projects_kicker:
            "CURRENT PROJECTS",

        about_projects_title:
            "Ideas currently taking shape.",

        about_projects_desc:
            "Personal projects that are currently being designed, developed, and explored.",

        project_1_status:
            "IN DEVELOPMENT",

        project_2_status:
            "IN DEVELOPMENT",

        project_3_status:
            "IN DEVELOPMENT",

        project_ai_desc:
            "Building and training local artificial intelligence systems.",

        about_goals_kicker:
            "FUTURE",

        about_goals_title:
            "Building at the edge of disciplines.",

        about_goals_desc:
            "My long-term goal is to explore the relationship between artificial intelligence, neuroscience, software, visual computing, and creative technology.",

        about_goals_label:
            "ALWAYS BUILDING",

        stack_kicker: "TECH STACK & TOOLING",
        stack_title: "The tools behind the work.",
        stack_intro: "A practical toolkit for building, testing, iterating, and shipping software — with AI integrated into the workflow.",
        stack_ios_label: "iOS / MOBILE",
        stack_ios_title: "Native iOS apps",
        stack_ios_desc: "iPhone and iPad apps built with Swift and SwiftUI — from interface and app logic to testing in the simulator and on device.",
        stack_frontend_label: "FRONTEND",
        stack_frontend_title: "Web interfaces",
        stack_frontend_desc: "Responsive interfaces, component-based UI, and interactive browser experiences.",
        stack_backend_label: "BACKEND & INTEGRATION",
        stack_backend_title: "Application functionality",
        stack_backend_desc: "Connecting interfaces to APIs, data services, and application workflows.",
        stack_delivery_label: "DEVELOPMENT & DELIVERY",
        stack_delivery_title: "Build and ship",
        stack_delivery_desc: "Developing locally, managing code, checking behavior, and deploying web demos.",
        ai_workspace_kicker: "AI MODEL WORKSPACE",
        ai_workspace_title: "Cloud intelligence. Local control.",
        ai_workspace_intro: "I work with both hosted models and locally run models, choosing the right environment for research, coding, experimentation, and privacy-conscious workflows.",
        ai_cloud_label: "CLOUD MODELS",
        ai_cloud_title: "Hosted AI assistants",
        ai_cloud_desc: "Using cloud models for planning, code generation, technical research, debugging, architecture discussions, and reviewing implementation options.",
        ai_local_label: "LOCAL MODELS",
        ai_local_title: "LM Studio & local inference",
        ai_local_desc: "Running and testing local language models through LM Studio, comparing responses, and using local inference for coding and model experimentation.",
        ai_workspace_note: "AI-generated output is a starting point, not an unquestioned result. I review the code, verify behavior, troubleshoot errors, and refine the implementation.",
        workflow_kicker: "HOW I WORK",
        workflow_title: "A clear loop from idea to release.",
        workflow_intro: "AI helps accelerate parts of the process; structure, testing, and decisions keep the work grounded.",
        workflow_step1_title: "Understand", workflow_step1_desc: "Clarify the goal, users, constraints, and expected functionality.",
        workflow_step2_title: "Plan", workflow_step2_desc: "Break work into manageable tasks and select a practical approach.",
        workflow_step3_title: "Build with AI", workflow_step3_desc: "Use cloud or local models to assist implementation and explore alternatives.",
        workflow_step4_title: "Review & test", workflow_step4_desc: "Inspect code, run the application, test user flows, and fix issues.",
        workflow_step5_title: "Refine & ship", workflow_step5_desc: "Improve usability, responsiveness, and reliability, then deploy and document.",
        about_ai_kicker:
            "AI & DEVELOPMENT",

        about_ai_title:
            "Programming with artificial intelligence.",

        about_ai_intro:
            "I see artificial intelligence as a development partner that can accelerate the way software is designed, written, tested, and improved.",

        about_ai_main_label:
            "MY APPROACH",

        about_ai_main_title:
            "AI expands the developer's capabilities.",

        about_ai_main_text:
            "Used thoughtfully, AI can reduce repetitive work, accelerate experimentation, help identify problems, explain unfamiliar code, and make it easier to explore different technical solutions.",

        ai_benefit_1_title:
            "Faster Development",

        ai_benefit_1_desc:
            "AI can accelerate repetitive coding tasks and help turn ideas into working prototypes faster.",

        ai_benefit_2_title:
            "Better Exploration",

        ai_benefit_2_desc:
            "Different approaches, architectures, and solutions can be explored quickly before choosing the right direction.",

        ai_benefit_3_title:
            "Learning & Understanding",

        ai_benefit_3_desc:
            "AI can explain unfamiliar code, technologies, and concepts while supporting continuous learning.",

        ai_benefit_4_title:
            "Code Improvement",

        ai_benefit_4_desc:
            "Existing code can be reviewed, refactored, optimized, and improved with an additional layer of analysis.",

        about_ai_note:
            "AI assists the process — the developer remains responsible for the architecture, decisions, verification, and final result.",

        about_experience_kicker:
            "EXPERIENCE",

        about_experience_title:
            "Turning ideas into working digital products.",

        about_experience_desc:
            "Practical experience working with clients, primarily internationally, on websites and existing digital products.",

        experience_label:
            "FREELANCE / INDEPENDENT WORK",

        experience_title:
            "Web Development & Code Improvement",

        experience_desc:
            "I work with clients, primarily from international markets, to build and improve websites and digital products.",

        experience_desc_2:
            "My work includes developing websites from the ground up, improving existing codebases, refining functionality and structure, fixing issues, and helping clients turn their ideas into functional digital experiences.",

        experience_skill_web:
            "Web Development",

        experience_skill_ios:
            "iOS Development",

        experience_skill_code:
            "Code Improvement",

        about_cta_kicker:
            "KOKOS-LAB",

        about_cta_title:
            "Let's talk about what your team is building.",

        about_cta_desc:
            "Explore the projects or get in touch to start something new.",

        about_cta_button:
            "Get in touch",

        consult_back:
            "Back to Web Development",

        consult_kicker:
            "FREE CONSULTATION",

        consult_title:
            "Free Consultation",

        consult_desc:
            "Book a free, no-obligation call to discuss your project. Read the FAQs below to prepare, then reach out!",

        consult_brand:
            "KOKOS-LAB",

        faq_kicker:
            "BEFORE WE START",

        faq_main_title:
            "Frequently Asked Questions",

        faq_q1:
            "How long does the consultation take?",

        faq_a1:
            "Usually between 15 to 30 minutes. We'll discuss your goals, target audience, and preferred design style.",

        faq_q2:
            "What should I prepare beforehand?",

        faq_a2:
            "Just a basic idea of what you want your website to achieve. If you have links to websites you like, that's a big plus!",

        faq_q3:
            "Is it really free?",

        faq_a3:
            "Yes! The initial consultation is 100% free to see if we are a good fit for your project.",

        consult_contact_kicker:
            "LET'S TALK",

        consult_contact_ready:
            "Ready to start? Contact me:",

        consult_email_label:
            "EMAIL",

        consult_phone_label:
            "PHONE",

        consult_messaging_label:
            "MESSAGING",

        consult_messaging_value:
            "WhatsApp",

        consultation_name_placeholder:
            "Your name",

        consultation_email_placeholder:
            "Your email",

        consultation_message_placeholder:
            "Tell me about your project...",

        cont_back_home:
            "Back to Home",

        cont_kicker:
            "CONTACT",

        cont_title:
            "Let's talk.",

        cont_desc:
            "Have a project in mind, need help with an existing website, or simply want to discuss an idea? Get in touch.",

        cont_get_in_touch:
            "GET IN TOUCH",

        cont_talk_title:
            "The consultation<br><span>is free.</span>",

        cont_create_title:
            "Let's create<br><span>something.</span>",

        cont_talk_desc:
            "Tell me about your idea and goals. Together we'll work out the best way to build it, with no obligation.",

        cont_email_label:
            "EMAIL",

        cont_phone_label:
            "PHONE",

        cont_message_label:
            "MESSAGE",

        cont_name_label:
            "NAME",

        cont_name_placeholder:
            "John Doe",

        cont_email_placeholder:
            "john@example.com",

        cont_message_placeholder:
            "Tell me about your project...",

        cont_send:
            "Send via Email",

        cont_send_message:
            "Send a Message",

        cont_form_desc:
            "Tell me a little about your project and I'll get back to you.",

        cont_lbl_name:
            "Your Name",

        cont_lbl_email:
            "Email Address",

        cont_lbl_message:
            "How can I help you?",

        cont_placeholder_name:
            "John Doe",

        cont_placeholder_email:
            "john@example.com",

        cont_placeholder_message:
            "Tell me about your project...",

        cont_btn_send:
            "Send message",

        cont_form_note:
            "Your details are used only to reply to you.",

        cont_follow_connect:
            "Follow & Connect",

        cont_success:
            "Your message has been prepared successfully.",

        footer_consultation:
            "Consultation",

        footer_contact:
            "Contact",

        footer_rights:
            "© 2026 KOKOS-LAB. All rights reserved.",

        web_section_kicker:
            "WEB DEVELOPMENT",

        web_hero_title:
            "Modern Websites<br>Built to Grow Your Business",

        web_hero_desc:
            "I create fast, responsive, and modern websites that combine clean design with reliable performance. Every project is crafted to help your business stand out online.",

        btn_back:
            "Back",

        btn_get_consultation:
            "GET A FREE CONSULTATION",

        pricing_title:
            "Choose the Right Package",

        pricing_subtitle:
            "Every website is built with performance, responsiveness, and clean design in mind.",

        plan_starter_title:
            "🚀 Starter",

        plan_starter_pages:
            "1–3 Pages",

        lbl_included:
            "Included",

        feat_responsive:
            "Responsive Design",

        feat_clean_code:
            "Clean Code",

        feat_contact_form:
            "Contact Form",

        feat_fast_delivery:
            "Fast Delivery",

        lbl_perfect_for:
            "Perfect For",

        target_freelancers:
            "Freelancers",

        target_personal:
            "Personal Websites",

        target_small_biz:
            "Small Businesses",

        lbl_starting_from:
            "Starting From",

        btn_view_details:
            "View Details",

        plan_business_title:
            "💼 Business",

        plan_business_pages:
            "4–8 Pages",

        feat_everything_starter:
            "Everything in Starter",

        feat_gallery:
            "Gallery",

        feat_themes:
            "Dark & Light Themes",

        feat_maps:
            "Google Maps",

        feat_seo:
            "SEO",

        target_restaurants:
            "Restaurants",

        target_companies:
            "Companies",

        target_agencies:
            "Agencies",

        plan_premium_title:
            "👑 Premium",

        plan_premium_pages:
            "Unlimited Pages",

        badge_popular:
            "Most Popular",

        badge_most_popular:
            "Most Popular",

        feat_everything_business:
            "Everything in Business",

        feat_cms:
            "Content Management System",

        feat_adv_seo:
            "Advanced SEO",

        feat_perf_opt:
            "Performance Optimization",

        feat_docs:
            "Documentation",

        feat_analytics:
            "Analytics Integration",

        target_large_companies:
            "Large Companies",

        target_ecommerce:
            "E-commerce",

        plan_custom_title:
            "🛠️ Custom",

        plan_custom_sub:
            "Tailored to Your Needs",

        feat_figma:
            "Figma to Website",

        feat_custom_features:
            "Custom Features",

        feat_custom_uiux:
            "Custom UI/UX",

        feat_complex_int:
            "Complex Integrations",

        feat_everything_premium:
            "Everything in Premium",

        target_startups:
            "Startups",

        target_unique_proj:
            "Unique Projects",

        target_your_designs:
            "Your Designs",

        lbl_price_based_on:
            "Price Based On",

        val_project_scope:
            "Project Scope",

        btn_lets_talk:
            "Let's Talk",

        plan_ecommerce_title:
            "🛒 E-commerce",

        plan_ecommerce_sub:
            "Complete Online Store",

        feat_ecommerce_catalog:
            "Product Catalog",

        feat_ecommerce_cart:
            "Shopping Cart",

        feat_ecommerce_checkout:
            "Checkout System",

        feat_ecommerce_payment:
            "Payment Integration",

        feat_ecommerce_orders:
            "Order Management",

        feat_ecommerce_mobile:
            "Mobile-Optimized Store",

        feat_ecommerce_admin:
            "Admin Panel",

        target_online_shops:
            "Online Shops",

        target_product_brands:
            "Product Brands",

        target_retail_businesses:
            "Retail Businesses",

        why_kicker:
            "WHY KOKOS-LAB",

        why_title:
            "A website should do more than simply exist.",

        why_desc:
            "It should communicate your value, guide your visitors, and make your business look as professional online as it is in real life.",

        why_performance_title:
            "Performance",

        why_performance_desc:
            "Fast-loading pages, optimized assets, responsive layouts, and clean front-end implementation.",

        why_responsive_title:
            "Responsive by Design",

        why_responsive_desc:
            "Your website is designed to work properly across phones, tablets, laptops, and desktop screens.",

        process_kicker:
            "THE PROCESS",

        process_title:
            "From idea to launch.",

        process_discovery_title:
            "Discovery",

        process_discovery_desc:
            "We discuss your business, goals, audience, references, and project requirements.",

        process_structure_title:
            "Structure",

        process_structure_desc:
            "We define the pages, content hierarchy, user flow, and visual direction.",

        process_development_title:
            "Development",

        process_development_desc:
            "The approved direction becomes a polished, responsive, and functional website.",

        process_launch_title:
            "Launch",

        process_launch_desc:
            "Final testing, optimization, deployment, and handover.",

        cta_kicker:
            "READY TO START?",

        cta_title:
            "Let's build your website.",

        cta_desc:
            "Tell me about your project and I'll help you choose the right approach.",

// COURSES PAGE TRANSLATIONS
        courses_page_title: "KOKOS-LAB | 3D Courses",
        course_kicker: "EDUCATION & MENTORSHIP",
        course_hero_title: "Master the <span>3D World</span> & Become Part of a Global Industry",
        course_hero_desc: "Learn Blender from zero to real 3D work: modeling, materials, lighting and rendering. A practical program that ends with a final project of your own.",

        // BENTO GRID CARDS
        blender_card1_title: "Why Choose Blender?",
        blender_card1_desc: "Blender is an indisputable game-changer in the industry today. It is a completely free, open-source ecosystem backed and used by world-leading studios including Ubisoft, Epic Games, and AWS. The software seamlessly unifies polygonal modeling, digital sculpting, texturing, animation, and real-time rendering (EEVEE & Cycles) under one roof. Master Blender and you operate free from expensive licenses with access to infinite creative tools.",

        blender_card2_title: "Vast Industry Applications",
        blender_card2_desc: "The career of a 3D artist goes far beyond game development. Today, 3D specialists are vital across Game Dev, Film & VFX, Product Commercials (Motion Design), Architectural Visualization, 3D Printing, and Metaverse/AR-VR technologies. Any brand looking to showcase products in pristine visual detail without expensive camera setups relies heavily on skilled 3D designers.",

        blender_card3_title: "High Income & Global Freelancing",
        blender_card3_desc: "3D graphics remains one of the highest-paying remote careers globally. Since digital assets know no borders, you aren't restricted to your local market. Armed with a solid portfolio built during this course, you can directly launch onto international platforms like Upwork, Fiverr, ArtStation, and CGITrader, working with US and European clients where hourly rates range from $25 to $75+.",

        course_select_kicker: "CHOOSE YOUR PATH",
        course_section_title: "Select Your Training Program",
        course_section_desc: "Our courses are 100% focused on practical knowledge and real project workflows. Choose your preferred intensity and start building.",
        course_includes_title: "What you will learn:",
        course_btn_register: "Enroll in Course",

        // COURSE 01 (12 POINTS)
        course_1_title: "Modeling Basics",
        course_1_duration: "10 Lectures · 2 Meetings per week",
        course_1_cert: "Certificate issued upon completion",
        course_1_p1: "Installing Blender, customizing workspace UI, and activating essential Add-ons",
        course_1_p2: "3D space navigation, object imports, transformations, and Pivot Point control",
        course_1_p3: "Core & advanced Low-Poly modeling tools (Extrude, Inset, Bevel, Loop Cut)",
        course_1_p4: "Polygonal topology fundamentals and mesh cleanliness (Quads vs N-Gons)",
        course_1_p5: "Modifier Stack system: Mirror, Subdivision Surface, Boolean, and Array",
        course_1_p6: "Texturing & PBR material basics (Principled BSDF, Roughness, Metallic)",
        course_1_p7: "UV Unwrapping principles, Seams management, and proper Texture Mapping",
        course_1_p8: "Studio lighting setup (3-Point Lighting) and scene atmosphere creation",
        course_1_p9: "Working with cameras: Focal Length, Depth of Field, and cinematic framing",
        course_1_p10: "EEVEE & Cycles render engines configuration and selection strategy",
        course_1_p11: "Final high-resolution image rendering and post-processing in Compositor",
        course_1_p12: "First portfolio project preparation and multi-format export (FBX/OBJ)",

        // COURSE 02 (22 POINTS)
        course_2_title: "Modeling + Sculpting",
        course_2_duration: "12 Lectures · 3 Meetings per week",
        course_2_badge: "PRO COURSE",
        course_2_cert: "Certificate + Recommendation Letter",
        course_2_p1: "Setting up a professional Blender production environment and workflow",
        course_2_p2: "Object importing, composition, and accurate proportion blocking (Blocking out)",
        course_2_p3: "Complex Hard-Surface modeling techniques for detailed assets",
        course_2_p4: "Subdivision Surface modeling and supporting loops topology control",
        course_2_p5: "In-depth Sculpting Mode overview, custom brushes, and Dyntopo usage",
        course_2_p6: "Digital sculpting of organic shapes, characters, or highly detailed assets",
        course_2_p7: "Remesh technologies and sculpt mesh preparation for retopology",
        course_2_p8: "Professional Retopology workflow (converting High-Poly to clean Low-Poly)",
        course_2_p9: "Complex UV Unwrapping, proper Seam distribution, and UV Packing optimization",
        course_2_p10: "Texture Baking process: Baking Normal Maps, AO, and Curvature maps",
        course_2_p11: "Basic & advanced PBR texturing nodes in the Shader Editor",
        course_2_p12: "Creating fully procedural textures using Node groups (Noise, Voronoi, Bump)",
        course_2_p13: "Professional lighting setup & atmospheric effects (Volumetrics, Fog, HDRI)",
        course_2_p14: "Advanced lighting, reflections, and complex shaders (Glass, Subsurface Scattering)",
        course_2_p15: "Constructing hybrid 3D scenes and detailed Environment Design",
        course_2_p16: "Camera animation and cinematic camera movement techniques",
        course_2_p17: "Introduction to Particle Systems & Geometry Nodes (Foliage, Instancing)",
        course_2_p18: "Cycles Render Engine optimization, sampling, and Denoising techniques",
        course_2_p19: "Post-production in Compositor: Color Grading, Glare, Depth Maps & FX",
        course_2_p20: "Final high-end 3D rendering and cinematic video/image export",
        course_2_p21: "Preparing 3D assets for Game Engines (Unreal Engine / Unity) or 3D Printing",
        course_2_p22: "Building an international portfolio (ArtStation/Behance) and freelancing strategy",

        // FINAL PROJECT & CERTIFICATION
        final_project_badge: "CERTIFICATION STEP",
        final_project_title: "1-Week <span>Final Project</span> & Certification",
        final_project_desc: "Upon completing the theoretical and practical modules of the course, every student receives an individual 1-week final assignment. This serves as a real-world exam where you will apply all the techniques and skills acquired during the course.",
        final_step_1_title: "Brief & Assignment",
        final_step_1_desc: "You receive an individual project brief detailing requirements, creative direction, technical specs, and delivery deadlines.",
        final_step_2_title: "1-Week Execution",
        final_step_2_desc: "Over 7 days, you independently build your project (modeling, texturing, lighting, rendering) with periodic mentor check-ins.",
        final_step_3_title: "Evaluation & Certificate",
        final_step_3_desc: "Upon successful review, you are awarded the official KOKOS-LAB Certificate and the project becomes a highlighted piece in your personal portfolio.",


        // SOFTWARE DEVELOPER OPPORTUNITY

        opportunity_eyebrow:
            "SOFTWARE DEVELOPMENT · OPEN TO OPPORTUNITIES",

        opportunity_title:
            "Let's build products that solve real problems.",

        opportunity_intro:
            "I'm looking to collaborate with a company as a Software Developer, contributing to the development of new products, the improvement of existing systems, and the creation of software tailored to real business needs.",

        opportunity_card1_title:
            "Build new products",

        opportunity_card1_text:
            "Develop applications and digital products from the ground up, from the initial concept to a working solution.",

        opportunity_card2_title:
            "Improve existing systems",

        opportunity_card2_text:
            "Extend existing products, improve functionality, resolve technical problems, and make software more effective.",

        opportunity_card3_title:
            "Turn workflows into software",

        opportunity_card3_text:
            "Identify repetitive tasks and business needs that can be addressed through practical, purpose-built applications.",

        opportunity_card4_title:
            "Solve technical challenges",

        opportunity_card4_text:
            "Analyze technical problems, explore different approaches, and develop reliable solutions that improve the product and the overall user experience.",

        opportunity_approach_label:
            "HOW I APPROACH DEVELOPMENT",

        opportunity_approach_title:
            "Understand the problem. Build the right solution.",

        opportunity_approach_text:
            "My approach starts with understanding the actual problem, the people who will use the product, and the outcome the business needs. From there, I focus on building, testing, and improving a solution that serves its purpose.",

        opportunity_workstyle_label:
            "PREFERRED WORKING MODEL",

        opportunity_workstyle_title:
            "Hybrid collaboration. Ready to contribute.",

        opportunity_workstyle_text:
            "I am interested in a hybrid Software Developer role in Tbilisi: primarily focused work with in-person collaboration when the team needs it. I can contribute a full 8-hour workday and want to grow through real product work and team collaboration.",

        opportunity_tag1:
            "Hybrid · Tbilisi",

        opportunity_tag2:
            "8-hour workday",

        opportunity_tag3:
            "Long-term collaboration",

        opportunity_cta_title:
            "Have a product in mind?",

        opportunity_cta_text:
            "Let's discuss your team's needs and how I could contribute.",

        opportunity_cta_contact:
            "Discuss an opportunity",

        opportunity_cta_projects:
            "Explore my projects",

            
opportunity_process_label:
    "DEVELOPMENT PROCESS",

opportunity_process_title:
    "Build. Research. Test. Improve.",

opportunity_process_text:
    "I use AI-assisted development tools to support research, explore solutions, accelerate workflows, and evaluate different approaches. I test functionality, verify results, identify issues, and review quality before considering a development stage complete. Development doesn't stop at the initial release — I continue refining functionality, fixing issues, and introducing improvements through ongoing testing and updates.",


    
project_papers_title:
    "PAPERS",

project_papers_desc:
    "A modern macOS writing application focused on page-based editing and a refined user experience.",

project_papers_preview:
    "A focused writing experience.",

    
    project_live_status:
    "LIVE DEMO",

project_development_status:
    "IN DEVELOPMENT",

project_businessos_title:
    "BusinessOS",

project_businessos_desc:
    "A business management platform for organizing employees, projects, tasks, and workflows.",

project_aurelia_title:
    "AURELIA — Fine Jewelry",

project_aurelia_desc:
    "An elegant jewelry storefront featuring product discovery, search and filtering, product details, shopping cart interactions, and a demo checkout experience.",

project_appointly_title:
    "Appointly",

project_appointly_desc:
    "A booking and client management system with appointment scheduling, service management, a weekly calendar, and reporting.",

project_open_demo:
    "Open Live Demo",

project_preview_soon:
    "Project Preview Coming Soon",

project_aurelia_preview:
    "Fine Jewelry · Timeless Elegance",

project_appointly_preview:
    "Appointment booking and client management, in one workspace.",


    },


    ka: {

project_aurelia_title:
    "AURELIA — ძვირფასეულობა",

project_aurelia_desc:
    "დახვეწილი საიუველირო მაღაზია პროდუქციის დათვალიერების, ძიებისა და ფილტრაციის, დეტალური აღწერების, კალათისა და დემო შეკვეთის გაფორმების ფუნქციებით.",

project_aurelia_preview:
    "ძვირფასეულობა · მარადიული ელეგანტურობა",


project_live_status:
    "ცოცხალი დემო",

project_development_status:
    "დამუშავების პროცესში",

project_businessos_title:
    "BusinessOS",

project_businessos_desc:
    "ბიზნესის მართვის პლატფორმა თანამშრომლების, პროექტების, ამოცანებისა და სამუშაო პროცესების ორგანიზებისთვის.",

project_papers_title:
    "PAPERS",

project_appointly_title:
    "Appointly",

project_open_demo:
    "დემო ვერსიის გახსნა",

project_preview_soon:
    "პროექტის პრევიუ მალე",

project_papers_preview:
    "წერისთვის შექმნილი გარემო.",

project_appointly_preview:
    "ჯავშნები და კლიენტები — ერთ სამუშაო სივრცეში.",



        nav_home: "მთავარი",
        nav_about: "ჩემ შესახებ",
        nav_services: "სერვისები",
        nav_work: "მიდგომა",
        nav_contact: "კონტაქტი",
        nav_courses: "კურსები",
        home_projects_link: "შერჩეული პროექტების ნახვა",
        home_showcase_tag: "ბოლო ნამუშევარი · BusinessOS",
        cont_info_desc: "მომწერე ან დამირეკე — როგორც შენთვის მოსახერხებელია.",
        web_panel_title: "პაკეტები",
        web_panel_quote: "ინდივიდუალურად",
        web_panel_custom_meta: "შენს საჭიროებებზე მორგებული",
        web_panel_foot: "ყველა პაკეტში: რესპონსიული დიზაინი, სუფთა კოდი და უფასო კონსულტაცია დასაწყისში.",
        plan_ios_title: "📱 iOS და macOS აპი",
        plan_ios_sub: "iPhone, iPad და Mac",
        plan_ios_f1: "ნატიური აპი Swift-სა და SwiftUI-ზე",
        plan_ios_f2: "Apple-ის სტილის UI/UX დიზაინი",
        plan_ios_f3: "iCloud, შეტყობინებები და ვიჯეტები",
        plan_ios_f4: "TestFlight და App Store-ში გამოქვეყნება",
        plan_ios_f5: "მხარდაჭერა გაშვების შემდეგ",
        plan_ios_t2: "ბიზნესები, რომლებსაც აპი სჭირდებათ",
        plan_ios_t3: "პროდუქტიულობის აპები",
        plan_ios_more: "ჩემი აპების ნახვა",
        home_ios_kicker: "iOS და macOS დეველოპმენტი",
        home_ios_title: "აპლიკაციები iPhone-ის, iPad-ისა და Mac-ისთვის.",
        home_ios_desc: "ნატიური აპლიკაციები Swift-ითა და SwiftUI-ით — სწრაფი, სუფთა და ისეთი, როგორსაც Apple-ის მომხმარებლები ელიან.",
        home_ios_point_one: "ნატიური iOS და macOS აპლიკაციები Swift-ით და SwiftUI-ით",
        home_ios_point_two: "ინტერფეისის დიზაინი Apple-ის სტანდარტებით",
        home_ios_point_three: "iPhone, iPad და Mac — ერთი საერთო კოდიდან",
        home_ios_point_four: "iCloud სინქრონიზაცია, შეტყობინებები და ვიჯეტები",
        home_ios_point_five: "TestFlight ტესტირება და App Store-ზე გამოქვეყნება",
        home_ios_point_six: "განახლებები და მხარდაჭერა გაშვების შემდეგ",
        home_ios_more: "გაიგე მეტი",
        need_app_btn: "გჭირდება აპლიკაცია?",
        about_ios_kicker: "iOS და macOS აპლიკაციები",
        about_ios_title: "პროგრამები Apple-ის მოწყობილობებისთვის.",
        about_ios_desc: "ნატიური აპლიკაციები, რომლებსაც თავად ვქმნი — პირველი ესკიზიდან ბოლო პიქსელამდე.",
        about_ios_status: "macOS · v0.1 · დამუშავების პროცესში",
        about_papers_desc: "წერის აპლიკაცია წიგნებისა და დიდი დოკუმენტებისთვის. წერ რეალურ გვერდებზე, ხედავ ზუსტად ისე, როგორც დაბეჭდილი წიგნი გამოჩნდება, და მზადყოფნისას ახდენ ექსპორტს.",
        about_papers_f1: "რეალური A4, A5, Letter და საკუთარი ზომის გვერდები ცოცხალი დანომრვით",
        about_papers_f2: "სათაური, თავი, ქვესათაური და ტექსტი — ერთი დაკლიკებით",
        about_papers_f3: "სიები, ჩეკლისტები, ცხრილები, გვერდის გაწყვეტა და ნომრები",
        about_papers_f4: "კომენტარები, ძიება, თეგები და iCloud Drive",
        about_papers_f5: "ექსპორტი PDF-სა და Word-ში, Pages-ის ფაილების გახსნა",
        about_papers_f6: "აპის აიქონი Blender-ში დამოდელებული",
        about_papers_shot: "Papers: რედაქტორი სადემონსტრაციო თავით",
        about_papers_shot2: "Papers: ახალი წიგნის გვერდის ზომის არჩევა",
        about_chiplab_desc: "3D ხელსაწყო მრავალსართულიანი ჩიპების (3D-IC) დასაპროექტებლად. გეგმავ თითოეულ სართულს, ათავსებ ბირთვებს, ქეშს, მეხსიერებასა და TSV-ებს, და ფართობისა და სიმძლავრის შეფასებები მუშაობისას ახლდება.",
        about_chiplab_f1: "GPU-ზე დარენდერებული 3D ხედი — გაშლილი და რეალური სტეკი",
        about_chiplab_f2: "სართულები, ბლოკები, TSV, სიმძლავრისა და ფართობის შეფასება",
        about_chiplab_f3: "Blender-ის სტილის პანელები, მალსახმობები და ნავიგაცია",
        about_chiplab_f4: "გაზომვა, ზომები, undo / redo, პროექტის ფაილები",
        about_chiplab_f5: "სრულად ქართულ ენაზე",
        about_chiplab_shot: "ChipLab: ორსართულიანი ჩიპის სტეკი 3D-ში",
        about_ios_cta_title: "აპლიკაციის იდეა გაქვს?",
        about_ios_cta_desc: "მომიყევი. ერთად გავარკვევთ, რა სჭირდება, რამდენ ხანს გასტანს და რა ეღირება.",
        app_modal_kicker: "iOS და macOS აპლიკაციები",
        app_modal_title: "გჭირდება აპლიკაცია?",
        app_modal_desc: "ვქმნი ნატიურ აპლიკაციებს iPhone-ის, iPad-ისა და Mac-ისთვის — იდეიდან App Store-მდე. აი, რას მოიცავს და როგორ ვიმუშავებთ ერთად.",
        app_modal_inc_title: "რას მოიცავს",
        app_modal_inc_1_t: "დიზაინი",
        app_modal_inc_1_d: "ეკრანები, მომხმარებლის გზა და ინტერაქტიული პროტოტიპი — კოდის დაწერამდე.",
        app_modal_inc_2_t: "ნატიური დეველოპმენტი",
        app_modal_inc_2_d: "Swift და SwiftUI: სწრაფი, გლუვი და Apple-ის მოწყობილობებზე ბუნებრივი.",
        app_modal_inc_3_t: "საჭირო ფუნქციები",
        app_modal_inc_3_d: "ანგარიშები, გადახდები, iCloud სინქრონიზაცია, შეტყობინებები, ვიჯეტები, ოფლაინ რეჟიმი.",
        app_modal_inc_4_t: "App Store-ზე გაშვება",
        app_modal_inc_4_d: "TestFlight ბეტა, სქრინშოტები, მაღაზიის გვერდი და განხილვაზე გაგზავნა.",
        app_modal_inc_5_t: "მხარდაჭერა",
        app_modal_inc_5_d: "შესწორებები, განახლებები ახალი iOS-ისთვის და ახალი ფუნქციები გაშვების შემდეგ.",
        app_modal_proc_title: "როგორ ვმუშაობთ",
        app_modal_step_1_t: "უფასო კონსულტაცია",
        app_modal_step_1_d: "ვსაუბრობთ იდეაზე, მომხმარებლებსა და მიზანზე.",
        app_modal_step_2_t: "გეგმა და დიზაინი",
        app_modal_step_2_d: "ფუნქციების სია, ვადები, ფასი და პირველი ეკრანები.",
        app_modal_step_3_t: "შექმნა და ტესტირება",
        app_modal_step_3_d: "პროცესში სატესტო ვერსიებს საკუთარ iPhone-ზე იღებ.",
        app_modal_step_4_t: "გაშვება",
        app_modal_step_4_d: "ვაქვეყნებთ App Store-ზე და ვაგრძელებთ გაუმჯობესებას.",
        app_modal_cta_title: "ფასი აპლიკაციაზეა დამოკიდებული.",
        app_modal_cta_desc: "დავიწყოთ უფასო კონსულტაციით — ყოველგვარი ვალდებულების გარეშე, უბრალოდ მკაფიო გეგმა.",
        app_modal_cta_consult: "უფასო კონსულტაციის დაჯავშნა",
        app_modal_cta_contact: "დამიკავშირდი",
        app_modal_close: "დახურვა",
        about_portrait_alt: "თორნიკე დოლიძე",
        about_portrait_tag: "თბილისი · ღია ვარ პროექტებისთვის",
        about_cv_ka: "სივი ქართულად",
        about_cv_en: "სივი ინგლისურად",
        app_modal_work_title: "ჩემ მიერ შექმნილი აპები",
        app_modal_work_desc: "ორი საკუთარი Mac აპლიკაცია, ნულიდან აწყობილი. შენს აპსაც იგივე სიზუსტით შევქმნი.",
        app_work_idea: "იდეა",
        app_work_challenge: "გამოწვევა",
        app_work_stack: "ტექნოლოგიები",
        app_work_papers_lead: "წერის აპლიკაცია Mac-ისთვის, რომელიც წერისას ნამდვილ, დასაბეჭდ გვერდებს გაჩვენებს.",
        app_work_papers_idea: "ავტორები ჩვეულებრივ ერთ პროგრამაში წერენ, წიგნს კი მეორეში აკაბადონებენ. Papers ორივეს ერთ ფანჯარაში აკეთებს.",
        app_work_papers_challenge: "გვერდების გაწყვეტა, დანომრვა და სტილები ყოველ ასოზე სწორად უნდა განახლდეს, გრძელ დოკუმენტებშიც.",
        app_work_papers_stack: "Swift, SwiftUI და AppKit, iCloud Drive-ითა და PDF / Word ექსპორტით.",
        app_work_chiplab_lead: "საინჟინრო ხელსაწყო მრავალსართულიანი 3D ჩიპების დასაპროექტებლად, ცოცხალი 3D ხედით.",
        app_work_chiplab_idea: "ჩიპის სტეკის ვიზუალური დაგეგმვა: ყველა სართული, ბლოკი და ვია 3D-ში, ცხრილების ნაცვლად.",
        app_work_chiplab_challenge: "გლუვი რეალურ დროში 3D Mac-ზე: Vulkan-ის რენდერერი, რომელიც MoltenVK-ით Metal-ზე მუშაობს.",
        app_work_chiplab_stack: "C++20, Vulkan, Metal და Dear ImGui, სრულად ქართული ინტერფეისით.",
        app_work_more: "ორივე პროექტი დეტალურად",
        cont_form_sending: "იგზავნება…",
        cont_form_success: "მადლობა! შეტყობინება გაიგზავნა. პასუხს მითითებულ ელფოსტაზე მიიღებ.",
        cont_form_error: "შეტყობინება ვერ გაიგზავნა. სანაცვლოდ ელფოსტის აპი გაიხსნება.",
        consult_intro_desc: "მოკლე ზარი, რომ გავიგო შენი პროექტი, მიზნები და ბიუჯეტი — ყოველგვარი ვალდებულების გარეშე.",
        consult_cta_write: "მომწერე",
        consult_cta_call: "დამირეკე",
        course_cta_plans: "კურსების ნახვა",
        course_cta_ask: "კითხვა მაქვს",
        web_hire_note: "ეძებ დეველოპერს შენი კომპანიისთვის?",
        web_hire_link: "დეველოპერის პროფილი",

        home_page_title:
            "KOKOS-LAB | ვებ დეველოპმენტი და 3D ვიზუალიზაცია",

        web_page_title:
            "KOKOS-LAB | ვებ დეველოპმენტი",

        about_page_title:
            "ჩემ შესახებ — KOKOS-LAB",

        consult_page_title:
            "KOKOS-LAB | უფასო კონსულტაცია",

        cont_page_title:
            "KOKOS-LAB | კონტაქტი",

        home_eyebrow:
            "KOKOS-LAB · ციფრული სტუდია",

        home_hero_title:
            "ვებსაიტები და აპლიკაციები,<br>რომლებიც <span>გჭირდება.</span>",

        home_hero_desc:
            "ვქმნი თანამედროვე ვებსაიტებსა და 3D პროდუქტის ვიზუალიზაციებს, რომლებიც იდეებს დახვეწილ ციფრულ გამოცდილებად აქცევს.",

        home_hero_primary:
            "სერვისების ნახვა",

        home_hero_secondary:
            "დავიწყოთ საუბარი",

        home_person_name:
            "თორნიკე დოლიძე",

        home_person_role:
            "დეველოპერი · 3D არტისტი",

        home_trust_note:
            "შექმნილი დეტალების, წარმადობისა და მიზანმიმართულების გათვალისწინებით.",

        home_services_kicker:
            "რას ვაკეთებ",

        home_services_title:
            "სამი მიმართულება და ერთი კრეატიული სტუდია.",

        home_services_desc:
            "ინტერფეისიდან, რომელსაც შენი მომხმარებლები იყენებენ, ვიზუალებამდე, რომლებიც მათ დაამახსოვრდებათ.",

        service_web_title:
            "ვებ დეველოპმენტი",

        home_web_long_desc:
            "თანამედროვე, ადაპტირებადი და მაღალი წარმადობის ვებსაიტები, რომლებიც შენს მიზნებზე, კონტენტსა და აუდიტორიაზეა მორგებული.",

        home_view_service:
            "სერვისის ნახვა",

        home_3d_badge:
            "3D სერვისი",

        service_3d_title:
            "3D ვიზუალიზაცია",

        home_3d_long_desc:
            "რეალისტური პროდუქტის მოდელები და ვიზუალიზაციები, რომლებიც საშუალებას გაძლევს პროდუქტი კამერის წინ გამოჩენამდე წარმოადგინო.",

        home_talk_about_3d:
            "შეისწავლე Blender — ძლიერი, ინდუსტრიის სტანდარტის 3D პროგრამა",

        home_position_kicker:
            "რატომ KOKOS-LAB",

        home_position_title:
            "მაღალი ხარისხი, მაღალი წარმადობა.",

        home_position_desc:
            "თითოეული პროექტი სრულ გამოცდილებად განიხილება — პირველი იდეიდან და სტრუქტურიდან საბოლოო ადაპტირებად შედეგამდე.",

        home_point_one_title:
            "მიზანი პირველ ადგილზე",

        home_point_one_desc:
            "სტრუქტურა იწყება იმით, რისი მიღწევაც პროექტს სჭირდება.",

        home_point_two_title:
            "სუფთა შესრულება",

        home_point_two_desc:
            "ადაპტირებადი დიზაინი, სუფთა კოდი და ყურადღება მცირე დეტალების მიმართ.",

        home_point_three_title:
            "პირდაპირი თანამშრომლობა",

        home_point_three_desc:
            "პირდაპირ მუშაობ იმ ადამიანთან, რომელიც შენს პროექტს ქმნის.",

        home_process_kicker:
            "მიდგომა",

        home_process_title:
            "იდეიდან საბოლოო შედეგამდე.",

        home_process_one_title:
            "კვლევა და დაგეგმვა",

        home_process_one_desc:
            "ვიხილავთ შენს ბიზნესს, მიზნებს, აუდიტორიას, მაგალითებსა და პროექტის მოთხოვნებს.",

        home_process_two_title:
            "სტრუქტურა",

        home_process_two_desc:
            "ვსაზღვრავთ გვერდებს, კონტენტის იერარქიას, მომხმარებლის გზას და ვიზუალურ მიმართულებას.",

        home_process_three_title:
            "დეველოპმენტი",

        home_process_three_desc:
            "დამტკიცებული მიმართულება გარდაიქმნება დახვეწილ, ადაპტირებად და ფუნქციურ ვებსაიტად.",

        home_process_four_title:
            "გაშვება",

        home_process_four_desc:
            "საბოლოო ტესტირება, ოპტიმიზაცია, განთავსება და პროექტის გადმოცემა.",

        home_blender_kicker:
            "BLENDER-ის სასწავლო კურსი",

        home_blender_title:
            "შეისწავლე Blender.<br><span>შექმენი 3D-ში.</span>",

        home_blender_desc:
            "შეისწავლე Blender — ძლიერი, ინდუსტრიის სტანდარტის 3D პროგრამა. კურსის ფარგლებში გაეცნობი მოდელირებას, მასალებსა და ტექსტურებს, განათებას, კამერის გამართვასა და რენდერს პრაქტიკული სწავლების გზით.",

        home_blender_topic_model:
            "3D მოდელირება",

        home_blender_topic_materials:
            "მასალები და ტექსტურები",

        home_blender_topic_lighting:
            "განათება",

        home_blender_topic_render:
            "კამერა და რენდერი",

        home_blender_button:
            "გაეცანი Blender-ის კურსს",

        home_web_feature_kicker:
            "ვებ-დეველოპმენტი",

        home_web_feature_desc:
            "შენს მიზნებზე მორგებული ვებსაიტები და ვებაპლიკაციები — ადაპტური დიზაინით, გააზრებული მომხმარებლის გამოცდილებითა და გამართული ფუნქციონალით.",

        home_web_tag_one:
            "ადაპტური ვებსაიტები",

        home_web_tag_two:
            "ვებაპლიკაციები",

        home_web_tag_three:
            "UI და UX",

        home_web_feature_button:
            "გაეცანი ვებ-სერვისებს",

        home_cta_kicker:
            "მზად ხარ დასაწყებად?",

        home_cta_title:
            "შევქმნათ რაღაც, რაც მნიშვნელოვანია.",

        home_cta_desc:
            "მომიყევი შენი პროექტის შესახებ და ერთად ვიპოვოთ სწორი მიმართულება.",

        home_cta_button:
            "დავიწყოთ საუბარი",

        about_eyebrow:
            "KOKOS-LAB · ჩემ შესახებ",

        about_hero_title:
            "AI-ით მხარდაჭერილი პროგრამული <span>დეველოპმენტი.</span>",

        about_hero_desc:
            "ვქმნი პრაქტიკულ ციფრულ პროდუქტებს — ვებაპლიკაციებსა და Swift-ზე დაწერილ iOS აპლიკაციებს — AI-ით მხარდაჭერილი დეველოპმენტით, ქლაუდ და ლოკალური მოდელების გამოყენებით, კოდის შემოწმებასთან ერთად.",

        about_meta_name_label:
            "სახელი",

        about_meta_focus_label:
            "მიმდინარე ფოკუსი",

        about_meta_focus:
            "პროგრამული უზრუნველყოფა · AI · iOS · Swift · SwiftUI · JavaScript · React · TypeScript · 3D",

        about_intro_kicker:
            "პროფესიული პროფილი",

        about_intro_title:
            "იდეებიდან სასარგებლო პროგრამულ პროდუქტებამდე.",

        about_intro_desc:
            "ვაერთიანებ პროდუქტის ხედვას, თანამედროვე ვებდეველოპმენტსა და AI-ით მხარდაჭერილ სამუშაო პროცესს ციფრული პროდუქტების შესაქმნელად და გასაუმჯობესებლად.",

        about_intro_text_1:
            "მე ვარ თორნიკე დოლიძე — პროგრამული დეველოპერი, რომელიც ვებაპლიკაციებზე, Swift-ითა და SwiftUI-ით შექმნილ iOS აპლიკაციებზე, ინტერაქტიულ ინტერფეისებსა და პრაქტიკულ ციფრულ ხელსაწყოებზე მუშაობს.",

        about_intro_text_2:
            "AI-ს განვითარების პარტნიორად ვიყენებ — ქლაუდ და ლოკალურ მოდელებს კვლევისთვის, იმპლემენტაციისთვის, დებაგინგისა და კოდის გადახედვისთვის; ამ პროცესში ტესტირება და კოდის გააზრება მთავარ პრიორიტეტად რჩება.",

        about_education_kicker:
            "განათლება",

        about_education_title:
            "აკადემიური გზა, რომელიც ჩემს საქმიანობას ქმნის.",

        about_education_desc:
            "სოციალური მეცნიერებების, ფსიქოლოგიისა და თანამედროვე ტექნოლოგიების ერთობლიობა.",

        education_1_label:
            "ბაკალავრის ხარისხი",

        education_1_title:
            "საერთაშორისო ურთიერთობები",

        education_1_desc:
            "აკადემიური განათლება საერთაშორისო ურთიერთობებისა და გლობალური საკითხების მიმართულებით.",

        education_2_label:
            "დოქტორი",

        education_2_title:
            "ფსიქოლოგია",

        education_2_desc:
            "აკადემიური განათლება ფსიქოლოგიის, ადამიანის ქცევისა და კოგნიციის მიმართულებით.",

        education_3_label:
            "მიმდინარე პროგრამა",

        education_3_title:
            "ნეიროინჟინერია",

        education_3_desc:
            "ამჟამად ვსწავლობ ნეირომეცნიერებისა და ინჟინერიის გადაკვეთაზე.",

        about_certification_kicker:
            "სერტიფიკაცია",

        about_certification_title:
            "ვიზუალური ტექნოლოგიები და 3D.",

        certification_label:
            "პროფესიული სერტიფიკატი",

        certification_title:
            "3D გრაფიკა",

        certification_desc:
            "პროფესიული სერტიფიკატი 3D გრაფიკისა და ციფრული ვიზუალიზაციის მიმართულებით.",

        about_focus_kicker:
            "მიმდინარე მიმართულებები",

        about_focus_title:
            "სადაც ცნობისმოყვარეობა პროექტებად იქცევა.",

        about_focus_desc:
            "სფეროები, რომლებსაც ამჟამად ვიკვლევ, ვავითარებ და ერთმანეთთან ვაერთიანებ.",

        focus_ai_title:
            "ხელოვნური ინტელექტი",

        focus_ai_desc:
            "ლოკალური AI სისტემების აგება და წვრთნა და გენერაციულ მოდელებთან ექსპერიმენტები.",

        focus_software_title:
            "პროგრამული უზრუნველყოფა",

        focus_software_desc:
            "აპლიკაციების, ხელსაწყოებისა და ციფრული პროდუქტების შექმნა.",

        focus_3d_title:
            "3D და ვიზუალიზაცია",

        focus_3d_desc:
            "3D ასეტების, გარემოების, ვიზუალიზაციებისა და ციფრული გამოცდილებების შექმნა.",

        focus_games_title:
            "თამაშების დეველოპმენტი",

        focus_games_desc:
            "ღია სამყაროს თამაშების იდეების, სამყაროების, სისტემებისა და გამოცდილებების შექმნა.",

        about_projects_kicker:
            "მიმდინარე პროექტები",

        about_projects_title:
            "იდეები, რომლებიც ახლა ფორმას იძენს.",

        about_projects_desc:
            "პირადი პროექტები, რომლებიც ამჟამად იგეგმება, იქმნება და ვითარდება.",

        project_1_status:
            "დამუშავების პროცესში",

        project_2_status:
            "დამუშავების პროცესში",

        project_3_status:
            "დამუშავების პროცესში",

        project_ai_desc:
            "ლოკალური ხელოვნური ინტელექტის სისტემების აგება და წვრთნა.",

        project_papers_desc:
            "თანამედროვე დოკუმენტების აპლიკაცია macOS-ისთვის.",

        project_appointly_desc:
            "ჯავშნებისა და კლიენტების მართვის სისტემა სერვისების მართვით, კვირის კალენდრითა და ანგარიშგებით.",

        about_goals_kicker:
            "მომავალი",

        about_goals_title:
            "ჩემი სამომავლო მიზნები",

        about_goals_desc:
            "ჩემი გრძელვადიანი მიზანია შევისწავლო ხელოვნური ინტელექტის, ნეირომეცნიერების, პროგრამული უზრუნველყოფის, ვიზუალური გამოთვლებისა და ტექნოლოგიების ურთიერთკავშირი.",

        about_goals_label:
            "ყოველთვის ვქმნი",

        stack_kicker: "ტექნოლოგიები და ხელსაწყოები",
        stack_title: "ხელსაწყოები, რომლებითაც ვმუშაობ.",
        stack_intro: "პრაქტიკული ტექნოლოგიური ნაკრები პროგრამული პროდუქტების შესაქმნელად, შესამოწმებლად, გასაუმჯობესებლად და გასაშვებად — AI ინტეგრირებულია სამუშაო პროცესში.",
        stack_ios_label: "iOS / მობილური",
        stack_ios_title: "iOS აპლიკაციები",
        stack_ios_desc: "ნატიური iPhone და iPad აპლიკაციები Swift-ითა და SwiftUI-ით — ინტერფეისიდან და აპის ლოგიკიდან სიმულატორსა და მოწყობილობაზე ტესტირებამდე.",
        stack_frontend_label: "FRONTEND",
        stack_frontend_title: "ვებინტერფეისები",
        stack_frontend_desc: "ადაპტირებადი ინტერფეისები, კომპონენტებზე დაფუძნებული UI და ინტერაქტიული ვებგამოცდილება.",
        stack_backend_label: "BACKEND და ინტეგრაცია",
        stack_backend_title: "აპლიკაციის ფუნქციონალი",
        stack_backend_desc: "ინტერფეისების API-ებთან, მონაცემთა სერვისებთან და აპლიკაციის სამუშაო პროცესებთან დაკავშირება.",
        stack_delivery_label: "დეველოპმენტი და გამოშვება",
        stack_delivery_title: "შექმნა და გაშვება",
        stack_delivery_desc: "ლოკალური დეველოპმენტი, კოდის მართვა, ფუნქციონალის შემოწმება და ვებდემოებზე განთავსება.",
        ai_workspace_kicker: "AI მოდელების სამუშაო გარემო",
        ai_workspace_title: "ქლაუდის შესაძლებლობები. ლოკალური კონტროლი.",
        ai_workspace_intro: "ვმუშაობ როგორც ჰოსტირებულ, ისე ლოკალურად გაშვებულ მოდელებთან და გარემოს ვარჩევ კვლევის, კოდირების, ექსპერიმენტებისა და მონაცემთა კონფიდენციალურობის საჭიროების მიხედვით.",
        ai_cloud_label: "ქლაუდ მოდელები",
        ai_cloud_title: "ჰოსტირებული AI ასისტენტები",
        ai_cloud_desc: "ქლაუდ მოდელებს ვიყენებ დაგეგმვისთვის, კოდის გენერირებისთვის, ტექნიკური კვლევისთვის, დებაგინგისთვის, არქიტექტურის განხილვისა და იმპლემენტაციის ვარიანტების შესაფასებლად.",
        ai_local_label: "ლოკალური მოდელები",
        ai_local_title: "LM Studio და ლოკალური ინფერენსი",
        ai_local_desc: "LM Studio-ს საშუალებით ლოკალური ენობრივი მოდელების გაშვება და ტესტირება, პასუხების შედარება და ლოკალური ინფერენსის გამოყენება კოდირებისა თუ მოდელებზე ექსპერიმენტებისთვის.",
        ai_workspace_note: "AI-ის მიერ გენერირებული შედეგი საწყისი წერტილია და არა ბრმად მისაღები პასუხი. კოდს ვამოწმებ, ფუნქციონალს ვადასტურებ, შეცდომებს ვიძიებ და იმპლემენტაციას ვაუმჯობესებ.",
        workflow_kicker: "როგორ ვმუშაობ",
        workflow_title: "იდეიდან გამოშვებამდე მკაფიო ციკლი.",
        workflow_intro: "AI პროცესის ნაწილებს აჩქარებს; სტრუქტურა, ტესტირება და გააზრებული გადაწყვეტილებები კი სამუშაოს სანდოს ხდის.",
        workflow_step1_title: "გაგება", workflow_step1_desc: "მიზნის, მომხმარებლების, შეზღუდვებისა და მოსალოდნელი ფუნქციონალის დაზუსტება.",
        workflow_step2_title: "დაგეგმვა", workflow_step2_desc: "სამუშაოს მართვად ამოცანებად დაყოფა და პრაქტიკული მიდგომის შერჩევა.",
        workflow_step3_title: "შექმნა AI-სთან", workflow_step3_desc: "ქლაუდ ან ლოკალური მოდელების გამოყენება იმპლემენტაციისა და ალტერნატივების შესასწავლად.",
        workflow_step4_title: "გადახედვა და ტესტირება", workflow_step4_desc: "კოდის შემოწმება, აპლიკაციის გაშვება, მომხმარებლის სცენარების ტესტირება და ხარვეზების გამოსწორება.",
        workflow_step5_title: "დახვეწა და გაშვება", workflow_step5_desc: "გამოყენებადობის, ადაპტირებადობისა და სანდოობის გაუმჯობესება, შემდეგ კი განთავსება და დოკუმენტირება.",
        about_ai_kicker:
            "AI და დეველოპმენტი",

        about_ai_title:
            "პროგრამირება ხელოვნურ ინტელექტთან ერთად.",

        about_ai_intro:
            "ხელოვნურ ინტელექტს ვუყურებ როგორც დეველოპმენტის პარტნიორს, რომელსაც შეუძლია პროგრამული უზრუნველყოფის დაგეგმვის, დაწერის, ტესტირებისა და გაუმჯობესების პროცესის დაჩქარება.",

        about_ai_main_label:
            "ჩემი მიდგომა",

        about_ai_main_title:
            "AI დეველოპერის შესაძლებლობებს აფართოებს.",

        about_ai_main_text:
            "სწორად გამოყენების შემთხვევაში AI ამცირებს განმეორებით სამუშაოს, აჩქარებს ექსპერიმენტებს, ეხმარება პრობლემების აღმოჩენაში, ხსნის უცნობ კოდს და სხვადასხვა ტექნიკური გადაწყვეტის სწრაფად შესწავლას ამარტივებს.",

        ai_benefit_1_title:
            "უფრო სწრაფი დეველოპმენტი",

        ai_benefit_1_desc:
            "AI-ს შეუძლია დააჩქაროს განმეორებითი კოდირების ამოცანები და იდეების სამუშაო პროტოტიპებად ქცევა.",

        ai_benefit_2_title:
            "მეტი ექსპერიმენტი",

        ai_benefit_2_desc:
            "სხვადასხვა მიდგომის, არქიტექტურისა და გადაწყვეტის სწრაფად გამოცდა შესაძლებელია სწორი მიმართულების არჩევამდე.",

        ai_benefit_3_title:
            "სწავლა და გაგება",

        ai_benefit_3_desc:
            "AI-ს შეუძლია ახსნას უცნობი კოდი, ტექნოლოგიები და კონცეფციები და ხელი შეუწყოს უწყვეტ სწავლას.",

        ai_benefit_4_title:
            "კოდის გაუმჯობესება",

        ai_benefit_4_desc:
            "არსებული კოდის გადახედვა, რეფაქტორინგი, ოპტიმიზაცია და გაუმჯობესება შესაძლებელია დამატებითი ანალიზის დახმარებით.",

        about_ai_note:
            "AI პროცესს ეხმარება — არქიტექტურაზე, გადაწყვეტილებებზე, შემოწმებასა და საბოლოო შედეგზე პასუხისმგებელი მაინც დეველოპერია.",

        about_experience_kicker:
            "გამოცდილება",

        about_experience_title:
            "იდეების სამუშაო ციფრულ პროდუქტებად ქცევა.",

        about_experience_desc:
            "პრაქტიკული გამოცდილება კლიენტებთან, ძირითადად საერთაშორისო ბაზარზე, ვებსაიტებისა და არსებული ციფრული პროდუქტების შექმნისა და გაუმჯობესების მიმართულებით.",

        experience_label:
            "ფრილანსი / დამოუკიდებელი მუშაობა",

        experience_title:
            "ვებ დეველოპმენტი და კოდის გაუმჯობესება",

        experience_desc:
            "ვმუშაობ კლიენტებთან, ძირითადად საერთაშორისო ბაზრიდან, რათა შევქმნა და გავაუმჯობესო ვებსაიტები და ციფრული პროდუქტები.",

        experience_skill_web:
            "ვებ დეველოპმენტი",

        experience_skill_ios:
            "iOS დეველოპმენტი",

        experience_skill_code:
            "კოდის გაუმჯობესება",

        experience_desc_2:
            "ჩემი სამუშაო მოიცავს ვებსაიტების ნულიდან შექმნას, არსებული კოდბეისების გაუმჯობესებას, ფუნქციონალისა და სტრუქტურის დახვეწას, პრობლემების გამოსწორებას და იდეების ფუნქციურ ციფრულ გამოცდილებად ქცევაში დახმარებას.",

       

        about_cta_kicker:
            "KOKOS-LAB",

        about_cta_title:
            "ვისაუბროთ იმ პროდუქტზე, რომელსაც თქვენი გუნდი ქმნის.",

        about_cta_desc:
            "დაათვალიერე ჩემი პროექტები, განვიხილოთ Software Developer პოზიცია ან მომიყევი იმ პროდუქტზე, რომელსაც შენი გუნდი ქმნის.",

        about_cta_button:
            "დამიკავშირდი",

        consult_back:
            "ვებ დეველოპმენტზე დაბრუნება",

        consult_kicker:
            "უფასო კონსულტაცია",

        consult_title:
            "უფასო კონსულტაცია",

        consult_desc:
            "დაჯავშნე უფასო, ვალდებულებების გარეშე ზარი შენი პროექტის განსახილველად. წინასწარ გაეცანი ხშირად დასმულ კითხვებს და შემდეგ დამიკავშირდი!",

        consult_brand:
            "KOKOS-LAB",

        faq_kicker:
            "დაწყებამდე",

        faq_main_title:
            "ხშირად დასმული კითხვები",

        faq_q1:
            "რამდენ ხანს გრძელდება კონსულტაცია?",

        faq_a1:
            "ჩვეულებრივ, 15-დან 30 წუთამდე. განვიხილავთ შენს მიზნებს, სამიზნე აუდიტორიას და სასურველ დიზაინის სტილს.",

        faq_q2:
            "რა უნდა მოვამზადო წინასწარ?",

        faq_a2:
            "საკმარისია გქონდეს ზოგადი წარმოდგენა იმის შესახებ, თუ რისი მიღწევა გინდა შენი ვებსაიტით. თუ გაქვს შენთვის სასურველი ვებსაიტების ბმულები, ეს დიდი პლუსია!",

        faq_q3:
            "ნამდვილად უფასოა?",

        faq_a3:
            "დიახ! საწყისი კონსულტაცია 100%-ით უფასოა, რათა განვიხილოთ შენი პროექტი და გავარკვიოთ, შეგვიძლია თუ არა თანამშრომლობა.",

        consult_contact_kicker:
            "დავიწყოთ საუბარი",

        consult_contact_ready:
            "მზად ხარ დასაწყებად? დამიკავშირდი:",

        consult_email_label:
            "ელფოსტა",

        consult_phone_label:
            "ტელეფონი",

        consult_messaging_label:
            "მესენჯერი",

        consult_messaging_value:
            "WhatsApp",

        consultation_name_placeholder:
            "შენი სახელი",

        consultation_email_placeholder:
            "შენი ელფოსტა",

        consultation_message_placeholder:
            "მომიყევი შენი პროექტის შესახებ...",

        cont_back_home:
            "მთავარზე დაბრუნება",

        cont_kicker:
            "კონტაქტი",

        cont_title:
            "დავიწყოთ საუბარი.",

        cont_desc:
            "გაქვს პროექტის იდეა, გჭირდება დახმარება არსებულ ვებსაიტზე ან უბრალოდ გინდა იდეის განხილვა? დამიკავშირდი.",

        cont_get_in_touch:
            "დამიკავშირდი",

        cont_talk_title:
            "კონსულტაცია<br><span>უფასოა.</span>",

        cont_create_title:
            "შევქმნათ<br><span>რაღაც ახალი.</span>",

        cont_talk_desc:
            "მომიყევი შენი იდეისა და მიზნების შესახებ. ერთად გავარკვევთ, როგორ აჯობებს მისი გაკეთება — არანაირი ვალდებულების გარეშე.",

        cont_email_label:
            "ელფოსტა",

        cont_phone_label:
            "ტელეფონი",

        cont_message_label:
            "შეტყობინება",

        cont_name_label:
            "სახელი",

        cont_name_placeholder:
            "შენი სახელი",

        cont_email_placeholder:
            "შენი ელფოსტა",

        cont_message_placeholder:
            "მომიყევი შენი პროექტის შესახებ...",

        cont_send:
            "შეტყობინების გაგზავნა",

        cont_send_message:
            "გამოგზავნე შეტყობინება",

        cont_form_desc:
            "მომიყევი შენი პროექტის შესახებ და მალე დაგიკავშირდები.",

        cont_lbl_name:
            "შენი სახელი",

        cont_lbl_email:
            "ელფოსტის მისამართი",

        cont_lbl_message:
            "როგორ შემიძლია დაგეხმარო?",

        cont_placeholder_name:
            "გიორგი ბერიძე",

        cont_placeholder_email:
            "giorgi@example.com",

        cont_placeholder_message:
            "მომიყევი შენი პროექტის შესახებ...",

        cont_btn_send:
            "შეტყობინების გაგზავნა",

        cont_form_note:
            "შენს მონაცემებს მხოლოდ პასუხისთვის გამოვიყენებ.",

        cont_follow_connect:
            "გამოიწერე და დამიკავშირდი",

        cont_success:
            "შეტყობინება წარმატებით მომზადდა.",

        footer_consultation:
            "კონსულტაცია",

        footer_contact:
            "კონტაქტი",

        footer_rights:
            "© 2026 KOKOS-LAB. ყველა უფლება დაცულია.",

        web_section_kicker:
            "ვებ დეველოპმენტი",

        web_hero_title:
            "თანამედროვე ვებსაიტები,<br>რომლებიც შენს ბიზნესს ზრდის",

        web_hero_desc:
            "ვქმნი სწრაფ, ადაპტირებად და თანამედროვე ვებსაიტებს, რომლებიც სუფთა დიზაინსა და სანდო წარმადობას აერთიანებს.",

        btn_back:
            "უკან",

        btn_get_consultation:
            "მიიღე უფასო კონსულტაცია",

        pricing_title:
            "აირჩიე სწორი პაკეტი",

        pricing_subtitle:
            "ყველა ვებსაიტი იქმნება წარმადობის, ადაპტირებადი დიზაინისა და სუფთა კოდის გათვალისწინებით.",

        plan_starter_title:
            "🚀 Starter",

        plan_starter_pages:
            "1–3 გვერდი",

        lbl_included:
            "შედის პაკეტში",

        feat_responsive:
            "ადაპტირებადი დიზაინი",

        feat_clean_code:
            "სუფთა კოდი",

        feat_contact_form:
            "საკონტაქტო ფორმა",

        feat_fast_delivery:
            "სწრაფი ჩაბარება",

        lbl_perfect_for:
            "იდეალურია",

        target_freelancers:
            "ფრილანსერებისთვის",

        target_personal:
            "პირადი საიტებისთვის",

        target_small_biz:
            "მცირე ბიზნესისთვის",

        lbl_starting_from:
            "იწყება",

        btn_view_details:
            "დეტალების ნახვა",

        plan_business_title:
            "💼 Business",

        plan_business_pages:
            "4–8 გვერდი",

        feat_everything_starter:
            "ყველაფერი Starter პაკეტიდან",

        feat_gallery:
            "გალერეა",

        feat_themes:
            "მუქი და ნათელი თემები",

        feat_maps:
            "Google რუკები",

        feat_seo:
            "SEO ოპტიმიზაცია",

        target_restaurants:
            "რესტორნებისთვის",

        target_companies:
            "კომპანიებისთვის",

        target_agencies:
            "სააგენტოებისთვის",

        plan_premium_title:
            "👑 Premium",

        plan_premium_pages:
            "შეუზღუდავი გვერდები",

        badge_popular:
            "ყველაზე მოთხოვნადი",

        badge_most_popular:
            "ყველაზე მოთხოვნადი",

        feat_everything_business:
            "ყველაფერი Business პაკეტიდან",

        feat_cms:
            "კონტენტის მართვის სისტემა",

        feat_adv_seo:
            "გაფართოებული SEO",

        feat_perf_opt:
            "წარმადობის ოპტიმიზაცია",

        feat_docs:
            "დოკუმენტაცია",

        feat_analytics:
            "ანალიტიკის ინტეგრაცია",

        target_large_companies:
            "დიდი კომპანიებისთვის",

        target_ecommerce:
            "E-commerce პროექტებისთვის",

        plan_custom_title:
            "🛠️ Custom",

        plan_custom_sub:
            "მორგებული შენს საჭიროებებზე",

        feat_figma:
            "Figma დიზაინიდან ვებსაიტამდე",

        feat_custom_features:
            "ინდივიდუალური ფუნქციები",

        feat_custom_uiux:
            "ინდივიდუალური UI/UX",

        feat_complex_int:
            "კომპლექსური ინტეგრაციები",

        feat_everything_premium:
            "ყველაფერი Premium პაკეტიდან",

        target_startups:
            "სტარტაპებისთვის",

        target_unique_proj:
            "უნიკალური პროექტებისთვის",

        target_your_designs:
            "შენი დიზაინების ასაწყობად",

        lbl_price_based_on:
            "ფასი განისაზღვრება",

        val_project_scope:
            "პროექტის მასშტაბიდან გამომდინარე",

        btn_lets_talk:
            "დავიწყოთ საუბარი",

        plan_ecommerce_title:
            "🛒 E-commerce",

        plan_ecommerce_sub:
            "სრული ონლაინ მაღაზია",

        feat_ecommerce_catalog:
            "პროდუქტების კატალოგი",

        feat_ecommerce_cart:
            "სავაჭრო კალათა",

        feat_ecommerce_checkout:
            "შეკვეთის სისტემა",

        feat_ecommerce_payment:
            "გადახდის ინტეგრაცია",

        feat_ecommerce_orders:
            "შეკვეთების მართვა",

        feat_ecommerce_mobile:
            "მობილურისთვის ოპტიმიზებული",

        feat_ecommerce_admin:
            "ადმინ პანელი",

        target_online_shops:
            "ონლაინ მაღაზიებისთვის",

        target_product_brands:
            "პროდუქტის ბრენდებისთვის",

        target_retail_businesses:
            "საცალო ვაჭრობისთვის",

        why_kicker:
            "რატომ KOKOS-LAB",

        why_title:
            "ვებსაიტმა მხოლოდ არსებობაზე მეტი უნდა შეძლოს.",

        why_desc:
            "მან უნდა გადმოსცეს შენი ღირებულება, წარმართოს ვიზიტორი და შენი ბიზნესი ონლაინ ისეთივე პროფესიონალურად აჩვენოს, როგორიც რეალურ ცხოვრებაშია.",

        why_performance_title:
            "წარმადობა",

        why_performance_desc:
            "სწრაფად მუშაობა, ოპტიმიზებული რესურსები, ადაპტირებადი დიზაინი და სუფთა კოდი.",

        why_responsive_title:
            "ადაპტირებადი დიზაინი",

        why_responsive_desc:
            "შენი ვებსაიტი გამართულად მუშაობს ტელეფონებზე, პლანშეტებზე, ლეპტოპებსა და კომპიუტერის ეკრანებზე.",

        process_kicker:
            "პროცესი",

        process_title:
            "იდეიდან გაშვებამდე.",

        process_discovery_title:
            "კვლევა",

        process_discovery_desc:
            "ვიხილავთ შენს ბიზნესს, მიზნებს, აუდიტორიას და მოთხოვნებს.",

        process_structure_title:
            "სტრუქტურა",

        process_structure_desc:
            "ვსაზღვრავთ გვერდებს, კონტენტის იერარქიასა და ვიზუალურ მიმართულებას.",

        process_development_title:
            "დეველოპმენტი",

        process_development_desc:
            "დამტკიცებული იდეა იქცევა დახვეწილ, ფუნქციურ ვებსაიტად.",

        process_launch_title:
            "გაშვება",

        process_launch_desc:
            "საბოლოო ტესტირება, ოპტიმიზაცია და პროექტის ჩაბარება.",

        cta_kicker:
            "მზად ხარ დასაწყებად?",

        cta_title:
            "შევქმნათ შენი ვებსაიტი.",

        cta_desc:
            "მომიყევი შენი პროექტის შესახებ და დაგეხმარები სწორი მიმართულების არჩევაში.",


// COURSES PAGE TRANSLATIONS
        courses_page_title: "KOKOS-LAB | 3D კურსები",
        course_kicker: "სწავლება და მენტორობა",
        course_hero_title: "დაეუფლე <span>3D სამყაროს</span> და გახდი გლობალური ინდუსტრიის ნაწილი",
        course_hero_desc: "ისწავლე Blender ნულიდან რეალურ 3D სამუშაომდე: მოდელირება, მასალები, განათება და რენდერი. პრაქტიკული პროგრამა, რომელიც შენი საბოლოო პროექტით სრულდება.",

        // BENTO GRID CARDS
        blender_card1_title: "რატომ სწორედ Blender?",
        blender_card1_desc: "Blender-ი დღესდღეობით ინდუსტრიის უდავო რევოლუციონერია. ის სრულიად უფასო, ღია კოდის მქონე ეკოსისტემაა, რომელსაც მსოფლიოს წამყვანი სტუდიები (მათ შორის Ubisoft, Epic Games და AWS) აქტიურად უჭერენ მხარს და იყენებენ. პროგრამა ერთ სივრცეში აერთიანებს პოლიგონურ მოდელირებას, ციფრულ სკულპტინგს, ტექსტურირებას, ანიმაციასა და რეალურ დროში რენდერინგს (EEVEE & Cycles). Blender-ის ცოდნა ნიშნავს იმას, რომ შენ არ ხარ შეზღუდული ფასიანი ლიცენზიებით და გაქვს წვდომა უსაზღვრო შემოქმედებით რესურსთან.",

        blender_card2_title: "უზარმაზარი გამოყენების სფერო",
        blender_card2_desc: "3D არტისტის პროფესია მხოლოდ თამაშების შექმნით არ შემოიფარგლება. დღეს 3D სპეციალისტები სასიცოცხლოდ მნიშვნელოვანნი არიან Game Development-ში, კინოინდუსტრიასა და VFX-ში, პროდუქტის სარეკლამო ვიზუალიზაციაში (Motion Design), არქიტექტურასა და ინტერიერის დიზაინში, 3D ბეჭდვასა და Metaverse / AR-VR ტექნოლოგიებში. ნებისმიერი ბრენდი, რომელსაც სურს პროდუქტი კამერით გადაღების გარეშე, იდეალურ ვიზუალურ ფორმაში წარმოაჩინოს, ეძებს 3D დიზაინერს.",

        blender_card3_title: "მაღალი ანაზღაურება & გლობალური ფრილანსი",
        blender_card3_desc: "3D გრაფიკა წარმოადგენს ერთ-ერთ ყველაზე მაღალანაზღაურებად სფეროს დისტანციურ ბაზარზე. რადგან ციფრულ პროდუქტებს საზღვრები არ აქვს, შენ არ ხარ შეზღუდული ლოკალური ბაზრით. კურსის განმავლობაში შექმნილი ხარისხიანი პორტფოლიოლით შეგიძლია პირდაპირ გამოხვიდე საერთაშორისო პლატფორმებზე (Upwork, Fiverr, ArtStation, CGITrader) და იმუშაო ამერიკულ თუ ევროპულ კომპანიებთან, სადაც საათობრივი ანაზღაურება $25-დან $75-მდე მერყეობს.",

        course_select_kicker: "აირჩიე მიმართულება",
        course_section_title: "აირჩიე შენი სასწავლო პროგრამა",
        course_section_desc: "ჩვენი კურსები ორიენტირებულია 100%-ით პრაქტიკულ ცოდნაზე. აირჩიე შენთვის სასურველი ინტენსივობა და დაიწყე სწავლა.",
        course_includes_title: "რას ისწავლი:",
        course_btn_register: "კურსზე რეგისტრაცია",

        // COURSE 01 (12 POINTS)
        course_1_title: "მოდელირების საფუძვლები",
        course_1_duration: "10-ლექცია · კვირაში 2 შეხვედრა",
        course_1_cert: "კურსის ბოლოს გაიცემა სერტიფიკატი",
        course_1_p1: "Blender-ის ინსტალაცია, ინტერფეისის მორგება და დამხმარე Add-on-ების გააქტიურება",
        course_1_p2: "3D სივრცეში ნავიგაცია, ობიექტების შემოტანა, ტრანსფორმაციები და Pivot Point-ები",
        course_1_p3: "Low-Poly მოდელირების საბაზისო და გაფართოებული ინსტრუმენტები (Extrude, Inset, Bevel, Loop Cut)",
        course_1_p4: "პოლიგონური ტოპოლოგიის საფუძვლები და სწორი კუთხეების (Quads vs N-Gons) მართვა",
        course_1_p5: "მოდიფიკატორების (Modifiers) სისტემა: Mirror, Subdivision Surface, Boolean და Array",
        course_1_p6: "ტექსტურირებისა და PBR მასალების საფუძვლები (Principled BSDF, Roughness, Metallic)",
        course_1_p7: "UV Unwrapping-ის პრინციპები და ტექსტურული რუკების სწორად გაშლა",
        course_1_p8: "სტუდიური განათების აწყობა (3-Point Lighting) და სცენის ატმოსფეროს შექმნა",
        course_1_p9: "კამერასთან მუშაობა: Focal Length, Depth of Field და კადრირების კომპოზიცია",
        course_1_p10: "EEVEE და Cycles რენდერ-ძრავების პარამეტრები და მათი სწორი შერჩევა",
        course_1_p11: "საბოლოო მაღალი რეზოლუციის სურათის რენდერინგი და პოსტ-პროცესი (Compositor)",
        course_1_p12: "პირველი პორტფოლიო პროექტის მომზადება და ექსპორტი (FBX/OBJ) სხვა პროგრამებისთვის",

        // COURSE 02 (22 POINTS)
        course_2_title: "მოდელირება + სკულპტინგი",
        course_2_duration: "12-ლექცია · კვირაში 3 შეხვედრა",
        course_2_badge: "PRO კურსი",
        course_2_cert: "სერტიფიკატი + რეკომენდაციის წერილი",
        course_2_p1: "Blender-ის სრული გარემოს გამართვა და პროფესიონალური Workflow-ს აწყობა",
        course_2_p2: "ობიექტების შემოტანა, კომპოზიცია და პროპორციების ზუსტი ბლოკაუტი (Blocking out)",
        course_2_p3: "Hard-Surface მოდელირების კომპლექსური ტექნიკები რთული ფორმებისთვის",
        course_2_p4: "Subdivision Surface მოდელირება და დამხმარე წიბოების (Supporting Loops) მართვა",
        course_2_p5: "სკულპტირების (Sculpting Mode) ინსტრუმენტების, ფუნჯებისა და Dyntopo-ს სიღრმისეული მიმოხილვა",
        course_2_p6: "ორგანული ფორმების, პერსონაჟების ან დეტალიზებული ობიექტების ციფრული სკულპტინგი",
        course_2_p7: "Remesh ტექნოლოგიები და სკულპტის მომზადება რეტოპოლოგიისთვის",
        course_2_p8: "პროფესიონალური Retopology (High-Poly-დან Low-Poly მოდელის მიღება)",
        course_2_p9: "კომპლექსური UV Unwrapping, Seam-ების სწორად გადანაწილება და UV Packing",
        course_2_p10: "Baking პროცესი: High-Poly დეტალების გადატანა Low-Poly-ზე (Normal Map, AO, Curvature)",
        course_2_p11: "PBR ტექსტურირების საბაზისო და გაფართოებული კვანძები (Shader Nodes)",
        course_2_p12: "Procedural ტექსტურების შექმნა მხოლოდ ნოდების გამოყენებით (Noise, Voronoi, Bump)",
        course_2_p13: "სინათლისა და ატმოსფერული ეფექტების (Volumetrics, Fog, HDRI) პროფესიონალური აწყობა",
        course_2_p14: "შუქ-ჩრდილების, არეკვლებისა და რთული მასალების (Glass, Subsurface Scattering) დამუშავება",
        course_2_p15: "ჰიბრიდული 3D სცენების აწყობა და გარემოს (Environment Design) დეტალიზაცია",
        course_2_p16: "კამერების ანიმაცია და კადრირების კინემატოგრაფიული პრინციპები",
        course_2_p17: "Particle System & Geometry Nodes-ის შესავალი (ბალახი, ხეები, დუბლირება)",
        course_2_p18: "Cycles Render Engine-ის ოპტიმიზაცია და Noise-ის შემცირება (Denoising)",
        course_2_p19: "Compositor-ში პოსტ-პროდუქცია: Color Grading, Glare, Depth Map და ეფექტები",
        course_2_p20: "საბოლოო მაღალი ხარისხის 3D რენდერი და Cinematic ვიდეო/სურათის გამოსვლა",
        course_2_p21: "3D მოდელების მომზადება Game-Engine-ებისთვის (Unreal Engine / Unity) ან 3D ბეჭდვისთვის",
        course_2_p22: "საერთაშორისო პორტფოლიოს (ArtStation/Behance) აწყობა და ფრილანს პლატფორმების სტრატეგია",

        // FINAL PROJECT & CERTIFICATION
        final_project_badge: "სერტიფიცირების ეტაპი",
        final_project_title: "1-კვირიანი <span>ფინალური პროექტი</span> & სერტიფიცირება",
        final_project_desc: "კურსის თეორიული და პრაქტიკული ეტაპის დასრულების შემდეგ, თითოეული სტუდენტი იღებს ინდივიდუალურ 1-კვირიან ფინალურ დავალებას. ეს არის რეალური პრაქტიკული გამოცდა, სადაც გამოიყენებთ კურსის განმავლობაში შეძენილ ყველა ტექნიკასა და უნარს.",
        final_step_1_title: "დავალების მიღება",
        final_step_1_desc: "იღებთ ინდივიდუალურ ტექნიკურ დავალებას (Briefing), სადაც განსაზღვრულია პროექტის თემატიკა, მოთხოვნები და ჩაბარების ვადები.",
        final_step_2_title: "1-კვირიანი სამუშაო პროცესი",
        final_step_2_desc: "7 დღის განმავლობაში დამოუკიდებლად მუშაობთ პროექტზე (მოდელირება, ტექსტურირება, განათება, რენდერი) მენტორის პერიოდული მხარდაჭერით.",
        final_step_3_title: "შეფასება & სერტიფიკატი",
        final_step_3_desc: "პროექტის წარმატებით დაცვის შემდეგ გადმოგეცემათ KOKOS-LAB-ის ოფიციალური სერტიფიკატი და ნამუშევარი ემატება თქვენს პირად პორტფოლიოს.",


        // SOFTWARE DEVELOPER OPPORTUNITY

        opportunity_eyebrow:
            "პროგრამული უზრუნველყოფის დეველოპმენტი · ვეძებ თანამშრომლობის შესაძლებლობებს",

        opportunity_title:
            "შევქმნათ პროდუქტები, რომლებიც რეალურ პრობლემებს აგვარებს.",

        opportunity_intro:
            "ვეძებ კომპანიასთან თანამშრომლობის შესაძლებლობას Software Developer-ის პოზიციაზე, სადაც წვლილს შევიტან ახალი პროდუქტების შექმნაში, არსებული სისტემების გაუმჯობესებასა და რეალურ ბიზნესსაჭიროებებზე მორგებული პროგრამული გადაწყვეტილებების შემუშავებაში.",

        opportunity_card1_title:
            "ახალი პროდუქტების შექმნა",

        opportunity_card1_text:
            "აპლიკაციებისა და ციფრული პროდუქტების ნულიდან შექმნა — საწყისი იდეიდან ფუნქციურ გადაწყვეტამდე.",

        opportunity_card2_title:
            "არსებული სისტემების გაუმჯობესება",

        opportunity_card2_text:
            "არსებული პროდუქტების განვითარება, ფუნქციონალის გაუმჯობესება, ტექნიკური პრობლემების გამოსწორება და პროგრამული უზრუნველყოფის ეფექტიანობის გაზრდა.",

        opportunity_card3_title:
            "სამუშაო პროცესების გაციფრულება",

        opportunity_card3_text:
            "განმეორებადი ამოცანებისა და ბიზნესსაჭიროებების გამოვლენა, რომელთა მოგვარებაც პრაქტიკული, კონკრეტულ მიზანზე მორგებული აპლიკაციებით შეიძლება.",

        opportunity_card4_title:
            "ტექნიკური გამოწვევების გადაჭრა",

        opportunity_card4_text:
            "ტექნიკური პრობლემების გაანალიზება, სხვადასხვა მიდგომის განხილვა და საიმედო გადაწყვეტილებების შემუშავება, რომლებიც პროდუქტსა და მომხმარებლის გამოცდილებას აუმჯობესებს.",

        opportunity_approach_label:
            "ჩემი მიდგომა დეველოპმენტისადმი",

        opportunity_approach_title:
            "გავიგოთ პრობლემა. შევქმნათ სწორი გადაწყვეტა.",

        opportunity_approach_text:
            "ჩემი მიდგომა იწყება რეალური პრობლემის, პროდუქტის მომხმარებლებისა და ბიზნესის მიზნების გააზრებით. ამის შემდეგ ყურადღებას ვამახვილებ ისეთი გადაწყვეტის შექმნაზე, ტესტირებასა და გაუმჯობესებაზე, რომელიც დასახულ მიზანს ემსახურება.",

        opportunity_workstyle_label:
            "სასურველი სამუშაო ფორმატი",

        opportunity_workstyle_title:
            "ჰიბრიდული თანამშრომლობა — მზად ვარ წვლილის შესატანად.",

        opportunity_workstyle_text:
            "ვეძებ ჰიბრიდულ Software Developer პოზიციას თბილისში: ძირითადად კონცენტრირებული სამუშაო სახლიდან და ოფისში გუნდთან თანამშრომლობა საჭიროებისამებრ. შემიძლია სრულ 8-საათიან სამუშაო დღეში მონაწილეობა და მსურს რეალურ პროდუქტებზე გუნდთან ერთად განვითარება.",

        opportunity_tag1:
            "ჰიბრიდი · თბილისი",

        opportunity_tag2:
            "8-საათიანი სამუშაო დღე",

        opportunity_tag3:
            "გრძელვადიანი თანამშრომლობა",

        opportunity_cta_title:
            "გაქვთ პროდუქტის იდეა?",

        opportunity_cta_text:
            "განვიხილოთ თქვენი გუნდის საჭიროებები და ის, თუ როგორ შემიძლია წვლილის შეტანა.",

        opportunity_cta_contact:
            "განვიხილოთ თანამშრომლობა",

        opportunity_cta_projects:
            "ჩემი პროექტების ნახვა",

            
opportunity_process_label:
    "დეველოპმენტის პროცესი",

opportunity_process_title:
    "შექმნა. კვლევა. ტესტირება. გაუმჯობესება.",

opportunity_process_text:
    "დეველოპმენტის პროცესში ვიყენებ ხელოვნური ინტელექტის დამხმარე ინსტრუმენტებს კვლევის ჩასატარებლად, შესაძლო გადაწყვეტილებების შესასწავლად, სამუშაო პროცესის დასაჩქარებლად და სხვადასხვა მიდგომის შესაფასებლად. ფუნქციონალს ვტესტავ, შედეგებს ვამოწმებ, ვავლენ ხარვეზებს და ხარისხს ვაფასებ, სანამ განვითარების კონკრეტულ ეტაპს დასრულებულად მივიჩნევ. ჩემი მუშაობა საწყისი ვერსიის შექმნით არ სრულდება — პროექტს ეტაპობრივად ვაუმჯობესებ, ვასწორებ პრობლემებს და ახალი ტესტირებებისა და განახლებების საშუალებით ვავითარებ.",


    }
};

// =====================================================
// UPDATE LANGUAGE
// =====================================================

function updateLanguage(lang) {

    if (
        lang !== "en" &&
        lang !== "ka"
    ) {
        lang = "ka";
    }

    currentLang = lang;

    localStorage.setItem(
        "kokos-lang",
        lang
    );

    const dictionary =
        translations[lang];

    document.documentElement.lang =
        lang === "ka"
            ? "ka"
            : "en";

    document
        .querySelectorAll("[data-i18n-alt]")
        .forEach(element => {
            const altKey = element.getAttribute("data-i18n-alt");
            if (Object.prototype.hasOwnProperty.call(dictionary, altKey)) {
                element.alt = dictionary[altKey];
            }
        });

    document
        .querySelectorAll("[data-i18n-aria]")
        .forEach(element => {
            const ariaKey = element.getAttribute("data-i18n-aria");
            if (Object.prototype.hasOwnProperty.call(dictionary, ariaKey)) {
                element.setAttribute("aria-label", dictionary[ariaKey]);
            }
        });

    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key =
                element.getAttribute(
                    "data-i18n"
                );

            if (
                Object.prototype.hasOwnProperty.call(
                    dictionary,
                    key
                )
            ) {
                // შეცვლილია: გამოყენებულია innerHTML, რომ დიზაინის ტეგები (<br>, <span>) არ წაიშალოს
                element.innerHTML =
                    dictionary[key];

            }

        });

    // Georgian headlines are set in Mtavruli (Georgian capitals):
    // even height, no tall ascenders/descenders colliding between
    // lines. Browsers don't map Mkhedruli → Mtavruli in CSS, so the
    // text itself is converted (U+10D0–10FA → U+1C90–1CBA).
    if (lang === "ka") {

        document
            .querySelectorAll("h1, main h2")
            .forEach(heading => {

                const walker =
                    document.createTreeWalker(
                        heading,
                        NodeFilter.SHOW_TEXT
                    );

                let node;

                while ((node = walker.nextNode())) {

                    node.nodeValue =
                        node.nodeValue.replace(
                            /[\u10D0-\u10FA]/g,
                            ch => String.fromCharCode(
                                ch.charCodeAt(0) + 0x0BC0
                            )
                        );

                }

            });

    }

    document
        .querySelectorAll(
            "[data-i18n-placeholder]"
        )
        .forEach(element => {

            const key =
                element.getAttribute(
                    "data-i18n-placeholder"
                );

            if (
                Object.prototype.hasOwnProperty.call(
                    dictionary,
                    key
                )
            ) {

                element.placeholder =
                    dictionary[key];

            }

        });

    const titleElement =
        document.querySelector(
            "title[data-i18n]"
        );

    if (titleElement) {

        const titleKey =
            titleElement.getAttribute(
                "data-i18n"
            );

        if (
            Object.prototype.hasOwnProperty.call(
                dictionary,
                titleKey
            )
        ) {

            document.title =
                dictionary[titleKey];

        }

    }

    document.documentElement.classList.remove(
        "i18n-pending"
    );

    const langBtn =
        document.getElementById(
            "lang-toggle"
        );

    if (langBtn) {

        langBtn.textContent =
            lang === "ka"
                ? "EN"
                : "GE";

    }

    if (
        typeof activeModalPlan !== "undefined" &&
        activeModalPlan &&
        typeof modalOverlay !== "undefined" &&
        modalOverlay &&
        !modalOverlay.classList.contains("hidden")
    ) {

        if (
            typeof renderModalContent ===
            "function"
        ) {

            renderModalContent(
                activeModalPlan
            );

        }

    }

}


// =====================================================
// LANGUAGE BUTTON
// =====================================================

const langBtn =
    document.getElementById(
        "lang-toggle"
    );

if (langBtn) {

    langBtn.addEventListener(
        "click",
        () => {

            const newLang =
                currentLang === "en"
                    ? "ka"
                    : "en";

            updateLanguage(
                newLang
            );

        }
    );

}


updateLanguage(
    currentLang
);


// =====================================================
// ACTIVE NAVIGATION
// =====================================================

    function setActiveNavigation() {

        const currentPage =
            window.location.pathname
                .split("/")
                .pop()
                .toLowerCase();


        document
            .querySelectorAll(
                ".nav-links a"
            )
            .forEach(link => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (!href) {
                    return;
                }


                const targetPage =
                    href
                        .split("/")
                        .pop()
                        .split("#")[0]
                        .toLowerCase();


                if (
                    targetPage &&
                    targetPage === currentPage
                ) {

                    link.classList.add(
                        "active"
                    );

                } else {

                    link.classList.remove(
                        "active"
                    );

                }

            });

    }


    setActiveNavigation();


    // =====================================================
    // SMOOTH SCROLL
    // =====================================================

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                event => {

                    const targetId =
                        anchor.getAttribute(
                            "href"
                        );


                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        });


    // =====================================================
    // INTERSECTION OBSERVER
    // =====================================================

    const revealElements =
        document.querySelectorAll(
            ".pricing-card, .home-service-card, .process-card"
        );


    if (
        "IntersectionObserver" in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "visible"
                                );


                                revealObserver.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(
            element => {

                revealObserver.observe(
                    element
                );

            }
        );

    } else {

        revealElements.forEach(
            element => {

                element.classList.add(
                    "visible"
                );

            }
        );

    }


    // =====================================================
    // CONTACT FORM
    // =====================================================

    const contactForm =
        document.getElementById(
            "contact-form"
        );


    if (contactForm) {

        const myEmail = "tornikedolidze04@gmail.com";
        const formStatus = document.getElementById("form-status");
        const submitBtn = contactForm.querySelector(".submit-btn");

        const t = key => {
            const lang = localStorage.getItem("kokos-lang") === "en" ? "en" : "ka";
            return (translations[lang] && translations[lang][key]) || key;
        };

        const showStatus = (key, state) => {
            if (!formStatus) return;
            formStatus.hidden = false;
            formStatus.dataset.state = state;
            formStatus.textContent = t(key);
        };

        contactForm.addEventListener("submit", async event => {

            event.preventDefault();

            const name = document.getElementById("user_name")?.value.trim() || "";
            const email = document.getElementById("user_email")?.value.trim() || "";
            const message = document.getElementById("message")?.value.trim() || "";
            const subject = `New Project Inquiry from ${name}`;

            showStatus("cont_form_sending", "pending");
            if (submitBtn) submitBtn.disabled = true;

            try {
                const response = await fetch(`https://formsubmit.co/ajax/${myEmail}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        message,
                        _subject: subject,
                        _replyto: email,
                        _template: "table",
                        _captcha: "false"
                    })
                });

                const result = await response.json().catch(() => ({}));

                if (!response.ok || String(result.success) !== "true") {
                    throw new Error(result.message || "send failed");
                }

                showStatus("cont_form_success", "success");
                contactForm.reset();

            } catch (error) {

                // ფოლბექი: თუ სერვისი ვერ მუშაობს, შეტყობინება არ იკარგება
                showStatus("cont_form_error", "error");

                const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
                );

                window.location.href =
                    `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;

            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }


    // =====================================================
    // FORM RESTORE PROTECTION
    // =====================================================

    window.addEventListener(
        "pageshow",
        event => {

            if (event.persisted) {

                document
                    .querySelectorAll("form")
                    .forEach(form => {

                        form.reset();

                    });

            }

        }
    );


    // =====================================================
    // CTA BUTTON
    // =====================================================

    const ctaButton =
        document.getElementById(
            "cta-btn"
        );


    if (ctaButton) {

        ctaButton.addEventListener(
            "click",
            () => {

                const services =
                    document.getElementById(
                        "services"
                    );


                if (services) {

                    services.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }


    // =====================================================
    // MATRIX BACKGROUND
    // =====================================================

    const canvas =
        document.getElementById(
            "matrix-canvas"
        );


    if (canvas) {

        const ctx =
            canvas.getContext("2d");


        let fontSize = 14;

        const readMatrixColor = () =>
            getComputedStyle(document.documentElement)
                .getPropertyValue("--matrix-color").trim() || "#00f0ff";

        let matrixColor = readMatrixColor();

        document.addEventListener("kokos:themechange", () => {
            matrixColor = readMatrixColor();
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });


        function resizeMatrix() {

            canvas.width =
                window.innerWidth;

            canvas.height =
                window.innerHeight;

        }


        resizeMatrix();


        const letters =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/?;:{}[]!@#$%^&*()";


        let columns =
            Math.floor(
                canvas.width / fontSize
            );


        let drops =
            new Array(columns)
                .fill(1);


        function resetMatrix() {

            columns =
                Math.floor(
                    canvas.width / fontSize
                );


            drops =
                new Array(columns)
                    .fill(1);

        }


        function drawMatrix() {

            // ფეიდი გამჭვირვალობით: ტილო არ შავდება და ნათელ თემაზეც მუშაობს
            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalCompositeOperation = "source-over";

            ctx.fillStyle = matrixColor;


            ctx.font =
                `${fontSize}px monospace`;


            for (
                let i = 0;
                i < drops.length;
                i++
            ) {

                const text =
                    letters.charAt(
                        Math.floor(
                            Math.random() *
                            letters.length
                        )
                    );


                ctx.fillText(
                    text,
                    i * fontSize,
                    drops[i] * fontSize
                );


                if (
                    drops[i] * fontSize >
                        canvas.height &&
                    Math.random() > 0.975
                ) {

                    drops[i] = 0;

                }


                drops[i]++;

            }

        }


        const reduceMotion =
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion) {

            // მოძრაობის შემცირების რეჟიმში: მხოლოდ სტატიკური კადრი
            for (let i = 0; i < 60; i++) drawMatrix();

        } else {

            let lastFrame = 0;

            const loop = time => {
                if (!document.hidden && time - lastFrame > 50) {
                    drawMatrix();
                    lastFrame = time;
                }
                requestAnimationFrame(loop);
            };

            requestAnimationFrame(loop);
        }


        let lastWidth =
            window.innerWidth;


        window.addEventListener(
            "resize",
            () => {

                if (
                    window.innerWidth !==
                    lastWidth
                ) {

                    resizeMatrix();

                    resetMatrix();

                    lastWidth =
                        window.innerWidth;

                }

            }
        );

    }


    // =====================================================
    // FINAL ICON REFRESH
    // =====================================================

    if (window.lucide) {
        lucide.createIcons();
    }

});