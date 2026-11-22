var editor = editor || {};

editor.loadEnumerati = async function () {
    try {
        const response = await fetch(
            `${window.FB_APP.appUrl}/FB-EDITOR/api/enumerati-list.php`
        );

        if (!response.ok) {
            throw new Error("Errore HTTP " + response.status);
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.records)) {
            throw new Error("Risposta enumerati non valida");
        }

        editor.enumerati = data.records;

        console.log(
            "Enumerati caricati:",
            editor.enumerati.length
        );

    } catch (error) {
        editor.enumerati = [];
        console.error("Errore caricamento enumerati:", error);
    }
};

editor.init = async function () {

    try {
        editor.renderWidgetPalette();
    } catch (err) {
        console.error("ERRORE renderWidgetPalette:", err);
        return;
    }

    // Carica layout iniziale
    if (window.INITIAL_LAYOUT && window.INITIAL_LAYOUT.sections) {
        editor.state = window.INITIAL_LAYOUT;
    } else {
        editor.createSection();
    }

    // Carica config globale
    if(window.SITE_CONFIG){
        editor.applyGlobalCssVariables(window.SITE_CONFIG);

        editor.state.global.colors = window.SITE_CONFIG.colors || {};
        editor.state.global.typography = window.SITE_CONFIG.typography || {};
    }
    // Carica cartelle gallery
    if (typeof editor.loadGalleryFolders === "function") {
        editor.loadGalleryFolders();
    } else {
        console.warn("loadGalleryFolders non disponibile");
    }

    // Carica cartelle sezioni
    if (typeof editor.loadSectionFolders === "function") {
        editor.loadSectionFolders();
    } else {
        console.warn("loadSectionFolders non disponibile");
    }

    editor.state.meta.updated_at = new Date().toISOString();

    // Caricamento enumerati prima del rendering
    if (typeof editor.loadEnumerati === "function") {
        await editor.loadEnumerati();
    } else {
        console.warn("loadEnumerati non disponibile");
    }

    editor.render();
    };

$(document).ready(function () {
    editor.init();
});
