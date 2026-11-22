<?php

header('Content-Type: application/json; charset=utf-8');

try {

    $file = __DIR__ . '/../enumerati/enumerati.json';

    if (!is_file($file)) {
        throw new RuntimeException('Archivio enumerati non trovato');
    }

    $json = file_get_contents($file);

    if ($json === false) {
        throw new RuntimeException('Impossibile leggere gli enumerati');
    }

    $data = json_decode($json, true, 512, JSON_THROW_ON_ERROR);

    if (!isset($data['records']) || !is_array($data['records'])) {
        throw new RuntimeException('Struttura JSON non valida');
    }

    // Solo record validi
    $records = array_values(array_filter(
        $data['records'],
        fn($record) =>
            trim((string)($record['xstat'] ?? '')) === ''
    ));

    usort(
        $records,
        fn($a, $b) =>
            ($a['xprog'] ?? 0) <=> ($b['xprog'] ?? 0)
    );

    echo json_encode([
        'success' => true,
        'count'   => count($records),
        'records' => $records
    ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

} catch (Throwable $e) {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}