        function loadEnumerati() {
        const tipoInput = document.querySelector("#tipo");
        const elenco = document.querySelector("#elenco");
        const conteggio = document.querySelector("#conteggio");
        let recordOriginale = null;
        // =====================================
        // Caricamento settori dal JSON
        // =====================================
        async function caricaSettori() {
            try {
                const response = await fetch(
                    window.APP_URL + "/FB-EDITOR/api/enumerati-settori.php"
                );
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Errore caricamento settori");
                }

                tipoInput.replaceChildren();

                
        data.settori.forEach(settore => {
            const option = document.createElement("option");

            option.value = settore.codice;
            option.textContent =
                settore.codice + " - " + settore.descrizione;

            tipoInput.appendChild(option);
        });


                if (data.settori.length > 0) {
                    await caricaEnumerati();
                }

            } catch (error) {
                alert("Errore caricamento settori: " + error.message);
            }
        }

        // Caricamento dati tramite PHP
        async function caricaEnumerati() {

            const tipo = tipoInput.value.trim();

            if (!tipo) {
                alert("Indicare un settore");
                return;
            }

            elenco.replaceChildren();
            conteggio.textContent = "Caricamento...";

            try {

                const stato = document.querySelector("#filtroStato").value;

                const response = await fetch(
                    window.APP_URL + "/FB-EDITOR/api/enumerati-api.php" +
                    "?tipo=" + encodeURIComponent(tipo) +
                    "&stato=" + encodeURIComponent(stato)
                );
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Errore di lettura"
                    );
                }

                conteggio.textContent =
                    "Elementi: " + data.count;

                data.records.forEach(record => {

                    const riga = document.createElement("tr");
                    const statoRecord = String(record.xstat ?? "").trim();
                        if (statoRecord === "S") {
                            riga.classList.add("stato-sospeso");
                        } else if (statoRecord === "A") {
                            riga.classList.add("stato-annullato");
                        }
                    [
                        record.xid,
                        record.xprog,
                        record.xcod,
                        record.xdes
                    ].forEach(valore => {

                        const cella = document.createElement("td");
                        cella.textContent = valore ?? "";
                        riga.appendChild(cella);

                    });

                    riga.addEventListener("click", () => {
                        mostraDettaglio(record);
                    });

                    elenco.appendChild(riga);

                });

            } catch (error) {

                conteggio.textContent = "Errore";

            }
        }

        // Visualizzazione record selezionato
// =====================================
// Visualizzazione record selezionato
// =====================================
function mostraDettaglio(record) {
    recordOriginale = { ...record };
    document.querySelector("#xtipo").readOnly = true;
    document.querySelector("#xid").value = record.xid;
    document.querySelector("#xtipo").value = record.xtipo;
    document.querySelector("#xprog").value = record.xprog;
    document.querySelector("#xcod").value = record.xcod;
    // Protegge il codice delle intestazioni di settore
    document.querySelector("#xcod").readOnly =
        record.xcod === "*";
    document.querySelector("#xdes").value = record.xdes;
    document.querySelector("#xstat").value =
        String(record.xstat ?? "").trim();
}
        // Cambio filtro stato
        document.querySelector("#filtroStato")
            .addEventListener("change", caricaEnumerati);

        // Pulsante Carica
        document.querySelector("#carica")
            .addEventListener("click", caricaEnumerati);

        // Cambio settore
        tipoInput.addEventListener("change", caricaEnumerati);

        // Caricamento iniziale
        caricaSettori();


// =====================================
// Nuovo settore
// =====================================
document.querySelector("#nuovoSettore").addEventListener("click", () => {

    recordOriginale = null;

    document.querySelector("#xid").value = "";

    const campoSettore = document.querySelector("#xtipo");
    campoSettore.readOnly = false;
    campoSettore.value = "";

    document.querySelector("#xprog").value = 0;
    document.querySelector("#xcod").value = "*";
    document.querySelector("#xdes").value = "";
    document.querySelector("#xstat").value = "";

    campoSettore.focus();
});
// =====================================
// Nuovo enumerato
// =====================================
document.querySelector("#nuovo").addEventListener("click", () => {
    recordOriginale = null;
    document.querySelector("#xid").value = "";
    document.querySelector("#xtipo").readOnly = true;
    document.querySelector("#xtipo").value = tipoInput.value.trim();

    document.querySelector("#xprog").value = "";
    document.querySelector("#xcod").readOnly = false;
    document.querySelector("#xcod").value = "";
    document.querySelector("#xdes").value = "";
    document.querySelector("#xstat").value = "";

    document.querySelector("#xcod").focus();

});
// =====================================
// Annulla modifiche
// =====================================
document.querySelector("#annulla").addEventListener("click", () => {

    if (recordOriginale) {
        mostraDettaglio(recordOriginale);
    } else {
        document.querySelector("#xid").value = "";
        document.querySelector("#xtipo").value =
            tipoInput.value.trim();
        document.querySelector("#xprog").value = "";
        document.querySelector("#xcod").value = "";
        document.querySelector("#xdes").value = "";
        document.querySelector("#xstat").value = "";
    }

});
// =====================================
// Salva - prima fase: simulazione
// =====================================
document.querySelector("#salva").addEventListener("click", async () => {

    const record = {
        xid: document.querySelector("#xid").value
            ? Number(document.querySelector("#xid").value)
            : null,

        xtipo: document.querySelector("#xtipo").value.trim(),

        xprog: Number(document.querySelector("#xprog").value),

        xcod: document.querySelector("#xcod").value.trim(),

        xdes: document.querySelector("#xdes").value.trim(),

        xstat: document.querySelector("#xstat").value
    };

    // Controlli preliminari
    if (!record.xtipo || !record.xcod || !record.xdes) {
        alert("Compilare settore, codice e descrizione.");
        return;
    }

    const progressivo = document.querySelector("#xprog").value.trim();

    if (progressivo === "" || !Number.isInteger(record.xprog)) {
        alert("Indicare un progressivo numerico intero.");
        return;
    }

   
    // =====================================
    // Salvataggio effettivo tramite PHP
    // =====================================

    try {

        const response = await fetch(
            window.APP_URL + "/FB-EDITOR/api/enumerati-save.php",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(record)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Errore di salvataggio"
            );
        }

        
alert(result.message);

// Dopo il salvataggio, la scheda passa in modalità modifica
if (result.record) {
    mostraDettaglio(result.record);
}

if (record.xcod === "*") {

    // Aggiorna l'elenco dei settori
    await caricaSettori();

    // Seleziona il settore appena creato o modificato
    tipoInput.value = record.xtipo;
}

    // Ricarica gli enumerati del settore selezionato
    await caricaEnumerati();

    } catch (error) {

        alert("Errore: " + error.message);

    }


});
}