//=================================
// Inizializzazione widget Img Zoom
//=================================
editor.initAllImageZooms = function () {

    document
        .querySelectorAll("#canvas .widget-img-zoom")
        .forEach(function (root) {

            if (root._fbZoom) return;

            root._fbZoom = FBImageZoom.init(root, {
                mode: root.dataset.mode || "side",
                zoom: Number(root.dataset.zoom) || 2.5,
                lens: Number(root.dataset.lens) || 150
            });

        });
};
//=================================
// WIDGET IMG ZOOM
//=================================
editor.widgets["img-zoom"] = {

    label: "Img Zoom",
    icon: "🔍",

    defaultProps: {
        src: "",
        alt: "",
        mode: "side",
        zoom: 2.5,
        lens: 150,
        width: 100,
        padding: 0,
        margin: 0,
        customCss: "",
        customClass: ""
    },

    fields: {

        src: {
            type: "image_picker",
            label: "Immagine",
            group: "contenuto"
        },

        alt: {
            type: "text",
            label: "Testo alternativo",
            group: "contenuto"
        },

        mode: {
            type: "select",
            label: "Modalità zoom",
            group: "contenuto",
            options: {
                side: "Pannello laterale",
                lens: "Lente circolare",
                inner: "Zoom interno"
            }
        },

        zoom: {
            type: "select",
            label: "Fattore zoom",
            group: "contenuto",
            options: {
                "1.5": "1.5x",
                "2": "2x",
                "2.5": "2.5x",
                "3": "3x",
                "4": "4x",
                "5": "5x"
            }
        },

        lens: {
            type: "number",
            label: "Diametro lente px",
            group: "stile",
            min: 60,
            max: 300,
            showWhen: {
                field: "mode",
                values: ["lens"]
            }
        },

        width: {
            type: "number",
            label: "Larghezza %",
            group: "stile",
            min: 10,
            max: 100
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

    //=================================
    // Rendering nel Canvas
    //=================================
    render(widget) {

        const p = widget.props || {};
        const src = editor.resolveAssetUrl(p.src || "");

        const esc = value =>
            String(value ?? "").replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c]));

        if (!src) {
            return `
                <div style="
                    padding:30px;
                    text-align:center;
                    background:#eeeeee;
                    color:#666666;
                    border:1px dashed #aaaaaa;">
                    🔍 Img Zoom
                    <p>Seleziona un'immagine</p>
                </div>
            `;
        }

        return `
            <div class="${esc(p.customClass)}"
                 style="
                    width:100%;
                    box-sizing:border-box;
                    padding:${Number(p.padding) || 0}px;
                    margin:${Number(p.margin) || 0}px 0;
                    ${esc(p.customCss)}">

                <div class="fb-zoom widget-img-zoom"
                     data-mode="${esc(p.mode || "side")}"
                     data-zoom="${Number(p.zoom) || 2.5}"
                     data-lens="${Number(p.lens) || 150}"
                     style="width:${Number(p.width) || 100}%">

                    <div class="fb-zoom-stage">
                        <img src="${esc(src)}"
                             alt="${esc(p.alt)}">
                    </div>

                </div>
            </div>
        `;
    }
};