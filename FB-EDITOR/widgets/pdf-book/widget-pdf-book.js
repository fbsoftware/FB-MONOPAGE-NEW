// ==========================================
// FB-EDITOR - Widget PDF Book
// ==========================================

editor.widgets["pdf-book"] = {

    label: "PDF Book",
    icon: "📖",

    defaultProps: {
        pdf: "",
        height: 600,
        theme: "black",
        padding: 0,
        margin: 0,
        customCss: "",
        customClass: ""
    },

    fields: {

        pdf: {
            type: "text",
            label: "Percorso PDF",
            group: "contenuto"
        },

        height: {
            type: "number",
            label: "Altezza px",
            min: 200,
            group: "stile"
        },

        theme: {
            type: "select",
            label: "Tema",
            group: "stile",
            options: {
                black: "Nero",
                white: "Bianco"
            }
        },

        padding: {
            type: "number",
            label: "Padding px",
            group: "stile"
        },

        margin: {
            type: "number",
            label: "Margin px",
            group: "stile"
        },

        customCss: {
            type: "textarea",
            label: "CSS personalizzato",
            group: "avanzate"
        },

        customClass: {
            type: "text",
            label: "Classe CSS",
            group: "avanzate"
        }
    },

    render(widget) {

        const p = widget.props || {};

        const esc = value =>
            String(value ?? "").replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c]));

        const pdf = editor.resolveAssetUrl(p.pdf || "");

        const height = Math.max(
            200, Number(p.height) || 600
        );

        if (!pdf) {

            return `
                <div class="fb-pdf-book-placeholder">
                    📖 PDF Book
                    <p>Seleziona un documento PDF</p>
                </div>
            `;
        }

        return `
            <div class="fb-pdf-book ${esc(p.customClass)}"
                 style="
                    padding:${Number(p.padding) || 0}px;
                    margin:${Number(p.margin) || 0}px 0;
                    ${esc(p.customCss)}
                 ">

                <div class="fb-pdf-book-viewer"
                     data-pdf="${esc(pdf)}"
                     data-theme="${esc(p.theme || "black")}"
                     style="height:${height}px;">
                </div>

            </div>
        `;
    }

};
//=================================
// Inizializzazione PDF Book
//=================================
editor.initAllPDFBooks = function () {

    const vendorUrl =
        window.FB_APP.appUrl +
        "/FB-EDITOR/widgets/pdf-book/vendor";

    document.querySelectorAll(
        "#canvas .fb-pdf-book-viewer"
    ).forEach(function (root) {

        if (root._fbPDFBook) return;

        root._fbPDFBook = FBPDFBook.init(root, {
            pdf: root.dataset.pdf,
            theme: root.dataset.theme || "black",
            vendorUrl: vendorUrl
        });

    });

};

//=================================
// Distruzione PDF Book
//=================================
editor.destroyAllPDFBooks = function () {

    document.querySelectorAll(
        "#canvas .fb-pdf-book-viewer"
    ).forEach(function (root) {

        if (root._fbPDFBook) {

            root._fbPDFBook.destroy();
            delete root._fbPDFBook;

        }

    });

};

//=================================
// Aggiornamento dimensioni PDF Book
// senza ricostruzione del Canvas
//=================================
editor.resizePDFBook = function (widget) {

    const root = document.querySelector(
        `#canvas .canvas-widget[data-id="${CSS.escape(String(widget.id))}"] .fb-pdf-book-viewer`
    );

    if (!root) return;

    const wrapper = root.closest(".fb-pdf-book");

    const p = widget.props || {};

    const height = Math.max(
        200, Number(p.height) || 600
    );

    // Altezza
    root.style.height = height + "px";

    // Padding e margin
    if (wrapper) {

        wrapper.style.padding =
            (Number(p.padding) || 0) + "px";

        wrapper.style.margin =
            (Number(p.margin) || 0) + "px 0";

    }

    // Ridimensionamento motore grafico
    root._fbPDFBook?.resize();

};
//=================================
// Cambio dinamico tema PDF Book
//=================================
editor.setPDFBookTheme = function (widget) {

    const root = document.querySelector(
        `#canvas .canvas-widget[data-id="${CSS.escape(String(widget.id))}"] .fb-pdf-book-viewer`
    );

    if (!root) return;

    const theme =
        widget.props.theme === "white"
            ? "white"
            : "black";

    root.dataset.theme = theme;

    root._fbPDFBook?.setTheme(theme);

};