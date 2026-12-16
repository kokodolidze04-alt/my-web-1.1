/* =========================================================
   "NEED AN APP?" POPUP (myweb 4.18)
   Native <dialog>: showModal() traps focus, makes the page
   behind it inert and closes on Esc. This file adds the
   open buttons, the close button, closing on a backdrop
   click, the scroll lock and an exit animation.
========================================================= */

(function () {
    "use strict";

    const dialog = document.getElementById("app-modal");
    if (!dialog || typeof dialog.showModal !== "function") return;

    const root = document.documentElement;
    let opener = null;
    let closing = false;

    function open(trigger) {
        if (dialog.open) return;
        opener = trigger || null;
        root.classList.add("app-modal-lock");
        dialog.classList.remove("is-closing");
        dialog.showModal();
        dialog.scrollTop = 0;
        const inner = dialog.querySelector(".app-modal-inner");
        if (inner) inner.scrollTop = 0;
    }

    function finishClose() {
        closing = false;
        dialog.classList.remove("is-closing");
        if (dialog.open) dialog.close();
    }

    function close() {
        if (!dialog.open || closing) return;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) {
            dialog.close();
            return;
        }
        closing = true;
        dialog.classList.add("is-closing");
        const done = () => finishClose();
        dialog.addEventListener("animationend", done, { once: true });
        setTimeout(() => { if (closing) done(); }, 320);
    }

    document.addEventListener("click", event => {
        const trigger = event.target.closest("[data-app-modal-open]");
        if (trigger) {
            event.preventDefault();
            open(trigger);
            return;
        }
        if (event.target.closest("[data-app-modal-close]")) {
            close();
        }
    });

    /* Click on the dimmed backdrop (outside the panel) closes it.
       A link to a section of this same page (about.html#ios while
       on about.html) closes the popup first, then jumps there. */
    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            close();
            return;
        }
        const link = event.target.closest("a[href*='#']");
        if (!link) return;
        const url = new URL(link.href, location.href);
        if (url.pathname !== location.pathname || !url.hash) return;
        event.preventDefault();
        event.stopPropagation();
        dialog.addEventListener("close", () => {
            const target = document.getElementById(url.hash.slice(1));
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", url.hash);
        }, { once: true });
        close();
    });

    /* Esc: run the same exit animation instead of closing at once. */
    dialog.addEventListener("cancel", event => {
        event.preventDefault();
        close();
    });

    dialog.addEventListener("close", () => {
        closing = false;
        dialog.classList.remove("is-closing");
        root.classList.remove("app-modal-lock");
        if (opener && document.contains(opener)) {
            opener.focus({ preventScroll: true });
        }
        opener = null;
    });
})();
