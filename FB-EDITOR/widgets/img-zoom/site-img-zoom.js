//=================================
// Inizializzazione Img Zoom
// nel sito pubblico
//=================================

document.addEventListener("DOMContentLoaded", function () {

    document
        .querySelectorAll(".widget-img-zoom")
        .forEach(function (root) {

            if (root._fbZoom) return;

            root._fbZoom = FBImageZoom.init(root, {
                mode: root.dataset.mode || "side",
                zoom: Number(root.dataset.zoom) || 2.5,
                lens: Number(root.dataset.lens) || 150
            });

        });

});