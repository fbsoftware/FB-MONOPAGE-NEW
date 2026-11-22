<?php

// ========================================
// TEST-JSON - Salvataggio enumerati
// Prima fase: modifica record esistente
// ========================================

header('Content-Type: application/json; charset=utf-8');

function risposta(bool $success, string $message, array $extra = []): void
{
    echo json_encode(
        array_merge([
            'success' => $success,
            'message' => $message
        ], $extra),
        JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR
    );
}

try {

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        throw new RuntimeException('Metodo non consentito');
    }

    // Ricezione dati JSON
    $input = json_decode(
        file_get_contents('php://input'),
        true,
        512,
        JSON_THROW_ON_ERROR
    );

    if (!is_array($input)) {
        throw new RuntimeException('Dati non validi');
    }

    // Per ora consentiamo soltanto modifiche
    $id = filter_var(
        $input['xid'] ?? null,
        FILTER_VALIDATE_INT,
        ['options' => ['min_range' => 1]]
    );

    // xid assente o null = nuovo record
    // xid numerico = modifica record esistente

    $nuovo = !isset($input['xid']);

    $id = null;

    if (!$nuovo) {
        $id = filter_var(
            $input['xid'],
            FILTER_VALIDATE_INT,
            ['options' => ['min_range' => 1]]
        );

        if ($id === false) {
            throw new RuntimeException('Identificativo non valido');
        }
    }

    $tipo = trim((string)($input['xtipo'] ?? ''));
    $codice = trim((string)($input['xcod'] ?? ''));
    $descrizione = trim((string)($input['xdes'] ?? ''));
    $stato = trim((string)($input['xstat'] ?? ''));

    $progressivo = filter_var(
        $input['xprog'] ?? null,
        FILTER_VALIDATE_INT
    );

    if (
        $tipo === '' ||
        $codice === '' ||
        $descrizione === '' ||
        $progressivo === false
    ) {
        throw new RuntimeException('Campi obbligatori non validi');
    }

    if (!in_array($stato, ['', 'S', 'A'], true)) {
        throw new RuntimeException('Stato non valido');
    }

    $file = __DIR__ . '/../enumerati/enumerati.json'; 
    // Apertura in lettura/scrittura, senza svuotare il file
    $fp = fopen($file, 'c+');

    if ($fp === false) {
        throw new RuntimeException('Impossibile aprire archivio');
    }

    try {

        // Blocco esclusivo per tutta l'operazione
        if (!flock($fp, LOCK_EX)) {
            throw new RuntimeException('Impossibile bloccare archivio');
        }

        rewind($fp);

        $json = stream_get_contents($fp);

        if ($json === false || $json === '') {
            throw new RuntimeException('Archivio vuoto o illeggibile');
        }

        $data = json_decode(
            $json,
            true,
            512,
            JSON_THROW_ON_ERROR
        );

        if (
            !is_array($data) ||
            !isset($data['records']) ||
            !is_array($data['records'])
        ) {
            throw new RuntimeException('Struttura archivio non valida');
        }

        $trovato = false;
        $recordSalvato = null;

        
$recordSalvato = null;



// Controllo unicità codice nel settore
foreach ($data['records'] as $record) {

    if (
        $record['xtipo'] === $tipo &&
        $record['xcod'] === $codice &&
        (int)$record['xid'] !== (int)$id
    ) {
        throw new RuntimeException(
            'Il codice "' . $codice .
            '" esiste già nel settore "' . $tipo . '"'
        );
    }
}



if ($nuovo) {

    // Determina il maggiore identificativo esistente
    $maxId = (int)($data['lastId'] ?? 0);

    foreach ($data['records'] as $record) {
        $maxId = max($maxId, (int)$record['xid']);
    }

    $id = $maxId + 1;

    $recordSalvato = [
        'xid'   => $id,
        'xstat' => $stato === '' ? ' ' : $stato,
        'xprog' => $progressivo,
        'xtipo' => $tipo,
        'xcod'  => $codice,
        'xdes'  => $descrizione
    ];

    $data['records'][] = $recordSalvato;
    $data['lastId'] = $id;

} else {

    // Modifica di un record esistente
    $trovato = false;

    foreach ($data['records'] as &$record) {

        if ((int)$record['xid'] !== $id) {
            continue;
        }

        if ($record['xtipo'] !== $tipo) {
            throw new RuntimeException(
                'Il settore del record non può essere modificato'
            );
        }

        // Protezione del codice identificativo del settore
        if (
            ($record['xcod'] === '*' && $codice !== '*') ||
            ($record['xcod'] !== '*' && $codice === '*')
        ) {
            throw new RuntimeException(
                'Il codice identificativo del settore (*) non può essere modificato'
            );
        }

        $record['xprog'] = $progressivo;
        $record['xcod'] = $codice;
        $record['xdes'] = $descrizione;
        $record['xstat'] = $stato === '' ? ' ' : $stato;

        $recordSalvato = $record;
        $trovato = true;

        break;
    }

    unset($record);

    if (!$trovato) {
        throw new RuntimeException('Record non trovato');
    }
}


        $nuovoJson = json_encode(
            $data,
            JSON_PRETTY_PRINT |
            JSON_UNESCAPED_UNICODE |
            JSON_THROW_ON_ERROR
        );

        // Riscrittura del file sotto blocco
        rewind($fp);

        $bytes = fwrite($fp, $nuovoJson);

        if ($bytes === false || $bytes !== strlen($nuovoJson)) {
            throw new RuntimeException('Scrittura incompleta');
        }

        if (!ftruncate($fp, strlen($nuovoJson))) {
            throw new RuntimeException('Impossibile aggiornare archivio');
        }

        fflush($fp);

        flock($fp, LOCK_UN);

    } finally {
        fclose($fp);
    }

    risposta(
    true,
    $nuovo
        ? 'Nuovo record inserito correttamente'
        : 'Record aggiornato correttamente',
    ['record' => $recordSalvato]
);

} catch (Throwable $e) {

    if (http_response_code() !== 405) {
        http_response_code(400);
    }

    risposta(false, $e->getMessage());
}
