document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const menuButton = document.querySelector(".menu-btn");

    // Apply saved theme as early as possible
    if (localStorage.getItem("galaxyTheme") === "dark") {
        document.documentElement.classList.add("dark-mode");
    }

    // Mobile menu open / close
    // Interactive responsive navigation menu
    if (navbar && menuButton) {
        navbar.id = navbar.id || "primary-navigation";
        menuButton.setAttribute("aria-controls", navbar.id);

        const setMenuState = (isOpen) => {
            navbar.classList.toggle("open", isOpen);
            menuButton.classList.toggle("open", isOpen);
            menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
            menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

            const icon = menuButton.querySelector("i");
            if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        };

        menuButton.addEventListener("click", (event) => {
            event.stopPropagation();
            setMenuState(!navbar.classList.contains("open"));
        });

        navbar.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuState(false));
        });

        document.addEventListener("click", (event) => {
            if (!navbar.contains(event.target) && !menuButton.contains(event.target)) {
                setMenuState(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navbar.classList.contains("open")) {
                setMenuState(false);
                menuButton.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 860) setMenuState(false);
        });

        setMenuState(false);
    }

    // Mark the navigation link that belongs to the current page
    if (navbar) {
        const currentFile = decodeURIComponent(window.location.pathname)
            .split("/")
            .pop()
            .toLowerCase();

        navbar.querySelectorAll("a").forEach((link) => {
            let linkFile = "";
            try {
                linkFile = decodeURIComponent(new URL(link.href, window.location.href).pathname)
                    .split("/")
                    .pop()
                    .toLowerCase();
            } catch (_) {
                linkFile = link.getAttribute("href") || "";
            }

            if (linkFile === currentFile) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });

        // Sub-pages such as plan types use the Plans link as active
        if (!navbar.querySelector("a.active")) {
            const planPages = [
                "galaxy_plane.html", "galaxy_plans.html", "galaxy_homeconnect.html",
                "galaxy_galaxypro.html", "galaxy_galaxenterprize.html", "galaxy_chooseplan.html"
            ];
            if (planPages.includes(currentFile)) {
                navbar.querySelectorAll("a").forEach((link) => {
                    const text = link.textContent.trim().toLowerCase();
                    if (text === "plans" || text === "plane") {
                        link.classList.add("active");
                        link.setAttribute("aria-current", "page");
                    }
                });
            }

            const servicePages = ["galaxy_mobilesolution.html", "galaxy_bussines.html", "galaxy_cloud.html"];
            if (servicePages.includes(currentFile)) {
                navbar.querySelectorAll("a").forEach((link) => {
                    if (link.textContent.trim().toLowerCase() === "services" ||
                        link.textContent.trim().toLowerCase() === "service") {
                        link.classList.add("active");
                        link.setAttribute("aria-current", "page");
                    }
                });
            }
        }

        navbar.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => navbar.classList.remove("open"));
        });
    }

    const contactForm = document.querySelector("#galaxyContactForm");
    const fullName = document.querySelector("#fullName");
    const phoneNumber = document.querySelector("#phoneNumber");
    const subject = document.querySelector("#subject");
    const email = document.querySelector("#loginEmail");
    const formMessage = document.querySelector("#loginMessage");

    if (contactForm && fullName && phoneNumber && subject && email) {
        phoneNumber.addEventListener("input", () => {
            phoneNumber.value = phoneNumber.value.replace(/[^0-9]/g, "").slice(0, 10);
        });

        fullName.addEventListener("input", () => {
            fullName.value = fullName.value.replace(/[^a-zA-Z ]/g, "");
        });

        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameValue = fullName.value.trim();
            const numberValue = phoneNumber.value.trim();
            const subjectValue = subject.value.trim();
            const emailValue = email.value.trim();

            if (!/^[a-zA-Z ]{3,}$/.test(nameValue)) {
                formMessage.textContent = "Please enter a valid name (letters only).";
                formMessage.style.color = "#dc2626";
                fullName.focus();
                return;
            }

            if (!/^[0-9]{10}$/.test(numberValue)) {
                formMessage.textContent = "Please enter a valid 10-digit mobile number.";
                formMessage.style.color = "#dc2626";
                phoneNumber.focus();
                return;
            }

            if (subjectValue.length < 3) {
                formMessage.textContent = "Please enter a subject with at least 3 characters.";
                formMessage.style.color = "#dc2626";
                subject.focus();
                return;
            }

            if (!emailValue || !email.checkValidity() || /^\d+$/.test(emailValue.split("@")[0])) {
                formMessage.textContent = "Please enter a valid email address, such as name@example.com.";
                formMessage.style.color = "#dc2626";
                email.focus();
                return;
            }

            formMessage.textContent = "Details submitted successfully!";
            formMessage.style.color = "#16a34a";
            contactForm.reset();
        });
    }

    // Premium shared animations
    (() => {
        const style = document.createElement("style");
        style.textContent = `
            html.galaxy-ready body { opacity: 1; }
            body { opacity: 0; transition: opacity .45s ease; }

            .galaxy-reveal {
                opacity: 0;
                transform: translateY(34px);
                transition: opacity .75s cubic-bezier(.2,.75,.25,1), transform .75s cubic-bezier(.2,.75,.25,1);
            }
            .galaxy-reveal.visible { opacity: 1; transform: translateY(0); }

            .galaxy-card {
                transform-style: preserve-3d;
                will-change: transform;
                transition: transform .28s ease, box-shadow .28s ease;
            }

            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,.45);
                transform: scale(0);
                animation: galaxy-ripple .65s linear;
                pointer-events: none;
            }
            @keyframes galaxy-ripple { to { transform: scale(4); opacity: 0; } }

            .header.scrolled { box-shadow: 0 12px 35px rgba(20,65,120,.12); }

            .floating-card, .signal, .planet, .orbit {
                animation-duration: 5s;
                animation-iteration-count: infinite;
                animation-timing-function: ease-in-out;
            }
            .planet { animation-name: galaxy-float; }
            .floating-card.card-one { animation-name: galaxy-float-card-a; }
            .floating-card.card-two { animation-name: galaxy-float-card-b; }
            .orbit-one { animation-name: galaxy-pulse; }

            @keyframes galaxy-float { 50% { transform: translate(-50%, calc(-50% - 12px)); } }
            @keyframes galaxy-float-card-a { 50% { transform: translateY(-10px); } }
            @keyframes galaxy-float-card-b { 50% { transform: translateY(10px); } }
            @keyframes galaxy-pulse { 50% { opacity: .35; transform: scale(1.04); } }

            @media (prefers-reduced-motion: reduce) {
                body, .galaxy-reveal, .galaxy-card { transition: none !important; }
                .galaxy-reveal { opacity: 1; transform: none; }
                .floating-card, .signal, .planet, .orbit { animation: none !important; }
            }
        `;
        document.head.appendChild(style);

        document.documentElement.classList.add("galaxy-ready");

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const revealTargets = document.querySelectorAll(`
            .section-heading, .hero-text, .hero-visual,
            .pricing-card, .service-card, .feature-box, .feature-card,
            .mission-card, .coverage-card, .benefit-box, .info-box,
            .product-card, .solution-card, .option-card,
            .about-image, .about-text, .contact-info, .contact-form,
            .login-box, .trust-logos, .stat-box
        `);

        revealTargets.forEach((element, index) => {
            element.classList.add("galaxy-reveal", "galaxy-card");
            element.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
        });

        if (reduceMotion) {
            revealTargets.forEach((element) => element.classList.add("visible"));
        } else {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

            revealTargets.forEach((element) => revealObserver.observe(element));
        }

        const header = document.querySelector(".header");
        const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 20);
        window.addEventListener("scroll", updateHeader, { passive: true });
        updateHeader();

        document.querySelectorAll("a[href^='#']").forEach((link) => {
            link.addEventListener("click", (event) => {
                const target = document.querySelector(link.getAttribute("href"));
                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
                }
            });
        });

        document.querySelectorAll(".primary-btn, .secondary-btn, .plan-btn, .nav-btn, .cta-btn, .login-btn, button").forEach((button) => {
            button.style.position = "relative";
            button.style.overflow = "hidden";
            button.addEventListener("click", (event) => {
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const ripple = document.createElement("span");
                ripple.className = "ripple";
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
                ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
                button.appendChild(ripple);
                setTimeout(() => ripple.remove(), 700);
            });
        });

        if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
            document.querySelectorAll(".pricing-card, .service-card, .feature-box, .mission-card, .coverage-card").forEach((card) => {
                card.addEventListener("mousemove", (event) => {
                    const rect = card.getBoundingClientRect();
                    const x = (event.clientX - rect.left) / rect.width - 0.5;
                    const y = (event.clientY - rect.top) / rect.height - 0.5;
                    card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${y * -5}deg) translateY(-5px)`;
                });
                card.addEventListener("mouseleave", () => {
                    card.style.transform = "";
                });
            });

            const hero = document.querySelector(".hero, .service-hero, .about-hero, .plans-hero, .feature-hero");
            if (hero) {
                hero.addEventListener("mousemove", (event) => {
                    const x = (event.clientX / window.innerWidth - 0.5) * 10;
                    const y = (event.clientY / window.innerHeight - 0.5) * 10;
                    hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
                });
            }
        }

        document.querySelectorAll(".hero-stats h3, .stat-box h3").forEach((counter) => {
            const text = counter.textContent.trim();
            const match = text.match(/\d+(?:\.\d+)?/);
            if (!match) return;

            const target = parseFloat(match[0]);
            const suffix = text.replace(match[0], "");
            counter.textContent = `0${suffix}`;

            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const start = performance.now();
                    const duration = 1200;

                    const animate = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const value = target * eased;
                        counter.textContent = `${Number.isInteger(target) ? Math.round(value) : value.toFixed(1)}${suffix}`;
                        if (progress < 1) requestAnimationFrame(animate);
                    };

                    requestAnimationFrame(animate);
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.5 });

            counterObserver.observe(counter);
        });
    })();

    // Plan details and payment modal
    const planCards = document.querySelectorAll(".pricing-card");

    if (planCards.length) {
        const modal = document.createElement("div");
        modal.className = "plan-modal";
        modal.setAttribute("aria-hidden", "true");
        modal.innerHTML = `
            <div class="plan-modal-backdrop" data-close-modal></div>
            <div class="plan-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="planModalTitle">
                <button class="plan-modal-close" type="button" aria-label="Close" data-close-modal>&times;</button>
                <span class="plan-modal-label">SELECTED PLAN</span>
                <h2 id="planModalTitle"></h2>
                <p class="plan-modal-description"></p>

                <div class="plan-modal-content">
                    <div>
                        <h3>Plan Details</h3>
                        <ul class="plan-modal-features"></ul>
                    </div>

                    <div>
                        <h3>Choose Duration</h3>
                        <select id="planDuration" class="plan-duration">
                        </select>

                        <h3>Payment Method</h3>
                        <div class="payment-options">
                            <label><input type="radio" name="paymentMethod" value="UPI" checked><span><i class="fa-solid fa-mobile-screen"></i> UPI</span></label>
                            <label><input type="radio" name="paymentMethod" value="Card"><span><i class="fa-solid fa-credit-card"></i> Card</span></label>
                            <label><input type="radio" name="paymentMethod" value="Net Banking"><span><i class="fa-solid fa-building-columns"></i> Net Banking</span></label>
                        </div>

                        <div class="plan-modal-total">
                            <span>Total Amount</span>
                            <strong id="planModalPrice">$0</strong>
                        </div>

                        <button type="button" class="plan-modal-pay login-btn">Continue to Payment</button>
                        <p class="plan-modal-message" role="alert"></p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const title = modal.querySelector("#planModalTitle");
        const description = modal.querySelector(".plan-modal-description");
        const featureList = modal.querySelector(".plan-modal-features");
        const duration = modal.querySelector("#planDuration");
        const price = modal.querySelector("#planModalPrice");
        const message = modal.querySelector(".plan-modal-message");

        const parseDurations = (card) => {
            const durationItems = card.querySelectorAll(".duration-list li, .price ul li");
            const durations = [];

            durationItems.forEach((item) => {
                const text = item.textContent.trim();
                const amount = text.match(/\$\s*(\d+(?:\.\d+)?)/);
                if (amount) durations.push({ label: text, amount: amount[1] });
            });

            if (!durations.length) {
                const monthly = card.querySelector(".price strong")?.textContent.match(/\d+/)?.[0] || "0";
                durations.push({ label: `1 Month – $${monthly}`, amount: monthly });
            }
            return durations;
        };

        const openModal = (card) => {
            const cardTitle = card.querySelector("h3")?.textContent.trim() || "Galaxy Plan";
            const cardDescription = card.querySelector("p")?.textContent.trim() || "Reliable Galaxy Telecom connectivity.";

            title.textContent = cardTitle;
            description.textContent = cardDescription;
            featureList.innerHTML = "";

            card.querySelectorAll(".feature-list li, ul li").forEach((item) => {
                if (item.querySelector("i") && item.textContent.trim()) {
                    const li = document.createElement("li");
                    li.textContent = item.textContent.trim();
                    li.style.setProperty("--check", '"✓"');
                    featureList.appendChild(li);
                }
            });

            if (!featureList.children.length) {
                card.querySelectorAll("ul li").forEach((item) => {
                    if (!item.textContent.includes("$") && item.textContent.trim()) {
                        const li = document.createElement("li");
                        li.textContent = item.textContent.trim();
                        featureList.appendChild(li);
                    }
                });
            }

            duration.innerHTML = "";
            parseDurations(card).forEach((option, index) => {
                const item = document.createElement("option");
                item.value = option.amount;
                item.textContent = option.label;
                item.dataset.index = index;
                duration.appendChild(item);
            });

            price.textContent = `$${duration.value}`;
            message.textContent = "";
            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("modal-open");
            modal.querySelector(".plan-modal-close").focus();
        };

        const closeModal = () => {
            modal.classList.remove("open");
            modal.setAttribute("aria-hidden", "true");
            document.body.classList.remove("modal-open");
        };

        document.querySelectorAll(".pricing-card .plan-btn")
            .forEach((button) => {
                button.addEventListener("click", (event) => {
                    const card = button.closest(".pricing-card");
                    if (!card) return;
                    event.preventDefault();

                    const planName = card.querySelector("h3")?.textContent.trim() || "Galaxy Plan";
                    const description = card.querySelector("p")?.textContent.trim() || "";
                    const monthlyPrice = card.querySelector(".price strong")?.textContent.trim() || "$0";
                    const speed = Array.from(card.querySelectorAll(".feature-list li, ul li"))
                        .map((item) => item.textContent.trim())
                        .find((text) => /Mbps|Gbps/i.test(text)) || "";

                    const params = new URLSearchParams({
                        plan: planName,
                        description,
                        price: monthlyPrice,
                        speed
                    });

                    window.location.href = `GALAXY_CHOOSEPLAN.html?${params.toString()}`;
                });
            });

        duration.addEventListener("change", () => {
            price.textContent = `$${duration.value}`;
        });

        modal.querySelectorAll("[data-close-modal]").forEach((button) => {
            button.addEventListener("click", closeModal);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
        });

        modal.querySelector(".plan-modal-pay").addEventListener("click", () => {
            const method = modal.querySelector("input[name='paymentMethod']:checked")?.value || "UPI";
            message.textContent = `${method} payment selected. Payment gateway will open securely.`;
            message.style.color = "#16a34a";
        });
    }

    // Dedicated plan activation page
    const activateForm = document.querySelector("#activatePlanForm");
    if (activateForm) {
        const params = new URLSearchParams(window.location.search);
        const planName = params.get("plan") || "Galaxy Plan";
        const planDescription = params.get("description") || "Reliable Galaxy Telecom connectivity.";
        const planPrice = params.get("price") || "$0";
        const planSpeed = params.get("speed") || "";

        document.querySelector("#selectedPlanName").textContent = planName;
        document.querySelector("#selectedPlanDescription").textContent = planDescription;
        document.querySelector("#selectedPlanPrice").textContent = planPrice;
        document.querySelector("#selectedPlanSpeed").textContent = planSpeed;

        const mobileInput = document.querySelector("#customerMobile");
        mobileInput.addEventListener("input", () => {
            mobileInput.value = mobileInput.value.replace(/[^0-9]/g, "").slice(0, 10);
        });

        activateForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const message = document.querySelector("#activatePlanMessage");
            const name = document.querySelector("#customerName").value.trim();
            const mobile = mobileInput.value.trim();
            const email = document.querySelector("#customerEmail");
            const address = document.querySelector("#installationAddress").value.trim();
            const duration = document.querySelector("#planDuration").value;

            if (!/^[a-zA-Z ]{3,}$/.test(name)) {
                message.textContent = "Please enter a valid name.";
                message.style.color = "#dc2626";
                document.querySelector("#customerName").focus();
                return;
            }
            if (!/^[0-9]{10}$/.test(mobile)) {
                message.textContent = "Please enter a valid 10-digit mobile number.";
                message.style.color = "#dc2626";
                mobileInput.focus();
                return;
            }
            if (!email.checkValidity()) {
                message.textContent = "Please enter a valid email address, such as name@example.com.";
                message.style.color = "#dc2626";
                email.focus();
                return;
            }
            if (!duration) {
                message.textContent = "Please select a plan duration.";
                message.style.color = "#dc2626";
                document.querySelector("#planDuration").focus();
                return;
            }
            if (address.length < 10) {
                message.textContent = "Please enter a complete installation address.";
                message.style.color = "#dc2626";
                document.querySelector("#installationAddress").focus();
                return;
            }

            const payment = activateForm.querySelector("input[name='paymentMethod']:checked")?.value || "UPI";
            message.textContent = `${planName} selected for ${duration}. ${payment} payment will continue securely.`;
            message.style.color = "#16a34a";
        });
    }

    const navContainer = document.querySelector(".nav");
    if (navContainer && !document.querySelector(".theme-toggle")) {
        const themeButton = document.createElement("button");
        themeButton.type = "button";
        themeButton.className = "theme-toggle";
        themeButton.setAttribute("aria-label", "Switch to dark mode");

        const updateThemeButton = () => {
            const isDark = document.documentElement.classList.contains("dark-mode");
            themeButton.innerHTML = isDark
                ? '<i class="fa-solid fa-sun"></i>'
                : '<i class="fa-solid fa-moon"></i>';
            themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
            themeButton.title = isDark ? "Light mode" : "Dark mode";
        };

        updateThemeButton();
        themeButton.addEventListener("click", () => {
            const isDark = document.documentElement.classList.toggle("dark-mode");
            localStorage.setItem("galaxyTheme", isDark ? "dark" : "light");
            updateThemeButton();
        });

        const menuButton = navContainer.querySelector(".menu-btn");
        if (menuButton) navContainer.insertBefore(themeButton, menuButton);
        else navContainer.appendChild(themeButton);
    }

    // Website search
    if (navContainer && !document.querySelector(".search-toggle")) {
        const searchButton = document.createElement("button");
        searchButton.type = "button";
        searchButton.className = "search-toggle";
        searchButton.setAttribute("aria-label", "Search website");
        searchButton.setAttribute("title", "Search (Ctrl + K)");
        searchButton.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i>';

        const searchPanel = document.createElement("div");
        searchPanel.className = "search-panel";
        searchPanel.setAttribute("aria-hidden", "true");
        searchPanel.innerHTML = `
            <div class="search-backdrop" data-close-search></div>
            <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Search Galaxy Telecom">
                <div class="search-input-wrap">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input id="siteSearchInput" type="search" placeholder="Search plans, services, information..." autocomplete="off">
                    <button type="button" class="search-close" data-close-search aria-label="Close search"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="search-results" id="siteSearchResults">
                    <p class="search-hint">Start typing to search the website</p>
                </div>
                <p class="search-shortcut"><kbd>Ctrl</kbd> + <kbd>K</kbd> to search · <kbd>Esc</kbd> to close</p>
            </div>
        `;
        document.body.appendChild(searchPanel);

        const searchInput = searchPanel.querySelector("#siteSearchInput");
        const searchResults = searchPanel.querySelector("#siteSearchResults");

        const searchIndex = [
            { title: "Home", description: "Galaxy Telecom homepage, connectivity and overview", url: "GALAXY_HOME.html", type: "Page", keywords: "home telecom welcome main" },
            { title: "About Galaxy Telecom", description: "Company information, mission and experience", url: "GALAXY_ABOUT.html", type: "Page", keywords: "about company mission team experience" },
            { title: "Internet Services", description: "Fast and reliable internet connectivity", url: "GALAXY_SERVICE.html", type: "Service", keywords: "internet broadband wifi service" },
            { title: "Mobile Solutions", description: "Mobile plans and 4G 5G services", url: "GALAXY_MOBILESOLUTION.html", type: "Service", keywords: "mobile 4g 5g sim phone" },
            { title: "Business Solutions", description: "Business internet and enterprise connectivity", url: "GALAXY_BUSSINES.html", type: "Service", keywords: "business enterprise office broadband" },
            { title: "Cloud Services", description: "Secure cloud hosting and storage solutions", url: "GALAXY_CLOUD.html", type: "Service", keywords: "cloud storage hosting server" },
            { title: "Discover Galaxy Telecom", description: "Explore Galaxy Telecom services, innovation and connected technology", url: "GALAXY_DISCOVER.html", type: "Page", keywords: "discover explore innovation technology connected world" },
            { title: "Network Features", description: "Fast speed, enterprise security, wide coverage and reliable support", url: "GALAXY_FEATURE.html", type: "Feature", keywords: "feature speed security coverage uptime support reliable" },
            { title: "Galaxy Lite", description: "Affordable 50 Mbps internet plan starting at $5", url: "GALAXY_PLANE.html", type: "Budget Plan", keywords: "lite cheap budget affordable 50 mbps 5" },
            { title: "Home Connect", description: "100 Mbps home internet plan", url: "GALAXY_HOMECONNECT.html", type: "Plan", keywords: "home connect internet 100 mbps" },
            { title: "Galaxy Pro", description: "Premium 500 Mbps internet plan", url: "GALAXY_GALAXYPRO.html", type: "Plan", keywords: "pro premium 500 mbps gaming" },
            { title: "Family Plus", description: "300 Mbps plan for families", url: "GALAXY_PLANE.html", type: "Medium Plan", keywords: "family plus 300 mbps medium" },
            { title: "Gaming Pro", description: "Low-latency 700 Mbps gaming plan", url: "GALAXY_PLANE.html", type: "Plan", keywords: "gaming pro 700 mbps low latency" },
            { title: "Enterprise Max", description: "1 Gbps business internet with dedicated support", url: "GALAXY_GALAXENTERPRIZE.html", type: "Business Plan", keywords: "enterprise max 1 gbps business" },
            { title: "Coverage", description: "Network coverage areas and availability", url: "GALAXY_COVERAGE.html", type: "Page", keywords: "coverage network area location" },
            { title: "Features", description: "Galaxy Telecom network features", url: "GALAXY_FEATURE.html", type: "Page", keywords: "features speed security uptime" },
            { title: "Contact Us", description: "Customer support and contact information", url: "GALAXY_CONTACT.html", type: "Page", keywords: "contact support phone email address" },
            { title: "Login", description: "Login or submit customer details", url: "GALAXY_LOGINPAGE.html", type: "Account", keywords: "login account sign in name mobile email" }
        ];

        const openSearch = () => {
            searchPanel.classList.add("open");
            searchPanel.setAttribute("aria-hidden", "false");
            document.body.classList.add("search-open");
            setTimeout(() => searchInput.focus(), 80);
        };

        const closeSearch = () => {
            searchPanel.classList.remove("open");
            searchPanel.setAttribute("aria-hidden", "true");
            document.body.classList.remove("search-open");
            searchInput.value = "";
            searchResults.innerHTML = '<p class="search-hint">Start typing to search the website</p>';
        };

        const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const renderResults = (query) => {
            const normalizedQuery = query.trim().toLowerCase();
            if (!normalizedQuery) {
                searchResults.innerHTML = '<p class="search-hint">Start typing to search the website</p>';
                return;
            }

            const words = normalizedQuery.split(/\s+/).filter(Boolean);
            const matches = searchIndex.filter((item) => {
                const searchable = `${item.title} ${item.description} ${item.keywords} ${item.type}`.toLowerCase();
                return words.every((word) => searchable.includes(word));
            }).slice(0, 8);

            if (!matches.length) {
                searchResults.innerHTML = `
                    <div class="search-empty">
                        <i class="fa-solid fa-circle-info"></i>
                        <strong>No results found</strong>
                        <span>Try "plan", "internet", "business" or "contact"</span>
                    </div>`;
                return;
            }

            const safeQuery = escapeRegExp(normalizedQuery);
            searchResults.innerHTML = matches.map((item) => `
                <a class="search-result" href="${item.url}">
                    <span class="search-result-icon"><i class="fa-solid fa-arrow-right"></i></span>
                    <span>
                        <small>${item.type}</small>
                        <strong>${item.title.replace(new RegExp(`(${safeQuery})`, "gi"), "<mark>$1</mark>")}</strong>
                        <p>${item.description}</p>
                    </span>
                </a>
            `).join("");
        };

        searchButton.addEventListener("click", openSearch);
        searchPanel.querySelectorAll("[data-close-search]").forEach((element) => element.addEventListener("click", closeSearch));
        searchInput.addEventListener("input", () => renderResults(searchInput.value));

        document.addEventListener("keydown", (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventEvent?.();
                event.preventDefault();
                openSearch();
            }
            if (event.key === "Escape" && searchPanel.classList.contains("open")) closeSearch();
        });

        const menuButton = navContainer.querySelector(".menu-btn");
        if (menuButton) navContainer.insertBefore(searchButton, menuButton);
        else navContainer.appendChild(searchButton);
    }

    // Image slider and gallery preview
    document.querySelectorAll("[data-slider]").forEach((slider) => {
        const slides = Array.from(slider.querySelectorAll(".slider-slide"));
        const dots = Array.from(slider.querySelectorAll(".slider-dot"));
        const previous = slider.querySelector(".slider-prev");
        const next = slider.querySelector(".slider-next");
        let slideIndex = 0;
        let timer;

        const showSlide = (index) => {
            slideIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => slide.classList.toggle("active", i === slideIndex));
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === slideIndex);
                if (i === slideIndex) dot.setAttribute("aria-current", "true");
                else dot.removeAttribute("aria-current");
            });
        };

        const restartTimer = () => {
            window.clearInterval(timer);
            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                timer = window.setInterval(() => showSlide(slideIndex + 1), 5000);
            }
        };

        previous?.addEventListener("click", () => {
            showSlide(slideIndex - 1);
            restartTimer();
        });
        next?.addEventListener("click", () => {
            showSlide(slideIndex + 1);
            restartTimer();
        });
        dots.forEach((dot, i) => dot.addEventListener("click", () => {
            showSlide(i);
            restartTimer();
        }));

        slider.addEventListener("mouseenter", () => window.clearInterval(timer));
        slider.addEventListener("mouseleave", restartTimer);
        slider.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") showSlide(slideIndex - 1);
            if (event.key === "ArrowRight") showSlide(slideIndex + 1);
        });

        showSlide(0);
        restartTimer();
    });

    const galleries = document.querySelectorAll("[data-gallery]");
    galleries.forEach((gallery) => {
        const items = Array.from(gallery.querySelectorAll(".gallery-item"));
        if (!items.length) return;

        const lightbox = document.createElement("div");
        lightbox.className = "galaxy-lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Image preview");
        lightbox.setAttribute("aria-hidden", "true");
        lightbox.innerHTML = `
            <button class="lightbox-close" type="button" aria-label="Close image preview">&times;</button>
            <button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
            <figure><img class="galaxy-lightbox-image" src="" alt=""></figure>
            <button class="lightbox-arrow lightbox-next" type="button" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
        `;
        document.body.appendChild(lightbox);

        const preview = lightbox.querySelector(".galaxy-lightbox-image");
        let previewIndex = 0;

        const showPreview = (index) => {
            previewIndex = (index + items.length) % items.length;
            preview.src = items[previewIndex].dataset.full || items[previewIndex].querySelector("img")?.src || "";
            preview.alt = items[previewIndex].querySelector("img")?.alt || "Gallery preview";
        };

        const openPreview = (index) => {
            showPreview(index);
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.classList.add("modal-open");
            lightbox.querySelector(".lightbox-close").focus();
        };

        const closePreview = () => {
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            document.body.classList.remove("modal-open");
            items[previewIndex]?.focus();
        };

        items.forEach((item, index) => item.addEventListener("click", () => openPreview(index)));
        lightbox.querySelector(".lightbox-close").addEventListener("click", closePreview);
        lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showPreview(previewIndex - 1));
        lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPreview(previewIndex + 1));
        lightbox.addEventListener("click", (event) => {
            if (event.target === lightbox) closePreview();
        });
        document.addEventListener("keydown", (event) => {
            if (!lightbox.classList.contains("open")) return;
            if (event.key === "Escape") closePreview();
            if (event.key === "ArrowLeft") showPreview(previewIndex - 1);
            if (event.key === "ArrowRight") showPreview(previewIndex + 1);
        });
    });

    // Complete interactions for all plan-card layouts
    document.querySelectorAll(".plan-card .plan-btn").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            const card = button.closest(".plan-card");
            const planName = card?.querySelector("h3")?.textContent.trim() || "Galaxy Plan";
            const planPrice = card?.querySelector("h2, .plan-price")?.textContent.trim() || "$0";
            const planDescription = card?.querySelector("p")?.textContent.trim() || "Reliable Galaxy Telecom connectivity.";
            const params = new URLSearchParams({
                plan: planName,
                description: planDescription,
                price: planPrice,
                speed: planDescription
            });
            window.location.href = `GALAXY_CHOOSEPLAN.html?${params.toString()}`;
        });
    });

    // Complete the generic contact form used outside the login page
    document.querySelectorAll(".contact-form form").forEach((form) => {
        const inputs = form.querySelectorAll("input");
        const phone = Array.from(inputs).find((input) => input.type === "tel");
        const name = Array.from(inputs).find((input) => input.type === "text" && /name/i.test(input.placeholder));

        phone?.addEventListener("input", () => {
            phone.value = phone.value.replace(/[^0-9]/g, "").slice(0, 10);
        });
        name?.addEventListener("input", () => {
            name.value = name.value.replace(/[^a-zA-Z ]/g, "");
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = form.querySelector('input[type="email"]');
            const textarea = form.querySelector("textarea");

            if (name && !/^[a-zA-Z ]{3,}$/.test(name.value.trim())) {
                alert("Please enter a valid name (letters only).");
                name.focus();
                return;
            }
            if (phone && !/^[0-9]{10}$/.test(phone.value.trim())) {
                alert("Please enter a valid 10-digit mobile number.");
                phone.focus();
                return;
            }
            if (email && !email.checkValidity()) {
                alert("Please enter a valid email address.");
                email.focus();
                return;
            }
            if (textarea && textarea.value.trim().length < 10) {
                alert("Please enter a message of at least 10 characters.");
                textarea.focus();
                return;
            }

            alert("Thank you! Your message has been submitted successfully.");
            form.reset();
        });
    });

    // Back-to-top button for easy navigation on every page
    const backToTop = document.createElement("button");
    backToTop.type = "button";
    backToTop.className = "galaxy-back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    const backToTopStyle = document.createElement("style");
    backToTopStyle.textContent = `
        .galaxy-back-to-top {
            position: fixed; right: 24px; bottom: 24px; z-index: 1100;
            width: 46px; height: 46px; border: 0; border-radius: 50%;
            display: grid; place-items: center; color: #fff;
            background: linear-gradient(135deg, #3a86ff, #1261d1);
            box-shadow: 0 10px 26px rgba(18,97,209,.32);
            cursor: pointer; opacity: 0; visibility: hidden;
            transform: translateY(14px); transition: .25s;
        }
        .galaxy-back-to-top.visible { opacity: 1; visibility: visible; transform: translateY(0); }
        @media (max-width: 600px) { .galaxy-back-to-top { right: 16px; bottom: 16px; } }
    `;
    document.head.appendChild(backToTopStyle);

    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
});