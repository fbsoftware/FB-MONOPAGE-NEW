<?php

header('Content-Type: application/json; charset=utf-8');

$configFile = __DIR__ . '/site-config.json';

// Legge la configurazione esistente
$config = [];

if (file_exists($configFile)) {
    $config = json_decode(
        file_get_contents($configFile),
        true
    ) ?: [];
}

// Legge i dati ricevuti dall'editor
$data = json_decode(
    file_get_contents('php://input'),
    true
);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Dati JSON non validi'
    ]);
    exit;
}

// Aggiorna soltanto le sezioni gestite dall'editor
foreach (['colors', 'typography'] as $key) {
    if (isset($data[$key]) && is_array($data[$key])) {
        $config[$key] = $data[$key];
    }
}

// Salva conservando le altre proprietà
$result = file_put_contents(
    $configFile,
    json_encode(
        $config,
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    ),
    LOCK_EX
);

if ($result === false) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Salvataggio non riuscito'
    ]);
    exit;
}

echo json_encode(['ok' => true]);
