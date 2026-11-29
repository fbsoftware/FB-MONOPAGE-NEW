//===============================================================
// Editor Widgets - proprietà + campi di modifica
//============================================================== 
var editor = editor || {};
editor.widgets = editor.widgets || {};

// ==================================================
// WIDGET NAVBAR
// ==================================================
editor.siteMenuForNavbar = null;

// ==================================================
// CONVERTI MENU SITO IN VOCI NAVBAR
// ==================================================
editor.convertSiteMenuToNavbarItems = function(menu){

    if(!Array.isArray(menu)){
        return [];
    }

    return menu.map(item => {

        return {
            label: item.title || "Voce",
            type: item.type || "anchor",
            target: item.target || "",
            level: Number(item.level ?? 0)
        };

    });

};
// ==================================================
// CARICA MENU SITO PER NAVBAR
// ==================================================
editor.loadSiteMenuForNavbar = async function(){

 //alert("ENTRATO loadSiteMenuForNavbar");

    try {

        const res = await fetch(
            window.APP_URL + "/data/site-menu.json"
        );

        if(!res.ok){
            throw new Error(
                "Errore HTTP " + res.status
            );
        }

        const data = await res.json();

        if(!Array.isArray(data)){
            throw new Error(
                "Formato site-menu.json non valido"
            );
        }

        editor.siteMenuForNavbar = data;

        if(editor.currentNavbarWidget){
            editor.currentNavbarWidget.props.items =
            editor.convertSiteMenuToNavbarItems(data);
            editor.state.isDirty = true;
        }

        const tree = editor.buildMenuTree(
            editor.siteMenuForNavbar
        );

        editor.render();

    }
    catch(err){

        console.error(
            "Errore caricamento menu sito Navbar:",
            err
        );

        editor.siteMenuForNavbar = [];

        editor.render();

    }

};

// ==================================================
// Costruisce la gerarchia del menu dai livelli
// ==================================================
editor.buildMenuTree = function(items)
{
    const root = [];
    const stack = [];

    items.forEach(item => {

        const level = Math.max(
            0,
            Number(item.level ?? 0)
        );

        const node = {
            ...item,
            children: []
        };

        if(level === 0){

            root.push(node);

            stack[0] = node;

            // elimina eventuali livelli superiori
            stack.length = 1;

            return;
        }

        // Trova il genitore al livello precedente
        const parent = stack[level - 1];

        if(parent){

            parent.children.push(node);

        } else {

            // Livello non valido:
            // lo riportiamo alla radice
            root.push(node);

        }

        stack[level] = node;

        // elimina eventuali livelli superiori
        stack.length = level + 1;

    });

    return root;

};

// ==================================================
// WIDGET NAVBAR
// ==================================================
editor.widgets.navbar = {

    label: "Navbar",
    icon: "📚",

    defaultProps: {
        source: "manual",
        orientation: "horizontal",
        align: "right",
        gap: 20,
        color: "#000000",
        fontSize: 16,
        padding: 10,
        customCss: "",
        customClass: "",

        items: [
            {
                label: "Home",
                type: "anchor",
                target: "home"
            },
            {
                label: "Promo",
                type: "anchor",
                target: "promo"
            },
            {
                label: "Portfolio",
                type: "anchor",
                target: "portfolio"
            },
            {
                label: "CTA",
                type: "anchor",
                target: "CTA"
            }
        ]
    },

    fields: {
        source: {

            type: "select",

            label: "Origine menu",

            options: {
                manual: "Manuale",
                site: "Menu sito"
            },

            group: "contenuto"
            },
        orientation: {
            type: "select",
            label: "Orientamento",
            options: {
                horizontal: "Orizzontale",
                vertical: "Verticale"
            },
            group: "stile"
        },
        align: {
            type: "select",
            label: "Allineamento",
            options: {
                left: "Sinistra",
                center: "Centro",
                right: "Destra"
            },
            group: "stile"
        },

        gap: {
            type: "number",
            label: "Spazio voci",
            group: "stile"
        },

        color: {
            type: "color",
            label: "Colore link",
            group: "stile"
        },

        fontSize: {
            type: "number",
            label: "Dimensione testo",
            group: "stile"
        },

        padding: {
            type: "number",
            label: "Padding",
            group: "stile"
        },

        customCss: {
            type: "textarea",
            label: "CSS personalizzato",
            group: "avanzate"
        },

        items: {
            type: "menuItems",
            label: "Voci menu",
            group: "contenuto"
        },
        customClass: {
            type: "text",
            label: "Classe CSS",
            group: "avanzate"
    }
    },

    render(widget) {
editor.currentNavbarWidget = widget;

        const p = widget.props || {};
        const align = p.align ?? "right";
        const orientation = p.orientation ?? "horizontal";
        const flexDirection = orientation === "vertical" ? "column" : "row";
        const gap = parseInt(p.gap ?? 20, 10);
        const color = p.color ?? "#000000";
        const fontSize = parseInt(p.fontSize ?? 16, 10);
        const padding = parseInt(p.padding ?? 10, 10);
        const orientationClass = orientation === "vertical" ? "vertical" : "horizontal";

        let justify = "flex-end";

        if (align === "left") {
            justify = "flex-start";
        }

        if (align === "center") {
            justify = "center";
        }

let items = [];

if (p.source === "site") {

    if (editor.siteMenuForNavbar === null) {

        editor.loadSiteMenuForNavbar();

    } else {

        items = editor.convertSiteMenuToNavbarItems(
            editor.siteMenuForNavbar
        );
    }

}

else {

    items = Array.isArray(p.items)
        ? p.items
        : [];

}

    const menuTree = editor.buildMenuTree(items);

 //           console.log("NAVBAR ITEMS:", items);
   //         console.log("NAVBAR MENU TREE:", menuTree);

    const renderMenuTree = function(nodes){

    return nodes.map(item => {

        const label = item.label || "Voce";
        const type = item.type || "anchor";
        const target = item.target || "";

        let href = "#";

        if(type === "anchor"){
            href = "#" + target.replace(/^#/, "");
        }

        if(type === "page"){
            href =
                "/FB-MONOPAGE-NEW/index.php?page=" +
                target.replace(/\.html$/, "");
        }

        if(type === "external" || type === "url"){
            href = target;
        }

        const children = Array.isArray(item.children)
            ? item.children
            : [];

        let html = `
            <li class="navbar-item">
                <a
                    href="${href}"
                    style="color:${color};"
                >
                    ${label}
                </a>
        `;

        if(children.length){

            html += `
                <ul class="navbar-submenu">
                    ${renderMenuTree(children)}
                </ul>
            `;

        }

        html += `
            </li>
        `;

        return html;

    }).join("");
};

const links = `
    <ul class="navbar-menu">
        ${renderMenuTree(menuTree)}
    </ul>
`;

        return `
            <nav class="widget-navbar ${orientationClass} ${p.customClass}" 
                style="
                display:flex;
                flex-direction:${flexDirection};
                justify-content:${justify};
                align-items:center;
                gap:${gap}px;
                padding:${padding}px;
                font-size:${fontSize}px;
                ${p.customCss ?? ""}
            ">
                ${links}
            </nav>
        `;
    }
    };


 // ==================================================
 // WIDGET TEST ENUMERATI
 // ==================================================

editor.widgets.testEnumerati = {

    label: "Test Enumerati",
    icon: "🧪",

    defaultProps: {
        text: "Prova enumerati",
        stato: ""
    },

    fields: {

        text: {
            type: "text",
            label: "Titolo",
            group: "contenuto"
        },

        stato: {
            type: "enumeratiSelect",
            label: "Stato",
            group: "contenuto",
            settore: "stato"
        }
    },

    render: function(widget) {

        const p = widget.props || {};

        const escapeHtml = str => String(str ?? "")
            .replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c]));

        return `
            <div class="widget-test-enumerati">
                <strong>${escapeHtml(p.text)}</strong>
                <div>
                    Stato: ${escapeHtml(p.stato || "Attivo")}
                </div>
            </div>
        `;
    }
};


