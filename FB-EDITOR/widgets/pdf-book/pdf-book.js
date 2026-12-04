/* ==========================================
   FB-EDITOR - Motore PDF Book
   ========================================== */

(function () {

    "use strict";

    window.FBPDFBook = {

        init(root, options = {}) {

            const settings = {
                pdf: "",
                vendorUrl: "",
                theme: "black",
                ...options
            };

            if (!settings.pdf || !settings.vendorUrl) {
                return null;
            }

            const vendor =
                settings.vendorUrl.replace(/\/+$/, "");

            const themeUrl = theme =>
                vendor + "/css/" +
                theme + "-book-view.css";

            settings.theme =
                settings.theme === "white"
                    ? "white"
                    : "black";

            PDFJS.workerSrc =
                vendor + "/js/pdf.worker.js";

            //=================================
            // Aggiornamento CSS del tema
            //=================================
            function applyTheme() {

                const frame = root.querySelector("iframe");

                const link = frame?.contentDocument
                    ?.getElementById("fb-pdf-book-theme");

                if (!link) return;

                const url = themeUrl(settings.theme);

                if (link.getAttribute("href") !== url) {
                    link.setAttribute("href", url);
                }

            }

            const scene = $(root).FlipBook({

                pdf: settings.pdf,

                template: {

                    html: vendor +
                        "/templates/default-book-view.html",

                    links: [
                        {
                            rel: "stylesheet",
                            href: vendor +
                                "/css/font-awesome.min.css"
                        },
                        {
                            id: "fb-pdf-book-theme",
                            rel: "stylesheet",
                            href: themeUrl(settings.theme)
                        }
                    ],

                    styles: [],

                    script: vendor +
                        "/js/default-book-view.js"
                },

                ready(scene) {

                    applyTheme();

                    requestAnimationFrame(function () {

                        if (scene.ready && scene.visual) {
                            scene.visual.onWindowResize();
                        }

                    });

                }

            });

            return {

                // Ridimensionamento
                resize() {

                    if (scene.ready && scene.visual) {
                        scene.visual.onWindowResize();
                    }

                },

                // Cambio dinamico tema
                setTheme(theme) {

                    settings.theme =
                        theme === "white"
                            ? "white"
                            : "black";

                    applyTheme();

                },

                // Distruzione istanza
                destroy() {

                    if (typeof scene.dispose === "function") {
                        scene.dispose();
                    }

                }

            };

        }

    };

})();