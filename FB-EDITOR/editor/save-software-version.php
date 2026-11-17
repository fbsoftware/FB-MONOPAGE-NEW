<?php
header('Content-Type: application/json; charset=utf-8');
$configFile = __DIR__ . '/site-config.json';

if (!is_file($configFile)) {
    http_response_code(404);
    echo json_encode([
        'ok' => false,
        'error' => 'Configurazione non trovata'
    ]);
    exit;
}

$config = json_decode(
    file_get_contents($configFile),
    true
);

if (!is_array($config) ||
    !isset($config['software']) ||
    !is_array($config['software'])) {

    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Configurazione software non valida'
    ]);
    exit;
}

$data = json_decode(
    file_get_contents('php://input'),
    true
) ?: [];

$action = $data['action'] ?? 'modification';

if ($action === 'modification') {

    if (($config['software']['status'] ?? '') === 'released') {
            http_response_code(409);
            echo json_encode([
                'ok' => false,
                'error' => 'Versione già rilasciata. Aggiornare prima il numero di versione.'
            ]);
            exit;
    }

    // Registra una modifica senza cambiare versione
    $config['software']['modified_at'] = date('Y-m-d');
    $config['software']['status'] = 'development';

} elseif ($action === 'version') {

    $newVersion = $data['version'] ?? '';
    $currentVersion = $config['software']['version'] ?? '0.0.0';

    // Controllo formato MAJOR.MINOR.PATCH
    if (!is_string($newVersion) ||
        !preg_match('/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/', $newVersion)) {

        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'error' => 'Formato versione non valido'
        ]);
        exit;
    }

    // La nuova versione deve essere superiore
    if (version_compare($newVersion, $currentVersion, '<=')) {

        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'error' => 'La nuova versione deve essere superiore a quella corrente'
        ]);
        exit;
    }

    $config['software']['version'] = $newVersion;
    $config['software']['modified_at'] = date('Y-m-d');
    $config['software']['released_at'] = null;
    $config['software']['status'] = 'development';

} elseif ($action === 'release') {

    if (($config['software']['status'] ?? '') === 'released') {
        http_response_code(409);
        echo json_encode([
            'ok' => false,
            'error' => 'Questa versione è già stata rilasciata'
        ]);
        exit;
    }

    // Registra il rilascio della versione corrente
    $config['software']['released_at'] = date('Y-m-d');
    $config['software']['status'] = 'released';

} else {

    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Operazione non riconosciuta'
    ]);
    exit;
}

$json = json_encode(
    $config,
    JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
);

if ($json === false ||
    file_put_contents($configFile, $json, LOCK_EX) === false) {

    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Salvataggio non riuscito'
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'software' => $config['software']
]);
