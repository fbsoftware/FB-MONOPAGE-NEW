<?php
//=================================
// Anteprima immagini nel cestino
//=================================

require_once dirname(__DIR__) . '/config/app.php';

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

// Accesso consentito solo da localhost
if (!in_array(
    $_SERVER['REMOTE_ADDR'] ?? '',
    ['127.0.0.1', '::1'],
    true
)) {
    http_response_code(403);
    exit;
}

// Consente soltanto richieste GET
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    http_response_code(405);
    exit;
}

// Verifica identificativo
$id = $_GET['id'] ?? '';

if (!is_string($id) ||
    !preg_match('/^[a-f0-9]{32}$/D', $id)) {
    http_response_code(400);
    exit;
}

// Individua i file nel cestino
$trashDir = APP_ROOT . '/data/media-trash';

$bin = $trashDir . '/' . $id . '.bin';
$meta = $trashDir . '/' . $id . '.json';

if (
    !is_file($bin) ||
    !is_file($meta) ||
    is_link($bin) ||
    is_link($meta) ||
    !is_readable($bin) ||
    !is_readable($meta)
) {
    http_response_code(404);
    exit;
}

// Verifica metadati
$data = json_decode(file_get_contents($meta), true);

if (!is_array($data) || ($data['id'] ?? null) !== $id) {
    http_response_code(400);
    exit;
}

// Rileva il formato effettivo dell'immagine
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($bin);

$allowed = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif'
];

if (!in_array($mime, $allowed, true)) {
    http_response_code(415);
    exit;
}

// Restituisce l'immagine senza ripristinarla
header('Content-Type: ' . $mime);
header('Content-Length: ' . filesize($bin));

readfile($bin);
exit;