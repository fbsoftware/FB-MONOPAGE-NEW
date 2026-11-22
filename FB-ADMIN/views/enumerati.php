
<section class="admin-enumerati">

    <h2>Gestione Enumerati</h2>

    <div class="toolbar">
        <label for="tipo">Settore:</label>
        <select id="tipo"></select>
        <button type="button" id="nuovoSettore">Nuovo settore</button>
        
        <label for="filtroStato">Visualizza:</label>

        <select id="filtroStato">
            <option value="">Validi</option>
            <option value="S">Sospesi</option>
            <option value="A">Annullati</option>
            <option value="T">Tutti</option>
        </select>
        <button id="carica">
            Carica
        </button>

        <span id="conteggio"></span>
    </div>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Progressivo</th>
                <th>Codice</th>
                <th>Descrizione</th>
            </tr>
        </thead>

        <tbody id="elenco"></tbody>
    </table>

    <div class="scheda">
        <h3>Scheda elemento</h3>

        <form id="form-enumerato">

            <p>
                <label>ID</label>
                <input id="xid" readonly>
            </p>

            <p>
                <label>Settore</label>
                <input id="xtipo" readonly>
            </p>

            <p>
                <label>Progressivo</label>
                <input id="xprog" type="number">
            </p>

            <p>
                <label>Codice</label>
                <input id="xcod">
            </p>

            <p>
                <label>Descrizione</label>
                <input id="xdes">
            </p>

            <p>
                <label>Stato</label>
                <select id="xstat">
                    <option value="">Valido</option>
                    <option value="S">Sospeso</option>
                    <option value="A">Annullato</option>
                </select>
            </p>

            <button type="button" id="nuovo">Nuovo</button>
            <button type="button" id="salva">Salva</button>
            <button type="button" id="annulla">Annulla</button>

        </form>
    </div>

</section>
