//===========================================
// CONFIGURAZIONE SITO
//===========================================

async function loadConfiguration() {

    try {

        const response = await fetch(
            window.APP_URL +
            "/FB-EDITOR/editor/site-config.json?t=" +
            Date.now()
        );

        if (!response.ok) {
            throw new Error(
                "Errore caricamento configurazione"
            );
        }

        const config = await response.json();

        console.log(
            "CONFIGURAZIONE CARICATA:",
            config
        );
        //=================================
        // VERSIONE SOFTWARE
        //=================================

        const software = config.software || {};
        // Descrizione leggibile dello stato software
        const softwareStatus =
            software.status === "released"
                ? "Rilasciata"
                : software.status === "development"
                    ? "In sviluppo"
                    : (software.status ?? "N/D");

        const softwareInfo =
            document.querySelector("#config-software-info");
        //=================================
        // STATO PULSANTI SOFTWARE
        //=================================

        const isReleased = software.status === "released";

        const modificationButton =
            document.querySelector("#registerSoftwareModification");

        const releaseButton =
            document.querySelector("#releaseSoftwareVersion");

        if (modificationButton) {
            modificationButton.disabled = isReleased;
        }

        if (releaseButton) {
            releaseButton.disabled = isReleased;
        }
        if (softwareInfo) {

            softwareInfo.textContent =
                "Versione: " + (software.version ?? "N/D") +
                " | Ultima modifica: " + (software.modified_at ?? "N/D") +
                " | Rilascio: " + (software.released_at ?? "Non ancora rilasciata") +
                " | Stato: " + softwareStatus;

        }
        //=================================
        // COLORI
        //=================================

        document.querySelector("#config-color-primary").value =
            config.colors?.primary ?? "#3366ff";

        document.querySelector("#config-color-secondary").value =
            config.colors?.secondary ?? "#ff6633";

        document.querySelector("#config-color-accent").value =
            config.colors?.accent ?? "#ffa500";

        document.querySelector("#config-color-text").value =
            config.colors?.text ?? "#222222";

        document.querySelector("#config-color-bg").value =
            config.colors?.bg ?? "#ffffff";


        //=================================
        // FONT HEADING
        //=================================

        document.querySelector("#config-heading-family").value =
            config.typography?.heading?.fontFamily ?? "Inter";

        document.querySelector("#config-heading-weight").value =
            config.typography?.heading?.weight ?? 400;


        //=================================
        // FONT BODY
        //=================================

        document.querySelector("#config-body-family").value =
            config.typography?.body?.fontFamily ?? "Inter";

        document.querySelector("#config-body-weight").value =
            config.typography?.body?.weight ?? 400;


        //=================================
        // DIMENSIONI
        //=================================

        document.querySelector("#config-font-h1").value =
            config.typography?.sizes?.h1 ?? 48;

        document.querySelector("#config-font-h2").value =
            config.typography?.sizes?.h2 ?? 36;

        document.querySelector("#config-font-h3").value =
            config.typography?.sizes?.h3 ?? 28;

        document.querySelector("#config-font-body").value =
            config.typography?.sizes?.body ?? 16;

        document.querySelector("#config-font-small").value =
            config.typography?.sizes?.small ?? 14;

        // Bind salvataggio
        bindConfigurationSave();
        bindSoftwareModification();
        bindSoftwareVersionUpdate();
        bindSoftwareRelease();
        
    } catch(error) {

        console.error(
            "Errore caricamento configurazione:",
            error
        );

        const status =
            document.querySelector("#siteConfigStatus");

        if (status) {
            status.textContent =
                "Errore caricamento configurazione";
        }
    }
}


//===========================================
// SALVA CONFIGURAZIONE
//===========================================

