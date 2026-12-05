//===============================================================
// Colonne - proprietà + campi di modifica
//==============================================================    
editor.columns = {

  column: {
    label:"Colonna",
    icon:"📝",

  defaultProps: {
    width: 50 ,
    height: 450,
    padding: 0,
    margin: 0,
    background: "transparent",
    backgroundType: "color",
    gradientType: "linear",
    gradientColor1: "#066a0d",
    gradientColor2: "#a1f7b2",
    gradientAngle: 135,
    customCss: "",
    customClass: ""
    },

    fields: {
      width: {
        type: "number",
        min: 10,
        max: 100,
        label: "Larghezza %",
        group:"contenuto"
      },
        height: {
        type: "number",
        label: "Altezza px",
        group:"contenuto"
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
        backgroundType: {
            type: "select",
            label: "Tipo sfondo",
            group: "stile",
            options: {
                color: "Colore uniforme",
                gradient: "Sfondo gradiente"
            }
        },
        background: {
            type: "color",
            label: "Colore sfondo",
            group: "stile",
            showWhen: {
                field: "backgroundType",
                values: ["color"]
            }
        },

              gradientType: {
            type: "select",
            label: "Tipo gradiente",
            group: "stile",
            options: {
                linear: "Lineare",
                radial: "Radiale"
            },
            showWhen: {
                field: "backgroundType",
                values: ["gradient"]
            }
        },

        gradientColor1: {
            type: "color",
            label: "Colore iniziale",
            group: "stile",
            showWhen: {
                field: "backgroundType",
                values: ["gradient"]
            }
        },

        gradientColor2: {
            type: "color",
            label: "Colore finale",
            group: "stile",
            showWhen: {
                field: "backgroundType",
                values: ["gradient"]
            }
        },

        gradientAngle: {
            type: "number",
            label: "Angolo gradiente (gradi)",
            min: 0,
            max: 360,
            step: 5,
            group: "stile",
            showWhen: {
                field: "backgroundType",
                values: ["gradient"]
            }
        },

        customCss: {
        type:"textarea",
        label:"CSS personalizzato",
        group:"avanzate"
        },
        customClass: {
            type: "text",
            label: "Classe CSS personalizzata",
            group: "avanzate"
        }
    },

    render(column){
      const p = column;
        let background = p.background || "transparent";

        if (p.backgroundType === "gradient") {

        const color1 = p.gradientColor1 || "#066a0d";
        const color2 = p.gradientColor2 || "#a1f7b2";

        if (p.gradientType === "radial") {
            background = `radial-gradient(circle, ${color1}, ${color2})`;
        } else {
            const angle = p.gradientAngle ?? 135;
            background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
        }
}
      return `
      <div class="canvas-column ${p.customClass || ''}" 
           data-id="${column.id}"
           style="width:${p.width ?? 50}%;
                height:${p.height ?? 450}px;
                padding:${p.padding ?? 0}px;
                margin:${p.margin ?? 0}px;
                background:${background};
                ${p.customCss}">
      </div>
      `;
    }
  }
}
//=================================
//  Cancella colonna
//=================================
editor.deleteColumn = function(colId){

    editor.state.sections.forEach(section => {

        section.columns = section.columns.filter(
            col => col.id !== colId
        );

    });

    editor.render();

};

//=================================
//  + colonna
//=================================
editor.addColumn = function(sectionId){

    const section = editor.state.sections.find(s => s.id === sectionId);

    if(!section) return;

    section.columns.push({
        ...editor.columns.column.defaultProps,
        id: editor.generateId("col"),
        width: section.columns.length,
        height: 450,
        widgets: []
    });

    editor.render();
};

//=================================
// cerco la colonna selezionata
//=================================
editor.findColumnById = function(columnId){

    let found = null;

    editor.state.sections.forEach(section => {
        section.columns.forEach(column => {
            if(column.id === columnId){
                found = column;
            }
        });
    });

    return found;
};

//=================================
// apre inspector colonna
//=================================
editor.openColumnInspector = function(Id){

    const column = editor.findColumnById(Id);

    if(!column){
        console.error("Colonna non trovata:", Id);
        return;
    }
    editor.renderColumnInspector(column);
};

//=================================
// Applica stili colonna
//=================================
editor.applyColumnStyles = function($column, column){

    let background = column.background || "transparent";

    if (column.backgroundType === "gradient") {

        const color1 = column.gradientColor1 || "#066a0d";
        const color2 = column.gradientColor2 || "#a1f7b2";

        if (column.gradientType === "radial") {
            background = `radial-gradient(circle, ${color1}, ${color2})`;
        } else {
            const angle = column.gradientAngle ?? 135;
            background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
        }
    }

    $column.removeAttr("style").css({
        "flex-basis": (column.width ?? 100) + "%",
        "height": (column.height ?? 450) + "px",
        "padding": (column.padding ?? 0) + "px",
        "margin": (column.margin ?? 0) + "px",
        "background": background,
        "flex-grow": 0,
        "flex-shrink": 0
    });

    if(column.customCss){
        $column.attr(
            "style",
            ($column.attr("style") || "") + ";" + column.customCss
        );
    }
};

//=================================
// Render column
//=================================
//=================================
// Render column
//=================================
editor.renderColumn = function(column){

    const selected =
        editor.state.selectedType === "column" &&
        column.id === editor.state.selectedId
        ? "selected"
        : "";

    const $column = $("<div>")
        .addClass(`canvas-column ${selected}`)
        .attr("data-id", column.id);

    editor.applyColumnStyles($column, column);

    const $toolbar = $("<div>")
        .addClass("column-toolbar")
        .html(`
        <span class="column-drag-handle material-symbols-outlined">
        drag_indicator
        </span>
        <button class="duplicate-column button title='Sposta colonna'">
            <span class="material-symbols-outlined">content_copy</span>
        </button>
            <button class="delete-column button">
                <span class="material-symbols-outlined">delete</span>
            </button>
        `);

    $column.prepend($toolbar);

    (column.widgets || []).forEach(widget => {
        $column.append(editor.renderWidget(widget));
    });

    return $column;
};
//=================================
//  State colonne
//=================================
editor.syncColumnsState = function(){

    editor.state.sections.forEach(section => {
        const $row = $(".canvas-section[data-id='"+section.id+"'] .canvas-column");
        const newOrder = [];

        $row.children(".canvas-column").each(function(){
            const id = $(this).data("id");
            const column = section.columns.find(c => c.id === id);
            if(column) newOrder.push(column);
        });

        section.columns = newOrder;
    });
};

//=================================
// Sortable columns between sections
//=================================
editor.initSortableColumns = function(){

    if ($(".section-columns").data("ui-sortable")) {
        $(".section-columns").sortable("destroy");
    }

    $(".section-columns").sortable({
        items: "> .canvas-column",
        connectWith: ".section-columns",
         handle: ".column-drag-handle",
        placeholder: "column-placeholder",
        tolerance: "pointer",
        forcePlaceholderSize: true,

        start: function(event, ui){
            ui.placeholder.height(ui.item.outerHeight());
            ui.placeholder.width(ui.item.outerWidth());

            $(".empty-dropzone").hide();
        },

        stop: function(event, ui){
            editor.syncAllColumnsFromDOM();
            editor.render();
        }
    });
};
//=================================
// Sync all columns from DOM to state
//=================================
editor.syncAllColumnsFromDOM = function(){

    const colMap = {};

    editor.state.sections.forEach(section => {
        (section.columns || []).forEach(col => {
            colMap[col.id] = col;
        });
    });

    editor.state.sections.forEach(section => {
        section.columns = [];
    });

    $(".canvas-section").each(function(){
        const sectionId = $(this).attr("data-id");
        const section = editor.state.sections.find(s => s.id === sectionId);

        if(!section) return;

        $(this)
            .children(".section-columns")
            .children(".canvas-column")
            .each(function(){
                const colId = $(this).attr("data-id");
                if(colMap[colId]){
                    section.columns.push(colMap[colId]);
                }
            });
    });

    editor.state.sections.forEach(section => {
        editor.normalizeSectionWidths(section);
    });
};

//=================================
// clonare colonna e widget
//=================================
editor.cloneColumn = function(column){

    const clone = structuredClone
        ? structuredClone(column)
        : JSON.parse(JSON.stringify(column));

    clone.id = editor.uid("col");

    clone.widgets = (clone.widgets || []).map(widget => {
        widget.id = editor.uid("w");
        return widget;
    });

    return clone;
};

//=======================================
//  clic duplicazione colonna
//=======================================

$(document).on("click", ".duplicate-column, .duplicate-column *", function(e){
    e.preventDefault();
    e.stopPropagation();

    const $btn = $(this).closest(".duplicate-column");
    const columnId = $btn.closest(".canvas-column").data("id");

    console.log("CLICK DUPLICA COLONNA", columnId);

    if(!columnId) return;

    let foundSection = null;
    let foundIndex = -1;

    (editor.state.sections || []).forEach(section => {
        const index = (section.columns || []).findIndex(col => col.id === columnId);

        if(index !== -1){
            foundSection = section;
            foundIndex = index;
        }
    });

    if(!foundSection || foundIndex === -1) return;

    const originalColumn = foundSection.columns[foundIndex];

    const newColumn = JSON.parse(JSON.stringify(originalColumn));
    newColumn.id = "col-" + Date.now() + "-" + Math.floor(Math.random() * 1000);

    newColumn.widgets = (newColumn.widgets || []).map(widget => {
        widget.id = "w" + Date.now() + "_" + Math.floor(Math.random() * 1000);
        return widget;
    });

    foundSection.columns.splice(foundIndex + 1, 0, newColumn);

    editor.state.selectedType = "column";
    editor.state.selectedId = newColumn.id;
    editor.state.isDirty = true;

    editor.render();
    editor.openColumnInspector(newColumn.id);
});

//======================
// dettagli per colonna
//======================
editor.renderColumnInspector = function(column){

    editor.renderElementInspector(
        "<h3 style='text-align:center; margin:10px;'>Dettagli Colonna</h3>",
        column,
        editor.columns.column.fields,
        "column"
    );
};

//========================
// handle colonne
//========================
$(document).on("input change", "[data-column-field]", function(e){

    const field = $(this).data("column-field");
    let value = $(this).val();

    const type = $(this).attr("type");

    if(type === "number" || type === "range"){
        value = parseInt(value, 10);
        if(isNaN(value)) value = 0;
    }

    const column = editor.findColumnById(editor.state.selectedId);
    if(!column) return;

    column[field] = value;

editor.state.isDirty = true;
editor.refreshColumn(column);

// Aggiorna l'Inspector quando cambia il tipo di sfondo
if (field === "backgroundType" && e.type === "change") {
    editor.state.openInspectorGroup = "stile";
    editor.renderColumnInspector(column);
}

});
//=================================
// Aggiorna colonna senza ricrearla
//=================================
editor.refreshColumn = function(column){

    const $column = $("#canvas .canvas-column")
        .filter(function(){
            return $(this).attr("data-id") === String(column.id);
        })
        .filter(function(){
            return !$(this).closest(
                ".canvas-section-json-preview"
            ).length;
        });

    if (!$column.length) return;

    editor.applyColumnStyles($column, column);

    $column.find(".fb-pdf-book-viewer").each(function(){

        const root = this;

        requestAnimationFrame(function(){
            root._fbPDFBook?.resize();
        });

    });
};