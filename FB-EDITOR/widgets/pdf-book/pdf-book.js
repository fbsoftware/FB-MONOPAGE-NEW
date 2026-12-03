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

            const vendor = settings.vendorUrl.replace(/\/+$/, "");

            PDFJS.workerSrc = vendor + "/js/pdf.worker.js";

            const scene = $(root).FlipBook({

                pdf: settings.pdf,

                template: {

                    html: vendor +
                        "/templates/default-book-view.html",

                    links: [{
                        rel: "stylesheet",
                        href: vendor +
                            "/css/font-awesome.min.css"
                    }],

                    styles: [
                        vendor + "/css/" +
                        settings.theme + "-book-view.css"
                    ],

                    script: vendor +
                        "/js/default-book-view.js"
                }
            });

            return {

    resize() {

        if (scene.ready && scene.visual) {

            scene.visual.onWindowResize();

        }

    },

    destroy() {

        if (typeof scene.dispose === "function") {

            scene.dispose();

        }

    }

};
        }

    };

})();