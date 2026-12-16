/* =========================================================
   KOKOS-LAB — PAGE TRANSITION (myweb 4.15)
   The next page bursts open in a circle from the link you
   clicked, with a glowing blue ring on the circle's edge.
   Loaded in <head> (not deferred) so it is listening before
   the new page's first frame. Styles: style.css section 36.
========================================================= */

(function () {
    "use strict";

    var root = document.documentElement;
    var KEY = "kokos-vt-point";
    var DURATION = 900;
    var EASING = "cubic-bezier(0.45, 0, 0.15, 1)";

    var quiet = function () {};

    var silence = function (vt) {
        vt.ready.catch(quiet);
        vt.finished.catch(quiet);
        if (vt.updateCallbackDone) vt.updateCallbackDone.catch(quiet);
    };

    var readPoint = function () {
        var point = null;
        try {
            point = JSON.parse(sessionStorage.getItem(KEY));
            sessionStorage.removeItem(KEY);
        } catch (e) {}
        return point && typeof point.x === "number" ? point : { x: 0.5, y: 0.5 };
    };

    // remember where the user clicked, as a share of the screen
    addEventListener("click", function (event) {
        var link = event.target.closest && event.target.closest("a[href]");
        if (!link) return;

        var x = event.clientX;
        var y = event.clientY;
        if (!x && !y) {
            var rect = link.getBoundingClientRect();
            x = rect.left + rect.width / 2;
            y = rect.top + rect.height / 2;
        }

        try {
            sessionStorage.setItem(KEY, JSON.stringify({ x: x / innerWidth, y: y / innerHeight }));
        } catch (e) {}
    }, true);

    addEventListener("pageswap", function (event) {
        if (event.viewTransition) silence(event.viewTransition);
    });

    addEventListener("pagereveal", function (event) {
        var vt = event.viewTransition;
        if (!vt) return;
        silence(vt);

        var point = readPoint();

        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            vt.skipTransition();
            return;
        }

        var w = innerWidth;
        var h = innerHeight;
        var x = point.x * w;
        var y = point.y * h;
        var radius = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 40;

        root.classList.add("vt-arrival");

        // the ring lives on <html> so it exists before <body> is parsed
        var ring = document.createElement("div");
        ring.className = "vt-ring";
        ring.setAttribute("aria-hidden", "true");
        ring.style.left = x + "px";
        ring.style.top = y + "px";
        root.appendChild(ring);

        vt.ready.then(function () {
            var timing = { duration: DURATION, easing: EASING, fill: "both" };

            root.animate(
                {
                    clipPath: [
                        "circle(0px at " + x + "px " + y + "px)",
                        "circle(" + radius + "px at " + x + "px " + y + "px)"
                    ]
                },
                {
                    duration: DURATION,
                    easing: EASING,
                    fill: "both",
                    pseudoElement: "::view-transition-new(root)"
                }
            );

            ring.animate(
                {
                    width: ["0px", radius * 2 + "px"],
                    height: ["0px", radius * 2 + "px"]
                },
                timing
            );

            ring.animate(
                [
                    { opacity: 1, offset: 0 },
                    { opacity: 1, offset: 0.72 },
                    { opacity: 0, offset: 1 }
                ],
                { duration: DURATION, fill: "both" }
            );
        }, quiet);

        var done = function () {
            ring.remove();
            root.classList.remove("vt-arrival");
        };
        vt.finished.then(done, done);
    });
})();
