/* =========================================================
   KOKOS-LAB — MOTION, THEME & SOUND (myweb 4.11)
   - Light / dark theme with an animated circular switch
   - Synthesized UI sounds (Web Audio, no audio files) + mute
   - Magnetic buttons, click ripples, card spotlight
   - Scroll reveal with stagger, scroll progress bar
   - Pointer parallax for the three hero showcase cards
   Everything respects prefers-reduced-motion.
========================================================= */

(() => {
    "use strict";

    window.__kokosMotion = true;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionOK = () => !reduceMotion.matches;
    const lang = () => (localStorage.getItem("kokos-lang") === "en" ? "en" : "ka");

    const LABELS = {
        ka: {
            toLight: "ნათელ რეჟიმზე გადართვა",
            toDark: "მუქ რეჟიმზე გადართვა",
            soundOff: "ხმის გამორთვა",
            soundOn: "ხმის ჩართვა"
        },
        en: {
            toLight: "Switch to light mode",
            toDark: "Switch to dark mode",
            soundOff: "Turn sounds off",
            soundOn: "Turn sounds on"
        }
    };


    /* =====================================================
       SOUND — tiny synthesized clicks, off with one toggle
    ===================================================== */

    const Sound = (() => {
        let ctx = null;
        let master = null;
        let enabled = localStorage.getItem("kokos-sound") !== "off";

        const ensure = () => {
            if (!ctx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return null;
                ctx = new AC();
                master = ctx.createGain();
                master.gain.value = 0.55;
                master.connect(ctx.destination);
            }
            if (ctx.state === "suspended") ctx.resume();
            return ctx;
        };

        const tone = ({ freq = 600, to = null, type = "sine", dur = 0.08, vol = 0.05, delay = 0 }) => {
            if (!enabled) return;
            const c = ensure();
            if (!c) return;

            const t = c.currentTime + delay;
            const osc = c.createOscillator();
            const gain = c.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, t);
            if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);

            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.exponentialRampToValueAtTime(vol, t + 0.006);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

            osc.connect(gain);
            gain.connect(master);
            osc.start(t);
            osc.stop(t + dur + 0.03);
        };

        return {
            get enabled() { return enabled; },
            set enabled(value) {
                enabled = value;
                localStorage.setItem("kokos-sound", value ? "on" : "off");
            },
            click() {
                tone({ freq: 540, to: 320, type: "triangle", dur: 0.085, vol: 0.06 });
            },
            soft() {
                tone({ freq: 880, to: 700, type: "sine", dur: 0.06, vol: 0.035 });
            },
            themeLight() {
                tone({ freq: 523, dur: 0.12, vol: 0.045 });
                tone({ freq: 784, dur: 0.18, vol: 0.045, delay: 0.08 });
            },
            themeDark() {
                tone({ freq: 784, dur: 0.12, vol: 0.045 });
                tone({ freq: 523, dur: 0.18, vol: 0.045, delay: 0.08 });
            },
            chime() {
                tone({ freq: 660, dur: 0.1, vol: 0.04 });
                tone({ freq: 990, dur: 0.16, vol: 0.04, delay: 0.07 });
            }
        };
    })();


    /* =====================================================
       THEME — circular reveal from the toggle button
    ===================================================== */

    const themeBtn = document.getElementById("theme-toggle");
    const soundBtn = document.getElementById("sound-toggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const currentTheme = () => (root.dataset.theme === "light" ? "light" : "dark");

    const syncControls = () => {
        const L = LABELS[lang()];
        if (themeBtn) {
            themeBtn.setAttribute("aria-label", currentTheme() === "light" ? L.toDark : L.toLight);
        }
        if (soundBtn) {
            soundBtn.setAttribute("aria-pressed", String(Sound.enabled));
            soundBtn.setAttribute("aria-label", Sound.enabled ? L.soundOff : L.soundOn);
            soundBtn.classList.toggle("is-muted", !Sound.enabled);
        }
        if (metaTheme) {
            metaTheme.setAttribute("content", currentTheme() === "light" ? "#f6f7f9" : "#050505");
        }
    };

    const applyTheme = theme => {
        root.dataset.theme = theme;
        localStorage.setItem("kokos-theme", theme);
        syncControls();
        document.dispatchEvent(new CustomEvent("kokos:themechange", { detail: theme }));
    };

    const switchTheme = () => {
        const next = currentTheme() === "light" ? "dark" : "light";

        if (next === "light") Sound.themeLight();
        else Sound.themeDark();

        if (!document.startViewTransition || !motionOK()) {
            root.classList.add("theme-fading");
            applyTheme(next);
            window.setTimeout(() => root.classList.remove("theme-fading"), 500);
            return;
        }

        const rect = themeBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

        root.classList.add("theme-switching");

        const transition = document.startViewTransition(() => applyTheme(next));

        transition.ready.then(() => {
            root.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`
                    ]
                },
                {
                    duration: 750,
                    easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                    pseudoElement: "::view-transition-new(root)"
                }
            );
        }).catch(() => {});

        transition.finished.finally(() => root.classList.remove("theme-switching"));
    };

    themeBtn?.addEventListener("click", switchTheme);

    soundBtn?.addEventListener("click", () => {
        Sound.enabled = !Sound.enabled;
        if (Sound.enabled) Sound.chime();
        syncControls();
    });

    // labels follow the language switch
    document.getElementById("lang-toggle")?.addEventListener("click", () => {
        window.setTimeout(syncControls, 0);
    });

    syncControls();


    /* =====================================================
       CLICK SOUNDS + RIPPLE
    ===================================================== */

    const CLICKABLE = [
        "button",
        ".primary-btn",
        ".secondary-btn",
        ".submit-btn",
        ".details-btn",
        ".course-btn",
        ".opportunity-button",
        ".nav-links a",
        ".footer-nav a",
        ".back-btn",
        ".circle-btn",
        ".info-row",
        ".contact-method",
        ".hero-projects-link",
        ".web-hire-note a",
        ".logo"
    ].join(",");

    const RIPPLE = ".primary-btn, .secondary-btn, .submit-btn, .details-btn, .course-btn, .opportunity-button";

    document.addEventListener("pointerdown", event => {
        if (event.button !== 0) return;
        const target = event.target.closest(CLICKABLE);
        if (!target || target === themeBtn || target === soundBtn) return;

        if (target.matches(".nav-links a, .footer-nav a, .logo, .back-btn")) Sound.soft();
        else Sound.click();

        if (motionOK() && target.matches(RIPPLE)) {
            const rect = target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 2.2;
            const ripple = document.createElement("span");
            ripple.className = "btn-ripple";
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
            target.appendChild(ripple);
            ripple.addEventListener("animationend", () => ripple.remove());
        }
    }, { passive: true });


    /* =====================================================
       MAGNETIC BUTTONS (uses `translate`, so existing
       hover transforms keep working)
    ===================================================== */

    const MAGNETIC = [
        ".primary-btn",
        ".secondary-btn",
        ".submit-btn",
        ".opportunity-button",
        ".details-btn",
        ".course-btn",
        ".nav-tool-btn",
        ".lang-btn",
        ".circle-btn",
        ".hero-projects-link"
    ].join(",");

    const clamp = (value, max) => Math.max(-max, Math.min(max, value));

    if (finePointer.matches && motionOK()) {
        document.querySelectorAll(MAGNETIC).forEach(el => {
            const small = el.matches(".nav-tool-btn, .lang-btn, .circle-btn");
            const strength = small ? 0.4 : 0.3;
            const maxX = small ? 6 : 12;
            const maxY = small ? 5 : 8;

            let tx = 0, ty = 0, cx = 0, cy = 0, frame = null;

            const loop = () => {
                cx += (tx - cx) * 0.2;
                cy += (ty - cy) * 0.2;
                el.style.translate = `${cx.toFixed(2)}px ${cy.toFixed(2)}px`;

                if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
                    frame = requestAnimationFrame(loop);
                } else {
                    frame = null;
                    if (tx === 0 && ty === 0) el.style.translate = "";
                }
            };

            const kick = () => {
                if (!frame) frame = requestAnimationFrame(loop);
            };

            el.addEventListener("pointermove", event => {
                const rect = el.getBoundingClientRect();
                tx = clamp((event.clientX - (rect.left + rect.width / 2)) * strength, maxX);
                ty = clamp((event.clientY - (rect.top + rect.height / 2)) * strength, maxY);
                kick();
            });

            el.addEventListener("pointerleave", () => {
                tx = 0;
                ty = 0;
                kick();
            });
        });
    }


    /* =====================================================
       CARD SPOTLIGHT — soft light that follows the cursor
    ===================================================== */

    const CARDS = [
        ".home-service-card",
        ".pricing-card",
        ".process-card",
        ".position-point",
        ".blender-info-card",
        ".final-step-card",
        ".faq-item",
        ".about-project-card",
        ".about-experience-card",
        ".glass-card-style",
        ".consult-box",
        ".home-final-cta"
    ].join(",");

    if (finePointer.matches && motionOK()) {
        document.querySelectorAll(CARDS).forEach(card => {
            if (card.parentElement?.closest(".has-spotlight")) return;

            card.classList.add("has-spotlight");
            const glow = document.createElement("span");
            glow.className = "card-spotlight";
            glow.setAttribute("aria-hidden", "true");
            card.appendChild(glow);

            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
                card.style.setProperty("--my", `${event.clientY - rect.top}px`);
            });
        });
    }


    /* =====================================================
       SCROLL REVEAL — staggered, uses `translate`/`scale`
    ===================================================== */

    const REVEAL = [
        "main .section-kicker",
        "main h2",
        ".section-title",
        ".home-services-header p",
        ".positioning-copy p",
        CARDS,
        ".tech-stack-card",
        ".opportunity-card",
        ".workflow-steps > *",
        ".project-tech-stack",
        ".contact-bento-grid > *"
    ].join(",");

    const HERO_AREAS = ".home-hero, .hero, .contact-page-header, .consult-intro, .about-hero";

    if ("IntersectionObserver" in window && motionOK()) {
        const targets = [];

        document.querySelectorAll(REVEAL).forEach(el => {
            if (el.closest(HERO_AREAS)) return;
            if (el.parentElement?.closest("[data-reveal]")) return;
            el.setAttribute("data-reveal", "");
            targets.push(el);
        });

        // stagger siblings that share a parent
        const groups = new Map();
        targets.forEach(el => {
            const list = groups.get(el.parentElement) || [];
            list.push(el);
            groups.set(el.parentElement, list);
        });
        groups.forEach(list => {
            list.forEach((el, i) => el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`));
        });

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                el.classList.add("is-revealed");
                observer.unobserve(el);

                // hand the element back to its own CSS once it has arrived
                window.setTimeout(() => {
                    el.removeAttribute("data-reveal");
                    el.classList.remove("is-revealed");
                    el.style.removeProperty("--reveal-delay");
                }, 1600);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

        targets.forEach(el => observer.observe(el));
    } else {
        root.classList.remove("js-motion");
    }


    /* =====================================================
       SCROLL PROGRESS BAR
    ===================================================== */

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);

    let progressFrame = null;
    const updateProgress = () => {
        progressFrame = null;
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    window.addEventListener("scroll", () => {
        if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
    }, { passive: true });
    updateProgress();


    /* =====================================================
       PAGE TRANSITIONS
       Chrome / Edge / Safari 18.2+: CSS cross-document View
       Transitions (style.css section 36). Others: fade the
       page out on link click, fade the next one in.
    ===================================================== */

    const nativePageTransitions = "onpagereveal" in window && CSS.supports("view-transition-name: a");

    if (!nativePageTransitions && motionOK()) {
        document.addEventListener("click", event => {
            if (event.defaultPrevented || event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const link = event.target.closest("a[href]");
            if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

            const url = new URL(link.href, location.href);
            if (url.origin !== location.origin) return;
            if (url.pathname === location.pathname && url.hash) return;
            if (!/\.html$|\/$/.test(url.pathname)) return;

            event.preventDefault();
            root.classList.add("page-leaving");
            window.setTimeout(() => { location.href = url.href; }, 300);
        });

        // back/forward cache: never come back to a faded page
        window.addEventListener("pageshow", event => {
            if (event.persisted) root.classList.remove("page-leaving");
        });
    }


    /* =====================================================
       HERO SHOWCASE — three cards at different depths
    ===================================================== */

    const hero = document.querySelector(".home-hero");
    const showcase = document.querySelector(".hero-showcase");

    if (hero && showcase && finePointer.matches && motionOK()) {
        const win = showcase.querySelector(".showcase-window");
        const code = showcase.querySelector(".showcase-code");
        const cube = showcase.querySelector(".showcase-cube-card");
        let tx = 0, ty = 0, cx = 0, cy = 0, frame = null, bounds = null;

        const render = () => {
            if (win) {
                win.style.transform =
                    `perspective(1400px) rotateY(${(-9 + cx * 10).toFixed(2)}deg) rotateX(${(3 - cy * 8).toFixed(2)}deg) ` +
                    `translate3d(${(cx * 14).toFixed(1)}px, ${(cy * 12).toFixed(1)}px, 0)`;
            }
            if (code) code.style.transform = `translate3d(${(cx * 34).toFixed(1)}px, ${(cy * 26).toFixed(1)}px, 0)`;
            if (cube) cube.style.transform = `translate3d(${(cx * 44).toFixed(1)}px, ${(cy * 34).toFixed(1)}px, 0)`;
        };

        const loop = () => {
            cx += (tx - cx) * 0.1;
            cy += (ty - cy) * 0.1;
            render();
            frame = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001
                ? requestAnimationFrame(loop)
                : null;
        };

        hero.addEventListener("pointerenter", () => { bounds = hero.getBoundingClientRect(); });

        hero.addEventListener("pointermove", event => {
            if (!bounds) bounds = hero.getBoundingClientRect();
            tx = (event.clientX - bounds.left) / bounds.width - 0.5;
            ty = (event.clientY - bounds.top) / bounds.height - 0.5;
            if (!frame) frame = requestAnimationFrame(loop);
        });

        hero.addEventListener("pointerleave", () => {
            tx = 0;
            ty = 0;
            bounds = null;
            if (!frame) frame = requestAnimationFrame(loop);
        });

        window.addEventListener("scroll", () => { bounds = null; }, { passive: true });
    }
})();