// ==================================================
// WIDGET HEADER
// ==================================================
editor.widgets.header = {
 
        label: "Titolo",
        icon: "📌",

        
defaultProps: {
    text: "Titolo ---",
    level: "h2",
    align: "center",
    color: "#000000",

    // Tipografia
    fontFamily: "global-heading",
    fontWeight: "global",
    fontSize: "global",

    padding: 20,
    margin: 0,
    customCss: "",
    customClass: ""
},


fields:{
    text:{
        type:"text",
        label:"Titolo",
        group:"contenuto"
    },
    level:{
        type:"enumeratiSelect",
        label:"Tag",
        group:"contenuto",
        settore:"htag"
    },

fontFamily: {
    type: "select",
    label: "Font",
    group: "tipografia",
    options: {
        "global-heading": "Globale Heading",
        "global-body": "Globale Body",
        "Arial": "Arial",
        "Verdana": "Verdana",
        "Georgia": "Georgia",
        "Inter": "Inter",
        "Montserrat": "Montserrat"
    }
},

    fontWeight: {
        type: "select",
        label: "Peso font",
        group: "tipografia",
        options: {
            "global": "Globale",
            "400": "Regular",
            "600": "Semi-bold",
            "700": "Bold"
        }
    },

    fontSize: {
        type: "select",
        label: "Dimensione",
        group: "tipografia",
        options: {
            "global": "Globale (Tag)",
            "h1": "H1",
            "h2": "H2",
            "h3": "H3",
            "body": "Body",
            "small": "Small"
        }
    },

    align: {
        type: "enumeratiSelect",
        label: "Allineamento",
        group: "stile",
        settore: "allineamento"
    },

    color:{
        type:"color",
        label:"Colore",
        group:"stile",
    },
    padding:{
        type:"number",
        label:"Padding px",
        group:"stile"
    },

    margin:{
        type:"number",
        label:"Margin px",
        group:"stile"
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
} ,  


render: function(widget) {

    const p = widget.props || {};

    // TAG HTML
    const allowedTags = ["h1", "h2", "h3"];
    const tag = allowedTags.includes(p.level) ? p.level : "h2";

    // FONT
    let fontFamily = "var(--font-heading)";

    if (p.fontFamily === "global-body") {
        fontFamily = "var(--font-body)";
    } else if (
        p.fontFamily &&
        p.fontFamily !== "global-heading"
    ) {
        fontFamily = `'${p.fontFamily.replace(/'/g, "")}'`;
    }

    // PESO
    let fontWeight = p.fontFamily === "global-body"
        ? "var(--font-weight-body)"
        : "var(--font-weight-heading)";

    if (["400", "600", "700"].includes(String(p.fontWeight))) {
        fontWeight = String(p.fontWeight);
    }

    // DIMENSIONE
    const allowedSizes = ["h1", "h2", "h3", "body", "small"];

    const size = allowedSizes.includes(p.fontSize)
        ? p.fontSize
        : tag;

    const fontSize = `var(--font-size-${size})`;

    return `
        <div class="widget-header ${p.customClass || ''}">
            <${tag} style="
                font-family:${fontFamily};
                font-weight:${fontWeight};
                font-size:${fontSize};
                text-align:${p.align ?? "left"};
                color:${p.color ?? "#000"};
                padding:${p.padding ?? 0}px;
                margin:${p.margin ?? 0}px;
                ${p.customCss ?? ""}
            ">
                ${p.text ?? ""}
            </${tag}>
        </div>
    `;
}

};
// ==================================================
// WIDGET TEXT
// ==================================================
editor.widgets.text = {
        label:"Testo",
        icon:"📝",

  defaultProps:{
     text:"Lorem ipsum dolor sit amet. Sit minus quibusdam eum error blanditiis sed suscipit minus. Sed voluptatem eaque non quam quis quo asperiores quisquam qui harum sunt.",
     align:"left",
     color:"#000000",
     padding:20,
     margin:0,
     customCss:"",
     customClass:""
  },

fields:{
    text:{ type:"textarea", label:"Testo", group:"contenuto" },
    align:{ type:"select", label:"Allineamento", group:"stile", 
    options:{left:"Sinistra",
            center:"Centro",
            right:"Destra",
            justify:"Giustificato"} },
    color:{ type:"color", label:"Colore", group:"stile" },
    padding:{ type:"number", label:"Padding px", group:"stile" },
    margin:{ type:"number", label:"Margin px", group:"stile" },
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

render(widget){
    const p = widget.props || {};

    return `
        <div  class="widget-text ${p.customClass || ''}" 
                        style="text-align:${p.align ?? "left"};
                        color:${p.color ?? "#000"};
                        padding:${p.padding ?? 0}px;
                        margin:${p.margin ?? 0}px;
                        ${p.customCss ?? ""}">
            ${p.text ?? ""}
        </div>
    `;
}
};
// ==================================================
// WIDGET TEXTAREA
// ==================================================
editor.widgets.textarea = {
        label:"Textarea",
        icon:"📝",

defaultProps:{
    text:"Lorem ipsum dolor sit amet. Sit minus quibusdam eum error blanditiis sed",
    align:"left",
    padding:20,
    margin:0,
    color:"var(--color-text)",
    fontSize:"16px",
    fontWeight:"400",
    customCss:"",
    customClass:""
},

  fields:{
    text:{type:"textarea", label:"Testo", group:"contenuto"},
    align:{
        type:"select",
        label:"Allineamento",
        group:"stile",
        options:{
            left:"Sinistra",
            center:"Centro",
            right:"Destra",
            justify:"Giustificato"
        }
    },
    color:{
        type:"color",
        label:"Colore",
        group:"stile",
    },
    padding:{ type:"number", label:"Padding px", group:"stile" },
    margin:{ type:"number", label:"Margin px", group:"stile" },
    fontSize:{
        type:"select",
        label:"Dimensione font",
        group:"stile",
        options:{
            "16px":"Testo",
            "36px":"Titolo",
            "28px":"Sottotitolo",
            "22px":"Evidenza"
        }
    },

    fontWeight:{
        type:"select",
        label:"Peso font",
        group:"stile",
        options:{
            "400":"Normale",
            "500":"Medio",
            "600":"Semibold",
            "700":"Bold"
        }
    },
    link:{type:"text", label:"Link",group:"avanzate"},
    image:{type:"text", label:"Immagine URL",group:"avanzate"},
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

    render(widget){
        const p = widget.props;

        return `<div  class="widget-text" >
        <textarea style="text-align:${p.align || "left"};
            color:${p.color || "#000"};
            padding:${p.padding ?? 0}px;
            margin:${p.margin ?? 0}px;
            font-size:${p.fontSize || "16px"};
            font-weight:${p.fontWeight|| "400"};
            background:transparent;
            ${p.customCss ?? ""}
        ">
            ${p.text || ""}
        </textarea>
        </div>
        `;
    }
    };
// ==================================================
// WIDGET RICHTEXT
// ==================================================
editor.widgets.richtext = {

    label: "Editor",
            icon:"📝",

    defaultProps: {
        html: "<p>Scrivi qui il testo...</p>",
        color: "global-text",
        customColor: "#222222",
        padding: 0,
        margin: 0,
        fontFamily: "global-body",
        fontWeight: "global",
        fontSize: "global",
        customCss: "",
        customClass:""
    },

    fields: {
        html: {
            type: "richtext",
            label: "Testo",
            group: "contenuto"
        },

        fontFamily: {
            type: "select",
            label: "Font",
            group: "tipografia",
            options: {
                "global-body": "Globale Body",
                "global-heading": "Globale Heading",
                "Arial": "Arial",
                "Verdana": "Verdana",
                "Georgia": "Georgia",
                "Inter": "Inter",
                "Roboto": "Roboto",
                "Poppins": "Poppins",
                "Montserrat": "Montserrat"
            }
        },

        fontWeight: {
            type: "select",
            label: "Peso font",
            group: "tipografia",
            options: {
                "global": "Globale",
                "400": "Regular",
                "600": "Semi-bold",
                "700": "Bold"
            }
        },

        fontSize: {
            type: "select",
            label: "Dimensione",
            group: "tipografia",
            options: {
                "global": "Globale",
                "h1": "H1",
                "h2": "H2",
                "h3": "H3",
                "body": "Body",
                "small": "Small"
            }
        },

        color: {
            type: "select",
            label: "Colore testo",
            group: "tipografia",
            options: {
                "global-text": "Globale testo",
                "global-primary": "Globale primario",
                "global-secondary": "Globale secondario",
                "global-accent": "Globale accent",
                "global-bg": "Globale sfondo",
                "custom": "Personalizzato"
            }
        },

        customColor: {
            type: "colorPicker",
            label: "Colore personalizzato",
            group: "tipografia",
            showWhen: {
                field: "color",
                values: ["custom"]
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

    // FONT
    let fontFamily = "var(--font-body)";

    if (p.fontFamily === "global-heading") {
        fontFamily = "var(--font-heading)";
    }  else if (
    p.fontFamily &&
    p.fontFamily !== "global-body"
) {
    fontFamily = `'${p.fontFamily}'`;
}

    // PESO
    let fontWeight =
        p.fontFamily === "global-heading"
            ? "var(--font-weight-heading)"
            : "var(--font-weight-body)";

    if (p.fontWeight && p.fontWeight !== "global") {
        fontWeight = p.fontWeight;
    }

    // DIMENSIONE
    const allowedSizes = [
        "h1", "h2", "h3", "body", "small"
    ];

    const size = allowedSizes.includes(p.fontSize)
        ? p.fontSize
        : "body";

    const fontSize = `var(--font-size-${size})`;

    // COLORE TESTO
const colorMap = {
    "global-text": "var(--color-text)",
    "global-primary": "var(--color-primary)",
    "global-secondary": "var(--color-secondary)",
    "global-accent": "var(--color-accent)",
    "global-bg": "var(--color-bg)"
};

    const color = p.color === "custom"
        ? (p.customColor || "#222222")
        : (colorMap[p.color] || "var(--color-text)");

    return `
        <div class="widget-richtext ${p.customClass ?? ""}" style="
            font-family:${fontFamily};
            font-weight:${fontWeight};
            font-size:${fontSize};
            color:${color};
            padding:${p.padding ?? 0}px;
            margin:${p.margin ?? 0}px;
            ${p.customCss ?? ""}
        ">
            ${p.html ?? ""}
        </div>
    `;
}

};
// ==================================================
// WIDGET IMAGE
// ==================================================
editor.widgets.image = {
    label: "Immagine",
    icon: "🖼️",

    defaultProps: {
        src: "",
        alt: "",
        align: "left",
        height: 300,
        margin: 0,
        padding: 0,
        lightbox: false,
        customCss:"",
        imgCss:"",
        customClass:""
    },

    fields: {
        src: {
            type: "image_picker",
            label: "Immagine",
            group: "contenuto"
        },

        alt: {
            type: "text",
            label: "Alt",
            group: "contenuto"
        },

        align: {
            type: "select",
            label: "Allineamento",
            group: "stile",
            options: {
                left: "Sinistra",
                center: "Centro",
                right: "Destra"
            }
        },

        height: {
            type: "number",
            label: "Altezza px",  
            group: "stile"

        },
        margin: {
            type: "number",
            label: "Margin px",
            group: "stile"
        },
        padding: {
            type: "number",
            label: "Padding px",
            group: "stile"
        },
        lightbox: {
            type: "checkbox",
            label: "Lightbox",
            group: "stile"
        },
            
        customCss: {
            type: "textarea",
            label: "CSS div",
            group: "avanzate"
            },

        imgCss: {
            type: "textarea",
            label: "CSS image",
            group: "avanzate"
            },
        customClass: {
            type: "text",
            label: "Classe CSS",
            group: "avanzate"
        }
    },

    render(widget){
        const p = widget.props || {};
        const src = editor.resolveAssetUrl(p.src || "");

        if(!src){
            return `
                <div class="widget-image-empty}"
                     style="text-align:center; margin-top:10px;">
                    <img src="https://dummyimage.com/200x200/cacaca/fff.png&text=dummy-image"
                </div>
            `;
        }

        return `
            <div class="widget-image ${p.customClass || ''}" 
                style="text-align:${p.align ?? "left"};
                    margin:${p.margin ?? 0}px;
                    padding:${p.padding ?? 0}px;
                    ${p.customCss ?? ""}">
                    <img src="${src}" alt="${p.alt ?? ""}" 
                    style="height:${p.height ?? 300}px;
                    ${p.imgCss ?? ""}">
            </div>
        `;
    }
};
// ==================================================
// WIDGET GALLERY
// ==================================================
editor.widgets.gallery = {
        label: "Gallery",
    icon: "🖼️",
    defaultProps: {
        folder: "portfolio",
        columns: 3,
        gap: 16,
        radius: 8,
        height: 180
    },
    fields: {
        folder: { type: "galleryFolderSelect", label: "Cartella gallery", group: "contenuto" },
        columns: { type: "number", label: "Colonne", group: "stile" },
        gap: { type: "number", label: "Gap px", group: "stile" },
        radius: { type: "number", label: "Radius px", group: "stile" },
        height: { type: "number", label: "Altezza immagine px", group: "stile" }
    },
    render(widget) {
        const p = widget.props || {};
        const folder = p.folder || "portfolio";
        const columns = parseInt(p.columns ?? 3, 10);
        const gap = parseInt(p.gap ?? 16, 10);
        const radius = parseInt(p.radius ?? 8, 10);
        const height = parseInt(p.height ?? 180, 10);

        // Legge immagini dalla cache
        const images = editor.getGalleryImages(folder);

        if (!images.length) {
            // Carica immagini se cache vuota
            editor.loadGalleryImages(folder);
            return `<div class="widget-gallery-empty">Caricamento gallery: ${folder}...</div>`;
        }

        const items = images.map(src => `
            <div class="widget-gallery-item">
                <img src="${src}" data-src="${src}" class="gallery-lightbox-trigger" style="
                    width:100%;
                    display:block;
                    border-radius:${radius}px;
                    height:${height}px;
                    object-fit:cover;
                ">
            </div>
        `).join("");

        return `
            <div class="widget-gallery" style="
                display:grid;
                grid-template-columns:repeat(${columns}, 1fr);
                gap:${gap}px;
            ">
                ${items}
            </div>
        `;
    }
    }
// ==================================================
// WIDGET IMAGESLIDE
// ==================================================
editor.widgets.imageSlide = {

    label: "Slider",
    icon: "🎞️",

    defaultProps: {
        folder: "portfolio",
        height: 400,
        interval: 5000,
        showArrows: true,
        showDots: true,
        customCss: "",
        customClass: ""
    },

    fields: {

        folder: {
            type: "galleryFolderSelect",
            label: "Cartella immagini",
            group: "contenuto"
        },

        height: {
            type: "number",
            label: "Altezza slider px",
            group: "stile"
        },

        interval: {
            type: "number",
            label: "Intervallo autoplay ms",
            group: "stile"
        },

        showArrows: {
            type: "checkbox",
            label: "Mostra frecce",
            group: "stile"
        },

        showDots: {
            type: "checkbox",
            label: "Mostra indicatori",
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

        const folder = p.folder || "portfolio";
        const height = parseInt(p.height ?? 400, 10);
        const interval = parseInt(p.interval ?? 5000, 10);

        const showArrows = editor.toBoolean(
            p.showArrows,
            true
        );

        const showDots = editor.toBoolean(
            p.showDots,
            true
        );

        const images = editor.getGalleryImages(folder);

        if (!images.length) {

            /*
             * Usa la funzione già funzionante della Gallery.
             * Non creiamo una seconda cache.
             */
            editor.loadGalleryImages(folder);

            return `
                <div class="widget-slider-empty">
                    Caricamento slider: ${folder}...
                </div>
            `;
        }

        const slides = images.map((src, index) => `
            <div class="slide ${index === 0 ? "active" : ""}  style=">
                <img
                    src="${src}"
                    alt=""
                    style=" 
                        width:100%;
                        height:${height}px;
                        display:block;
                        object-fit:cover;
                                            "
                >
            </div>
        `).join("");

        const arrows = showArrows
            ? `
                <button type="button" class="prev">❮</button>
                <button type="button" class="next">❯</button>
            `
            : "";

        const dots = showDots
            ? `
                <div class="slider-dots">
                    ${images.map((src, index) => `
                        <button
                            type="button"
                            class="dot ${index === 0 ? "active" : ""}"
                            data-slide="${index}"
                            aria-label="Immagine ${index + 1}">
                        </button>
                    `).join("")}
                </div>
            `
            : "";

        return `
            <div
                class="widget-slider  ${p.customClass || ''}"
                data-widget-id="${widget.id}"
                data-interval="${interval}"
                style = "${p.customCss ?? ""}";
            >
                <div class="slider-slides">
                    ${slides}
                </div>

                ${arrows}
                ${dots}
            </div>
        `;
    }
    };

// ==================================================
// WIDGET VIDEO
// ==================================================
editor.widgets.video = {    
    label: "Video",
    icon: "🎥",

    defaultProps: {
        url: "",
        aspectRatio: "16:9",
        align: "center",
        padding: 20,
        margin: 20,
        customCss:"",
        videoCss:"",
        customClass:""

    },

    fields: {
        url: {
            type: "text",
            label: "URL YouTube",
            group: "contenuto"
        },

        aspectRatio: {
            type: "select",
            label: "Formato",
            group: "stile",
            options: {
                "16:9": "16:9",
                "4:3": "4:3",
                "1:1": "1:1"
            }
        },

        align: {
            type: "select",
            label: "Allineamento",
                group: "stile",
            options: {
                left: "Sinistra",
                center: "Centro",
                right: "Destra"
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
            label: "CSS div",
            group: "avanzate"
            },

            videoCss: {
            type: "textarea",
            label: "CSS video",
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
        const videoId = editor.getYoutubeVideoId(p.url || "");

        if (!videoId) {
            return `
                <div class="widget-video" 
                    style="text-align:${p.align ?? "center"};
                    padding:${p.padding ?? 0}px;
                    margin:${p.margin ?? 0}px;
                ">
                    <div style="
                        padding:20px;
                        border:1px dashed #ccc;
                        border-radius:8px;   ">
                        Inserisci un URL YouTube valido
                    </div>
                </div>
            `;
        }

        const ratio = editor.getAspectRatioPadding(p.aspectRatio || "16:9");

        return `
            <div class="widget-video ${p.customClass || ''} " style="
                text-align:${p.align ?? "center"};
                padding:${p.padding ?? 0}px;
                margin:${p.margin ?? 0}px;
                ${p.customCss ?? ""}
            ">
                <div style="
                    position:relative;
                    width:100%;
                    max-width:100%;
                    padding-top:${ratio};
                    overflow:hidden;
                    border-radius:8px;
                    ${p.videoCss ?? ""} 
                ">
                    <iframe
                        src="https://www.youtube.com/embed/${videoId}"
                        title="YouTube video player"
                        style="
                            position:absolute;
                            top:0;
                            left:0;
                            width:100%;
                            height:100%;
                            border:0;
                        "
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                </div>
            </div>
        `;
    }
    };  
// ==================================================
// WIDGET BUTTON
// ==================================================
editor.widgets.button = {    
        label: "Bottone",
        icon: "🔘",

        defaultProps: {
            text: "CERCA",
            url: "#",
            align: "center",
            color: "#000000",
            sfondo: "#ffa500",
            bordo: 25,
            padd: 20,
            padding: 20,
            fontSize: "22px",
            fontWeight: "600",
            customCss:"",
            buttonCss:"",
            customClass:""
        },

        fields: {
            text: {
                type: "text",
                label: "Titolo",
                group: "contenuto"

            },
            url: {
                type: "text",
                label: "Link",
                group: "contenuto"
            },
            align: {
                type: "select",
                label: "Allineamento",
                group: "stile",
                options: {
                    left: "Sinistra",
                    center: "Centro",
                    right: "Destra"
                }
            },
            color: {
                type: "color",
                label: "Colore",
                group: "stile",
            },
            sfondo: {
                type: "color",
                label: "Sfondo",
                group: "stile",
            },
            bordo: {
                type: "number",
                label: "Raggio bordo px",
                group: "avanzate"

            },
            padding: {
                type: "number",
                label: "Padding div px",
                group: "avanzate"
            },
           padd: {
                type: "number",
                label: "Padding button px",
                group: "avanzate"
            },
            fontSize: {
                type: "select",
                label: "Dimensione font",
                group: "avanzate",
                options: {
                    "16": "Testo",
                    "36": "Titolo",
                    "28": "Sottotitolo",
                    "22": "Evidenza"
                }
            },
            fontWeight: {
                type: "select",
                label: "Peso font",
                group: "avanzate",
                options: {
                    "400": "Normal",
                    "500": "Medium",
                    "600": "SemiBold",
                    "700": "Bold"
                }
            },

        customCss: {
        type: "textarea",
        label: "CSS div",
        group: "avanzate"
        },
        
        buttonCss: {
        type: "textarea",
        label: "CSS button",
        group: "avanzate"
        },
        customClass: {
            type: "text",
            label: "Classe CSS",
            group: "avanzate"
        }
        },

        render: function(widget){
            const p = widget.props || {};

            return `
                <div class="widget-button ${p.customClass || ''}" 
                    style="text-align:${p.align}; 
                    padding:${p.padding}px;
                    ${p.customCss ?? ""}">

                    <a href="${p.url}" style="
                        text-decoration:none;
                        font-size:${p.fontSize}px;
                        font-weight:${p.fontWeight};
                        color:${p.color};
                        display:inline-block; 
                        width:auto;
                        padding:${p.padd}px;
                        background-color:${p.sfondo};
                        border-radius:${p.bordo}px; 
                        ${p.buttonCss ?? ""}">
                        ${p.text}
                    </a>
                    
                </div>
            `;
        }
 };     
// ==================================================
// WIDGET SPACER
// ==================================================
editor.widgets.spacer = { 
        label: "Spaziatore",
        icon: "🔘",

        defaultProps: {
                text: "",
                height: "20",
                customCss:"",
                customClass:""
        },

        fields:{
            height:{
                type:"number",
                label:"Altezza px",
                group:"stile" },
            customCss: {
                type: "textarea",
                label: "CSS div",
                group: "avanzate"
                },
                customClass: {  
                    type: "text",
                    label: "Classe CSS",
                    group: "avanzate"
                }

       },  

        render: function(widget){
            const p = widget.props || {};
            return `
            <div class="widget-spacer ${p.customClass || ''}" 
            style="height:${p.height}px;
            ${p.customCss ?? ""}">
            </div>    
            `;
        }
 };


 // ==================================================
 // WIDGET SEPARATOR
 // ==================================================
 editor.widgets.separator = {

     label: "Separatore",
     icon: "➖",

     defaultProps: {
         width: 100,
         height: 2,
         padding: 0,
         margin: 10,
         color: "global-text",
         customColor: "#222222",
         customCss: "",
         customClass: ""
     },

     fields: {

         width: {
             type: "number",
             label: "Larghezza %",
             min: 1,
             max: 100,
             group: "contenuto"
         },

         height: {
             type: "number",
             label: "Spessore px",
             min: 1,
             group: "contenuto"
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

         color: {
             type: "select",
             label: "Colore linea",
             group: "stile",
             options: {
                "global-text": "Globale testo",
                "global-primary": "Globale primario",
                "global-secondary": "Globale secondario",
                "global-accent": "Globale accent",
                "global-bg": "Globale sfondo",
                "custom": "Personalizzato"
            }
         },

         customColor: {
            type: "colorPicker",
            label: "Colore personalizzato",
            group: "stile",
            showWhen: {
                field: "color",
                values: ["custom"]
            }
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

     render: function(widget) {

         const p = widget.props || {};

         // COLORE
const colorMap = {
    "global-text": "var(--color-text)",
    "global-primary": "var(--color-primary)",
    "global-secondary": "var(--color-secondary)",
    "global-accent": "var(--color-accent)",
    "global-bg": "var(--color-bg)"
};

         const color = p.color === "custom"
             ? (p.customColor || "#222222")
             : (colorMap[p.color] || "var(--color-text)");

         return `
             <div class="widget-separator ${p.customClass ?? ""}"
                  style="
                     width:100%;
                     box-sizing:border-box;
                     padding:${p.padding ?? 0}px;
                     margin:${p.margin ?? 10}px 0;
                     ${p.customCss ?? ""}
                  ">

                 <div style="
                     width:${p.width ?? 100}%;
                     height:${p.height ?? 2}px;
                     background-color:${color};
                     margin:0 auto;
                 "></div>

             </div>
         `;
     }
 };

// ==================================================
// WIDGET ICON
// ==================================================
editor.widgets.icon = { 
    label: "Icona",
    icon: "⭐",

    defaultProps: {
        name: "home",
        size: 48,
        color: "var(--color-primary)",
        icone: "https://fonts.google.com/icons?hl=it",
        align: "center",
        padding: 0,
        margin: 0,
        customCss:"",
        iconCss:"",
        customClass:""
    },

    fields: {
        name: {
            type: "iconPicker",
            label: "Nome icona",
            group: "contenuto"
        },

        size: {
            type: "number",
            label: "Dimensione px",
            group: "stile"  
        },
        icone: {
            type: "text",
            label: "Link icone",
            group: "contenuto"
        },
        color: {
            type: "color",
            label: "Colore",
            group: "stile"
        },

        align: {
            type: "select",
            label: "Allineamento",
            options: {
                left: "Sinistra",
                center: "Centro",
                right: "Destra"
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
            label: "CSS div",
            group: "avanzate"
            },
            
        iconCss: {
            type: "textarea",
            label: "CSS icona",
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

        return `
            <div class="widget-icon" style="
                text-align:${p.align ?? "center"};
                padding:${p.padding ?? 0}px;
                margin:${p.margin ?? 0}px;
                ${p.customCss ?? ""} ">

                <span class="material-symbols-outlined ${p.customClass || ''}" style="
                    font-size:${p.size ?? 48}px!important;
                    color:${p.color ?? "var(--color-primary)"};
                    ${p.iconCss ?? ""}">
                    ${p.name ?? "home"}
                </span>
            </div>
        `;
    }
};
// ==================================================
// WIDGET DIVIDER
// ==================================================
editor.widgets.divider = { 
        label: "Divisore",
        icon: "🧱",

        defaultProps: {
        name: "home",
        size: 48,
        color: "var(--color-primary)",
        padding: 0,
        margin: 0,
        height: 1,
        lineaCss:"",
        iconaCss:"",
        customClass:""
        },

        fields:{
            name: {
                type: "iconPicker",
                label: "Nome icona",
                group: "contenuto"
            },
            size:{
                type:"number",
                label:"Altezza px",
                group: "stile"
            },
            color: {
                type: "color",
                label: "Colore",
                group: "stile"
        },
            height: {
                type: "number",
                label: "Altezza riga px",
                group: "stile"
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
        lineaCss: {
            type: "textarea",
            label: "CSS linea",
            group: "avanzate"
            },

        iconaCss: {
            type: "textarea",
            label: "CSS icona",
            group: "avanzate"
            } ,
        customCss: {
            type: "textarea",
            label: "CSS div",
            group: "avanzate"      
 } 
     },
        render: function(widget){
            const p = widget.props || {};
            return `
            <div class="widget-divider ${p.customClass || ''}" 
                    style="display: flex; 
                    flex-direction: row;
                    align-items: center; 
                    gap: 15px; 
                    ${p.lineaCss ?? ""} ">
                <div style="flex: 1; height: ${p.height ?? 1}px; 
                    background: ${resolveColor(p.color)};
                    ${p.lineaCss ?? ""} ">
                </div>
                    <div><span class="material-symbols-outlined" style="
                    font-size:${p.size ?? 48}px!important;
                    color:${p.color ?? "var(--color-primary)"};
                    margin:${p.margin ?? 0}px;
                    padding:${p.padding ?? 0}px;
                    ${p.iconCssaCss ?? ""} ">
                    ${p.name ?? "home"}
                    </span></div>
                <div style="flex: 1; height: ${p.height ?? 1}px; 
                        background: ${resolveColor(p.color)};
                        ${p.lineaCss ?? ""} ">
                </div>
            </div>    
            `;
        }

    }; 

console.log(
    "WIDGET REGISTRATI:",
    Object.keys(editor.widgets)
);

// ==========================
// GALLERY ASSETS CACHE
// ==========================
editor.galleryAssets = editor.galleryAssets || {};

// ==========================
// Legge immagini già caricate
// ==========================
editor.getGalleryImages = function(folder) {
    return editor.galleryAssets[folder] || [];
};

// ==========================
// Carica immagini via PHP per il folder selezionato
// ==========================
editor.loadGalleryImages = function(folder, targetWidget = null) {

    if (!folder) return;

    const url =
        `${window.FB_APP.appUrl}/FB-EDITOR/api/list-gallery-images.php?folder=${folder}&t=${Date.now()}`;

    fetch(url)
        .then(r => r.json())
        .then(data => {

            if (!data.success) return;

            editor.galleryAssets[folder] = data.images;
            editor.renderInspector(
                widget,
                editor.widgets[widget.type]
            );
})

            editor.loadGalleryImages = function(folder, targetWidget = null) {

    if (!folder) return;

    const url =
        `${window.FB_APP.appUrl}/FB-EDITOR/api/list-gallery-images.php?folder=${folder}&t=${Date.now()}`;

    fetch(url)
        .then(r => r.json())
        .then(data => {

            if (!data.success) return;

            editor.galleryAssets[folder] = data.images;

            editor.render();

        })
        .catch(err =>
            console.error(
                "Errore caricamento immagini gallery:",
                err
            )
        );
};
        }

//=========================
// Inizializza immagini della gallery al caricamento del widget
//=========================
editor.initGalleryWidget = function(widget) {
    const folder = widget.props?.folder;
    if (folder && !editor.galleryAssets[folder]) {
        editor.loadGalleryImages(folder);
    }
};

//=========================
// Handler select folder nell’inspector
//=========================
$(document).on("change","#widget-inspector [data-field='folder']",
    function() {

    const folder = $(this).val();
    const widget = editor.findWidgetById(
        editor.state.selectedId
    );

    if (!widget) return;

    widget.props.folder = folder;

    editor.loadGalleryImages(folder, widget);
});

//=================================
// editor widget uid
//=================================
editor.uid = (function(){
    let counter = 0;
    return function(){
        counter++;
        return "w" + Date.now() + "_" + counter;
    };
})();

//=================================
// Render widget palette
//=================================
editor.renderWidgetPalette = function(){

            const $panel = $("#widgets-panel");
            $panel.empty();


    Object.keys(editor.widgets).forEach(function(type){

        const widget = editor.widgets[type];

        const $item = $("<div>")
            .addClass("palette-widget")
            .attr("draggable", true)
            .attr("data-widget", type)
            .text(widget.icon + " " + widget.label);

        $panel.append($item);

    });

};
 
//=================================
//  3️⃣ Trova il widget selezionato
//=================================
editor.getSelectedWidget = function(){

    const id = editor.state.selected.id;

    for(const section of editor.state.sections){
        for(const column of section.columns){
            for(const widget of column.widgets){
                if(widget.id === id) return widget;
            }
        }
    }
    return null;
};

//=================================
// Crea widget nel canvas
//=================================
editor.createWidget = function(type){

    const def = this.widgets[type];

    if(!def){
        console.error("Widget type not found:", type);
        return null;
    }

    const newId = this.uid();

    return {
        id: newId,
        type: type,
        props: structuredClone(def.defaultProps)
    };
};

//==================================================
// cerca colonna per dettagli
//==================================================
editor.findColumnById = function(id){
    for (const section of editor.state.sections){
        for (const col of section.columns){
            if (col.id == id) return col;
        }
    }
};

//==================================================
// converte formato per colori
//==================================================
function resolveColor(value) {
  if (!value) return "#000000";

  const match = value.match(/var\(--(.+?)\)/);
  if (match) {
    return getComputedStyle(document.documentElement)
      .getPropertyValue(`--${match[1]}`)
      .trim();
  }

  return value;
}

//==========================================
// render pannello dettagli widget
//==========================================
editor.renderInspector = function(widget, def){

$("#tabs > div").each(function(i){
});
    const $panel = $("#widget-inspector");
        // Rimuove eventuali istanze TinyMCE prima di ricostruire l'Inspector
        if (window.tinymce) {
            tinymce.get("fb-richtext-editor")?.remove();
        }

$panel.empty();

    if(!widget || !def){
        $panel.html("<p>Widget non trovato.</p>");
        return;
    }

$panel.append(`
    <div class="inspector-header">
       <h3 style="text-align:center; margin:10px; background: #222222; padding: 10px; margin: 0;">         
       ${def.label || "Widget"}
       </h3>
    </div>
`);

    widget.props = widget.props || {};

    Object.keys(def.defaultProps || {}).forEach(key => {
        if(widget.props[key] === undefined){
            widget.props[key] = def.defaultProps[key];
        }
    });

    if(!def.fields) return;

const groupOrder = editor.inspectorGroupOrder || [
    "contenuto",
    "tipografia",
    "stile",
    "immagini",
    "overlay",
    "avanzate"
];

    const groups = {};

    groupOrder.forEach(groupName => {
        groups[groupName] = [];
    });

    Object.keys(def.fields).forEach(fieldName => {
        const field = def.fields[fieldName];
        const group = field.group || "contenuto";

        if(!groups[group]){
            groups[group] = [];
        }

        groups[group].push(fieldName);
    });

    groupOrder.forEach(groupName => {

        if(!groups[groupName] || !groups[groupName].length) return;

        const isOpen =
            groupName === "contenuto" &&
            widget.type === "richtext"
                ? true
                : editor.state.openInspectorGroup === groupName;
        const openClass = isOpen ? "open" : "";
        const openStyle = isOpen ? "" : 'style="display:none;"';

 let       html = `
            <div class="inspector-accordion ${openClass}">
                <div class="accordion-title" data-group="${groupName}">
                    ${editor.inspectorGroups?.[groupName] || groupName}
                </div>
                <div class="accordion-content" ${openStyle}>
        `;
groups[groupName].forEach(fieldName => {

    const field = def.fields[fieldName];

    // Visibilità condizionata del campo
    const visible = !field.showWhen ||
        field.showWhen.values.includes(
            widget.props[field.showWhen.field]
        );

        // Nasconde le voci menu quando la sorgente è Menu sito
        if(
            widget.type === "navbar" &&
            fieldName === "items" &&
            widget.props?.source === "site"
        ){
            return;
        }

    let value =
        widget.props && widget.props[fieldName] !== undefined
            ? widget.props[fieldName]
            : (def.defaultProps?.[fieldName] ?? "");

        if (field.type === "textarea" && Array.isArray(value)) {
            value = JSON.stringify(value, null, 2);
        }

        if (field.type === "menuItems" && !Array.isArray(value)) {
            value = def.defaultProps?.[fieldName] ?? [];
        }
    const input = editor.renderInspectorInput(fieldName, field, value);

    html += `
        <div class="inspector-row"
            data-inspector-field="${fieldName}"
            ${visible ? "" : 'style="display:none;"'}>
            <label>${field.label}</label>
            ${input}
        </div>
    `;
});
        html += `
                </div>
            </div>
        `;

        $panel.append(html);
    }); // Fine groupOrder.forEach

    // DEBUG TinyMCE
    const richTextElement = document.getElementById("fb-richtext-editor");

    console.log("DEBUG TinyMCE:", {
        elemento: richTextElement,
        libreria: typeof window.tinymce,
        visibile: richTextElement
            ? $(richTextElement).is(":visible")
            : false
    });

    if (richTextElement && window.tinymce) {

        tinymce.init({
            target: richTextElement,
            license_key: "gpl",

            menubar: false,
            plugins: "lists link code",

            toolbar:
                "undo redo | blocks | bold italic underline | " +
                "bullist numlist | alignleft aligncenter alignright | " +
                "link | code",

            toolbar_mode: "sliding",
            height: 350,
            branding: false,
            promotion: false,

            setup: function(tinyEditor) {

tinyEditor.on("input change undo redo", function(e) {

    const field = richTextElement.dataset.field;

    if (!widget || !field) return;

    widget.props[field] = tinyEditor.getContent();
    editor.state.isDirty = true;

    if (["change", "undo", "redo"].includes(e.type)) {
        editor.render();
    }
});
            }

    }).catch(function(error) {
        console.error("Errore TinyMCE:", error);
    });
}

}; // Fine editor.renderInspector

//==================================
// inspector generico per elementi
//==================================
editor.renderElementInspector = function(title, target, fields, dataAttr){

    const $panel = $("#widget-inspector");
    $panel.empty();

    if(!target){
        $panel.html("<p>Elemento non trovato.</p>");
        return;
    }

    if(!fields){
        console.error("Fields mancanti per inspector:", title, target);
        $panel.html("<p>Campi inspector mancanti.</p>");
        return;
    }

    $panel.append(`
    <div class="inspector-header">
        ${title}
    </div>
`);

const groupOrder = editor.inspectorGroupOrder || [
    "contenuto",
    "tipografia",
    "stile",
    "immagini",
    "overlay",
    "avanzate"
];

    const groups = {};

    groupOrder.forEach(groupName => {
        groups[groupName] = [];
    });

    Object.keys(fields).forEach(fieldName => {
        const field = fields[fieldName];
        const group = field.group || "contenuto";

        if(!groups[group]){
            groups[group] = [];
        }

        groups[group].push(fieldName);
    });

    groupOrder.forEach(groupName => {

        if(!groups[groupName] || !groups[groupName].length) return;

        const isOpen = editor.state.openInspectorGroup === groupName;
        const openClass = isOpen ? "open" : "";
        const openStyle = isOpen ? "" : 'style="display:none;"';

        let html = `
            <div class="inspector-accordion ${openClass}">
                <div class="accordion-title" data-group="${groupName}">
                    ${editor.inspectorGroups?.[groupName] || groupName}
                </div>
                <div class="accordion-content" ${openStyle}>
        `;

        groups[groupName].forEach(fieldName => {

            const field = fields[fieldName];
            const value = target[fieldName] ?? "";
            if(field.showWhen)
            {
            const currentValue = target[field.showWhen.field];

                if(!field.showWhen.values.includes(currentValue)){
                    return;
                }
            }
            let input = editor.renderInspectorInput(fieldName, field, value, dataAttr);


            html += `
                <div class="inspector-row">
                    <label>${field.label}</label>
                    ${input}
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;

        $panel.append(html);
    });
};

//================================= 
// render input campo dettagli
//=================================
editor.renderInspectorInput = function(fieldName, field, value, dataAttr){

    let input = "";

    const attr = dataAttr
        ? `data-${dataAttr}-field="${fieldName}"`
        : `data-field="${fieldName}"`;

    if(field.type === "text"){
        input = `
            <input type="text"
                   ${attr}
                   value="${value}">
        `;
    }

if(field.type === "textarea"){
    input = `<textarea ${attr} rows="8">${value}</textarea>`;
}
if(field.type === "number"){
    input = `
        <input type="number"
               ${attr}
               value="${value}"
               ${field.min !== undefined ? `min="${field.min}"` : ""}
               ${field.max !== undefined ? `max="${field.max}"` : ""}
               ${field.step !== undefined ? `step="${field.step}"` : ""}>
    `;
}

    if(field.type === "range"){
        input = `
            <input type="range"
                   min="${field.min ?? 0}"
                   max="${field.max ?? 100}"
                   step="${field.step ?? 1}"
                   ${attr}
                   value="${value}">
        `;
    }

// Selettore cromatico senza colori globali
if (field.type === "colorPicker") {

    const pickerValue =
        /^#[0-9a-fA-F]{6}$/.test(value)
            ? value
            : "#222222";

    return `
        <input type="color"
               ${attr}
               class="color-picker"
               value="${pickerValue}">
    `;
}

    if(field.type === "color"){
        input = `
            <select ${attr} class="color-select">
                <option value="">Custom / nessuno</option>
                <option value="var(--color-primary)" ${value === "var(--color-primary)" ? "selected" : ""}>Primario</option>
                <option value="var(--color-secondary)" ${value === "var(--color-secondary)" ? "selected" : ""}>Secondario</option>
                <option value="var(--color-accent)" ${value === "var(--color-accent)" ? "selected" : ""}>Accent</option>
                <option value="var(--color-text)" ${value === "var(--color-text)" ? "selected" : ""}>Testo</option>
                <option value="var(--color-bg)" ${value === "var(--color-bg)" ? "selected" : ""}>Sfondo</option>
            </select>

            <input type="color"
                ${attr}
                class="color-picker"
                value="${value && value.startsWith("#") ? value : "#000000"}">
        `;
    }

    if(field.type === "select"){
        let options = "";

        Object.keys(field.options || {}).forEach(k => {
            const selected = k === value ? "selected" : "";

            options += `
                <option value="${k}" ${selected}>
                    ${field.options[k]}
                </option>
            `;
        });

        input = `
            <select ${attr}>
                ${options}
            </select>
        `;
    }
 
    
    if (field.type === "enumeratiSelect") {

        const settore = field.settore || "";

        const records = (editor.enumerati || [])
            .filter(record =>
                record.xtipo === settore &&
                record.xcod !== "*" &&
                String(record.xstat ?? "").trim() === ""
            )
            .sort((a, b) => a.xprog - b.xprog);

        const escapeHtml = str => String(str ?? "")
            .replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c]));

        let options = "";

        records.forEach(record => {

            const selected =
                String(record.xcod) === String(value ?? "")
                    ? "selected"
                    : "";

            options += `
                <option value="${escapeHtml(record.xcod)}" ${selected}>
                    ${escapeHtml(record.xdes)}
                </option>
            `;
        });

        input = `
            <select ${attr}>
                ${options}
            </select>
        `;
    }


    if (field.type === "iconPicker") {

        const iconName = String(value ?? "home");

        const escapeHtml = str => String(str).replace(
            /[&<>"']/g,
            c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c])
        );

        input = `
            <div class="icon-picker-slot">

                <div style="
                    display:flex;
                    align-items:center;
                    gap:10px;
                    margin-bottom:8px;
                ">
                    <span class="material-symbols-outlined"
                        style="font-size:32px;">
                        ${escapeHtml(iconName)}
                    </span>

                    <input type="text"
                        ${attr}
                        value="${escapeHtml(iconName)}"
                        placeholder="Nome icona">
                </div>

                <button type="button"
                        class="open-icon-picker"
                        data-icon-field="${escapeHtml(fieldName)}">
                    Scegli icona
                </button>

            </div>
        `;
    }

    if (field.type === "image_picker") {

        const imagePath = String(value || "");

        // Evita di inserire direttamente valori non sicuri nell'HTML.
        const escapeHtml = str => String(str).replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c]));

        const imageUrl = imagePath
            ? editor.resolveAssetUrl(imagePath)
            : "";

        const fileName = imagePath
            ? imagePath.split("/").pop()
            : "";

        input = `
            <div class="image-picker-slot">

                <button type="button"
                        class="open-inspector-media"
                        data-media-field="${fieldName}">
                    🖼️ Scegli immagine
                </button>

                ${imageUrl ? `
                    <div class="image-picker-current"
                        style="margin-top:12px;">

                        <img src="${escapeHtml(imageUrl)}"
                            alt="${escapeHtml(fileName)}"
                            style="
                                width:100%;
                                max-height:160px;
                                object-fit:contain;
                                border:1px solid #ddd;
                                border-radius:5px;
                            ">

                        <div style="
                            font-size:12px;
                            margin-top:6px;
                            overflow-wrap:anywhere;
                        ">
                            ${escapeHtml(fileName)}
                        </div>

                        <button type="button"
                                class="remove-inspector-image"
                                data-media-field="${fieldName}"
                                style="margin-top:8px;">
                            Rimuovi immagine
                        </button>

                    </div>
                ` : ""}

            </div>
        `;
    }

    if(field.type === "menuItems")    {
    let items = value;

    if (!Array.isArray(items)) {
        items = [];
    }

    let html = `
        <div class="menu-items-editor">
    `;

    items.forEach((item, index) => {
        html += `
            <div class="menu-item-row" data-index="${index}" style="border:1px solid #ddd; padding:8px; margin-bottom:8px;">
                
                <input type="text"
                    data-menu-item-field="label"
                    value="${item.label ?? ""}"
                    placeholder="Label">

                <select data-menu-item-field="type">
                    <option value="anchor" ${item.type === "anchor" ? "selected" : ""}>Anchor</option>
                    <option value="page" ${item.type === "page" ? "selected" : ""}>Pagina</option>
                    <option value="url" ${item.type === "url" ? "selected" : ""}>URL</option>
                </select>

                <input type="text"
                    data-menu-item-field="target"
                    value="${item.target ?? ""}"
                    placeholder="Target">

                <button type="button" data-menu-item-up>↑</button>
                <button type="button" data-menu-item-down>↓</button>
                <button type="button" data-menu-item-delete>Elimina</button>
            </div>
        `;
    });

html += `
    <div class="menu-item-new" style="border:1px dashed #aaa; padding:8px; margin-top:10px;">
        <input type="text" data-menu-new-field="label" placeholder="Label">

        <select data-menu-new-field="type">
            <option value="anchor">Anchor</option>
            <option value="page">Pagina</option>
            <option value="external">Link esterno</option>        </select>

        <input type="text" data-menu-new-field="target" placeholder="Target">

        <button type="button" data-menu-item-add>Aggiungi</button>

    </div>
`;

    return html;
    }
     if (field.type === "richtext") {
        input = `
            <textarea
                id="fb-richtext-editor"
                class="richtext-tinymce"
                data-field="${fieldName}"
            >${String(value ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")}</textarea>
        `;
    }
    if (field.type === "galleryFolderSelect") {
    const folders = editor.galleryFolders || [];

    let html = `
        <select ${attr}>
            <option value="">-- Seleziona cartella --</option>
    `;

    folders.forEach(folder => {
        html += `
            <option value="${folder}" ${value === folder ? "selected" : ""}>
                ${folder}
            </option>
        `;
    });

    html += `</select>`;

    return html;
    }
    if (field.type === "sectionFolderSelect") {
    const folders = editor.sectionFolders || [];

    let html = `
        <select data-section-field="${fieldName}">
            <option value="">-- Seleziona cartella --</option>
    `;

    folders.forEach(folder => {
        html += `
            <option value="${folder}" ${value === folder ? "selected" : ""}>
                ${folder}
            </option>
        `;
    });

    html += `</select>`;

    return html;
    }
    if (field.type === "checkbox") {

    const checked = editor.toBoolean(value, false)
        ? "checked"
        : "";

    return `
        <input
            type="checkbox"
            data-field="${fieldName}"
            ${checked}
        >
    `;
    }

    if(!input){
        input = `
            <div class="inspector-error">
                Tipo campo non supportato: ${field.type}
            </div>
        `;
    }

    return input;
};
// //=================================
// Render widget
//================================= 
editor.renderWidget = function(widget){
    const def = editor.widgets[widget.type];

    if (!def || typeof def.render !== "function") {

        console.error(
            "WIDGET NON RICONOSCIUTO:",
            widget.type,
            widget
        );

        return `
            <div class="canvas-widget">
                Widget non riconosciuto: ${widget.type}
            </div>
        `;
    }

     const selected =
        editor.state.selectedType === "widget" &&
        widget.id === editor.state.selectedId
        ? "selected"
        : ""; 

    const content = def.render(widget);

    return `
        <div class="canvas-widget ${selected}" data-id="${widget.id}">
            <div class="widget-toolbar">
              <span
                class="widget-drag-handle material-symbols-outlined"
                title="Sposta widget"
            >
                drag_indicator
            </span>
                <button class="duplicate-widget button" title="Duplica widget">
                    <span class="material-symbols-outlined">content_copy</span>
                </button>
                <button class="widget-delete button">
                    <span class="material-symbols-outlined">delete</span>
                </button>

            </div>

            ${content}
        </div>
    `;
};

//=================================
//  URL YouTube -> video ID
//=================================
editor.getYoutubeVideoId = function(url) {

    if (!url) return "";

    url = String(url).trim();

    // Accetta direttamente il solo ID YouTube
    if (/^[A-Za-z0-9_-]{11}$/.test(url)) {
        return url;
    }

    const patterns = [

        /youtube\.com\/watch\?v=([^&]+)/,

        /youtu\.be\/([^?&]+)/,

        /youtube\.com\/embed\/([^?&]+)/,

        /youtube\.com\/shorts\/([^?&]+)/

    ];

    for (const pattern of patterns) {

        const match = url.match(pattern);

        if (match && match[1]) {

            return match[1];

        }

    }

    return "";

};
//=================================
//  aspett ratio -> padding
//=================================
editor.getAspectRatioPadding = function(ratio) {
    switch (ratio) {
        case "4:3":
            return "75%";
        case "1:1":
            return "100%";
        case "16:9":
        default:
            return "56.25%";
    }
};

//=================================
//  render campo colore
//=================================
editor.renderInspectorColorField = function(fieldName, value){
    const pickerValue =
        typeof value === "string" && value.startsWith("#")
            ? value
            : "#000000";

    return `
        <select data-field="${fieldName}">
            <option value="var(--color-primary)" ${value === "var(--color-primary)" ? "selected" : ""}>Primario</option>
            <option value="var(--color-secondary)" ${value === "var(--color-secondary)" ? "selected" : ""}>Secondario</option>
            <option value="var(--color-accent)" ${value === "var(--color-accent)" ? "selected" : ""}>Accent</option>
            <option value="var(--color-text)" ${value === "var(--color-text)" ? "selected" : ""}>Testo</option>
            <option value="var(--color-bg)" ${value === "var(--color-bg)" ? "selected" : ""}>Sfondo</option>
            <option value="transparent" ${value === "transparent" ? "selected" : ""}>Trasparente</option>
        </select>

        <input
            type="color"
            data-field="${fieldName}"
            value="${pickerValue}">
    `;
};

//=================================
//  clona widget
//=================================
editor.cloneWidget = function(widget){

    const clone = JSON.parse(JSON.stringify(widget));

    clone.id = editor.uid();

    return clone;
};

//=================================
//  comandi testo avanzato
//=================================
$(document).on("click", "[data-rich-cmd]", function(e){
    e.preventDefault();

    const cmd = $(this).data("rich-cmd");
    document.execCommand(cmd, false, null);
});
// formati testo avanzato
$(document).on("click", "[data-rich-format]", function(e){
    e.preventDefault();

    const tag = $(this).data("rich-format");
    document.execCommand("formatBlock", false, tag);
});
// link
$(document).on("click", "[data-rich-link]", function(e){
    e.preventDefault();

    const url = prompt("URL link:");
    if(!url) return;

    document.execCommand("createLink", false, url);
});
$(document).on("click", "[data-rich-image]", function(e){
    e.preventDefault();

    let url = prompt("URL o nome file immagine:");
    if(!url) return;

    url = url.trim();

    if(
        !url.startsWith("http://") &&
        !url.startsWith("https://") &&
        !url.startsWith("/")
    ){
        url = window.APP_URL + "/assets/images/" + url;    }

    const width = prompt("Larghezza immagine, es. 300px o 50%:", "300px");
    const align = prompt("Allineamento: left, center, right", "center");

    let style = `
        width:${width};
        max-width:100%;
        height:auto;
    `;

    if(align === "center"){
        style += `
            display:block;
            margin:10px auto;
        `;
    }

    if(align === "left"){
        style += `
            display:block;
            margin:10px 20px 10px 0;
            float:left;
        `;
    }

    if(align === "right"){
        style += `
            display:block;
            margin:10px 0 10px 20px;
            float:right;
        `;
    }

    const html = `
        <img src="${url}" style="${style}">
    `;

    document.execCommand("insertHTML", false, html);
});
//=================================
//  aggiorna props testo avanzato
//=================================
$(document).on("input blur", ".richtext-editor", function(e){

    const field = $(this).data("field");
    const widget = editor.findWidgetById(editor.state.selectedId);

    if(!widget) return;

    widget.props[field] = $(this).html();
    editor.state.isDirty = true;
});
//=================================
//  carica cartelle per gallery
//================================= 
editor.galleryFolders = []; 
editor.getAssetsByFolder = async function(folder) {
    if (!folder) return [];
    try {
        const res = await fetch(`${window.FB_APP.appUrl}/FB-EDITOR/api/list-gallery-images.php?folder=${folder}`);
        const data = await res.json();
        if (!data.success) return [];
        return data.images;  // Assumiamo che list-gallery-images.php restituisca { success: true, images: [...] }
    } catch(e) {
        console.error("Errore getAssetsByFolder:", e);
        return [];
    }
};

//========================================
// open widget inspetor
//========================================
editor.openWidgetInspector = function(id) {
    const widget = editor.findWidgetById(id);
    if (!widget) return;

    editor.renderInspector(widget, editor.widgets[widget.type]);

};

//========================================
// Material Icons List
//========================================
editor.materialIcons = [
    "home", "search", "settings", "menu",
    "close", "check", "add", "remove",
    "edit", "delete", "save", "download",
    "upload", "refresh", "arrow_back", "arrow_forward",
    "arrow_upward", "arrow_downward",
    "chevron_left", "chevron_right",
    "expand_more", "expand_less",
    "favorite", "star", "person", "group",
    "account_circle", "mail", "call", "chat",
    "notifications", "info", "help", "warning",
    "error", "check_circle", "cancel", "visibility",
    "visibility_off", "lock", "lock_open",
    "image", "photo_library", "perm_media",
    "folder", "folder_open", "description",
    "link", "language", "public", "share",
    "shopping_cart", "shopping_bag", "store",
    "calendar_month", "schedule", "event",
    "location_on", "map", "directions",
    "computer", "smartphone", "tablet",
    "print", "content_copy", "content_paste",
    "format_bold", "format_italic", "format_align_center",
    "format_align_left", "format_align_right",
    "dashboard", "widgets", "view_column",
    "view_agenda", "layers", "palette",
    "code", "build", "tune", "filter_list"
];
//========================================
// Open Icon Picker Modal
//========================================
$(document).on("click", ".open-icon-picker", function(e) {

    e.preventDefault();
    e.stopPropagation();

    const fieldName = $(this).attr("data-icon-field");

    editor.openIconPicker(fieldName);
});
editor.openIconPicker = function(fieldName) {

    $(".fb-icon-picker-modal").remove();

    const escapeHtml = str => String(str).replace(
        /[&<>"']/g,
        c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c])
    );

    const modal = $(`
        <div class="fb-icon-picker-modal" style="
            position:fixed;
            inset:0;
            background:rgba(0,0,0,.55);
            z-index:99999;
            display:flex;
            align-items:center;
            justify-content:center;
        ">
            <div style="
                width:650px;
                max-width:95vw;
                max-height:85vh;
                background:white;
                padding:20px;
                border-radius:8px;
                display:flex;
                flex-direction:column;
                gap:12px;
            ">
                <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                ">
                    <strong>Scegli icona</strong>
                    <button type="button" class="fb-icon-close">✕</button>
                </div>

                <input type="search"
                       class="fb-icon-search"
                       placeholder="Cerca icona...">

                <div class="fb-icon-grid" style="
                    display:grid;
                    grid-template-columns:repeat(auto-fill,minmax(95px,1fr));
                    gap:8px;
                    overflow-y:auto;
                    padding:5px;
                "></div>
            </div>
        </div>
    `);

    $("body").append(modal);

    function renderIcons(filter = "") {

        const grid = modal.find(".fb-icon-grid");
        grid.empty();

        editor.materialIcons
            .filter(name => name.includes(filter.toLowerCase()))
            .forEach(name => {

                const button = $(`
                    <button type="button" style="
                        display:flex;
                        flex-direction:column;
                        align-items:center;
                        gap:5px;
                        padding:10px 4px;
                        border:1px solid #ddd;
                        background:#fff;
                        border-radius:5px;
                        cursor:pointer;
                    ">
                        <span class="material-symbols-outlined"
                              style="font-size:30px;"></span>
                        <small style="font-size:10px;overflow-wrap:anywhere;"></small>
                    </button>
                `);

                button.find("span").text(name);
                button.find("small").text(name);

                button.on("click", function() {

                    const input = $(
                        `[data-field="${fieldName}"]`
                    );

                    input.val(name).trigger("input").trigger("change");

                    modal.remove();
                });

                grid.append(button);
            });
    }

    renderIcons();

    modal.find(".fb-icon-search").on("input", function() {
        renderIcons($(this).val().trim());
    });

    modal.find(".fb-icon-close").on("click", function() {
        modal.remove();
    });

    modal.on("click", function(e) {
        if (e.target === this) modal.remove();
    });
};
