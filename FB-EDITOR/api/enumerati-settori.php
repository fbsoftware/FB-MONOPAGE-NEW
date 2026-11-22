<?php

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../enumerati/Enumerati.php';

try {
    $enum = new Enumerati();

    $settori = $enum->settori();

    echo json_encode([
        'success' => true,
        'count'   => count($settori),
        'settori' => $settori
    ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

} catch (Throwable $e) {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}