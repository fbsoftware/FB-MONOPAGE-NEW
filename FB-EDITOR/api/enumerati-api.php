<?php

require_once __DIR__ . '/../enumerati/Enumerati.php';

header('Content-Type: application/json; charset=utf-8');

try {

    $tipo = trim($_GET['tipo'] ?? '');

    if ($tipo === '') {
        throw new InvalidArgumentException(
            'Settore non specificato'
        );
    }

    $enum = new Enumerati();

    $stato = $_GET['stato'] ?? '';
    $records = $enum->elencoAdmin($tipo, $stato);

    echo json_encode([
        'success' => true,
        'tipo' => $tipo,
        'count' => count($records),
        'records' => $records
    ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

} catch (Throwable $e) {

    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);

}