function bindConfigurationSave() {

    const button =
        document.querySelector("#saveSiteConfig");

    if (!button) return;

    button.onclick = async function() {

        const config = {

            colors: {

                primary:
                    document.querySelector(
                        "#config-color-primary"
                    ).value,

                secondary:
                    document.querySelector(
                        "#config-color-secondary"
                    ).value,

                accent:
                    document.querySelector(
                        "#config-color-accent"
                    ).value,

                text:
                    document.querySelector(
                        "#config-color-text"
                    ).value,

                bg:
                    document.querySelector(
                        "#config-color-bg"
                    ).value
            },

            typography: {

                heading: {

                    fontFamily:
                        document.querySelector(
                            "#config-heading-family"
                        ).value,

                    weight:
                        parseInt(
                            document.querySelector(
                                "#config-heading-weight"
                            ).value,
                            10
                        )
                },

                body: {

                    fontFamily:
                        document.querySelector(
                            "#config-body-family"
                        ).value,

                    weight:
                        parseInt(
                            document.querySelector(
                                "#config-body-weight"
                            ).value,
                            10
                        )
                },

                sizes: {

                    h1:
                        parseInt(
                            document.querySelector(
                                "#config-font-h1"
                            ).value,
                            10
                        ),

                    h2:
                        parseInt(
                            document.querySelector(
                                "#config-font-h2"
                            ).value,
                            10
                        ),

                    h3:
                        parseInt(
                            document.querySelector(
                                "#config-font-h3"
                            ).value,
                            10
                        ),

                    body:
                        parseInt(
                            document.querySelector(
                                "#config-font-body"
                            ).value,
                            10
                        ),

                    small:
                        parseInt(
                            document.querySelector(
                                "#config-font-small"
                            ).value,
                            10
                        )
                }
            }
        };

        console.log(
            "CONFIGURAZIONE DA SALVARE:",
            config
        );

        try {

            const response = await fetch(
                window.APP_URL +
                "/FB-EDITOR/editor/save-site-config.php",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(config)
                }
            );

            const result =
                await response.json();

            console.log(
                "RISULTATO SALVATAGGIO:",
                result
            );

            if (!result.ok) {

                throw new Error(
                    "Salvataggio non riuscito"
                );
            }

            const status =
                document.querySelector(
                    "#siteConfigStatus"
                );

            if (status) {
                status.textContent =
                    "✔ Salvato";
            }

            alert("Configurazione salvata!");

        } catch(error) {

            console.error(
                "Errore salvataggio configurazione:",
                error
            );

            alert(
                "Errore salvataggio configurazione: " +
                error.message
            );
        }
    };
}
//===========================================
// REGISTRA MODIFICA SOFTWARE
//===========================================

function bindSoftwareModification() {

    const button = document.querySelector(
        "#registerSoftwareModification"
    );

    if (!button) return;

    button.onclick = async function() {

        if (!confirm("Registrare una modifica a FB-EDITOR?")) {
            return;
        }

        try {

            const response = await fetch(
                window.APP_URL +
                "/FB-EDITOR/editor/save-software-version.php",
                {
                    method: "POST"
                }
            );

            const result = await response.json();

            if (!response.ok || !result.ok) {
                throw new Error(
                    result.error || "Registrazione non riuscita"
                );
            }

            // Ricarica i dati aggiornati
            await loadConfiguration();

            alert(
                "Modifica registrata: " +
                result.modified_at
            );

        } catch (error) {

            console.error(error);

            alert(
                "Errore registrazione modifica: " +
                error.message
            );
        }
    };
}

 //===========================================
 // AGGIORNA VERSIONE SOFTWARE
 //===========================================

function bindSoftwareVersionUpdate() {

    const button = document.querySelector(
        "#updateSoftwareVersion"
    );

    const input = document.querySelector(
        "#softwareVersionInput"
    );

    if (!button || !input) return;

    button.onclick = async function() {

        const newVersion = input.value.trim();

        if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(newVersion)) {
            alert("Inserire una versione nel formato MAJOR.MINOR.PATCH (es. 2.0.1)");
            return;
        }

        if (!confirm("Aggiornare FB-EDITOR alla versione " + newVersion + "?")) {
            return;
        }

        try {

            const response = await fetch(
                window.APP_URL +
                "/FB-EDITOR/editor/save-software-version.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        action: "version",
                        version: newVersion
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.ok) {
                throw new Error(
                    result.error || "Aggiornamento non riuscito"
                );
            }

            await loadConfiguration();

            alert(
                "Versione aggiornata a " +
                result.software.version
            );

        } catch (error) {

            console.error(error);
            alert("Errore: " + error.message);
        }
    };
}
//===========================================
// RILASCIO VERSIONE SOFTWARE
//===========================================

function bindSoftwareRelease() {

    const button = document.querySelector(
        "#releaseSoftwareVersion"
    );

    if (!button) return;

    button.onclick = async function() {

        const version = document.querySelector(
            "#softwareVersionInput"
        )?.value.trim();

        if (!confirm(
            "Confermi il rilascio della versione " +
            version +
            " di FB-EDITOR?"
        )) {
            return;
        }

        try {

            const response = await fetch(
                window.APP_URL +
                "/FB-EDITOR/editor/save-software-version.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        action: "release"
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.ok) {
                throw new Error(
                    result.error || "Rilascio non riuscito"
                );
            }

            await loadConfiguration();

            alert(
                "Versione " +
                result.software.version +
                " rilasciata il " +
                result.software.released_at
            );

        } catch (error) {

            console.error(error);
            alert("Errore rilascio: " + error.message);
        }
    };
}