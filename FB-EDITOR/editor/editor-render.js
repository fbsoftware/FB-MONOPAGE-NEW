//=================================
// Editor Render - ricostruisce canvas
//=================================
editor.render = function () {

    editor.destroyAllPDFBooks();

    $('#canvas').empty();

    editor.state.sections.forEach(section => {
        $('#canvas').append(editor.renderSection(section));
    });

    editor.initSortableWidgets();
    editor.initSortableColumns();
    editor.initAllSliders();

    editor.initAllImageZooms();
    editor.initAllPDFBooks();

    editor.renderPageStructure();
};
//=============================================
// Aggiorna selezione senza ricostruire il Canvas
//=============================================
editor.refreshSelection = function () {

    const $canvas = $("#canvas");

    $canvas.find(
        ".canvas-section, .canvas-column, .canvas-widget"
    ).removeClass("selected");

    const type = editor.state.selectedType;
    const id = editor.state.selectedId;

    if (!type || id == null) return;

    const selectors = {
        section: ".canvas-section",
        column: ".canvas-column",
        widget: ".canvas-widget"
    };

    const selector = selectors[type];

    if (!selector) return;

    $canvas.find(selector).filter(function () {
        return $(this).attr("data-id") === String(id);
    }).addClass("selected");

};