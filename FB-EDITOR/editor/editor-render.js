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