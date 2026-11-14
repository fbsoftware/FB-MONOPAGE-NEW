<?php
error_reporting(E_ALL);

// Salva il file nella root del sito
require_once __DIR__ . '/FB-EDITOR/config/app.php';
require_once __DIR__ . '/FB-EDITOR/lib/site-renderer.php';
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'error' => 'Metodo non consentito'
    ]);
    exit;
}

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!$data) {
    echo json_encode([
        'success' => false,
        'error' => 'JSON non valido'
    ]);
    exit;
}

$page = $data['meta']['page'] ?? null;

if (!$page) {
    echo json_encode([
        'success' => false,
        'error' => 'Nome pagina mancante'
    ]);
    exit;
}

$page = preg_replace('/[^a-zA-Z0-9\-_]/', '', $page);

$rootDir  = __DIR__;             // root del sito FB-MONOPAGE
$dataDir  = $rootDir . '/data';  // qui vanno i JSON delle pagine del sito
$pagesDir = $rootDir . '/pages'; // qui vanno gli HTML generati

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0777, true);
}

if (!is_dir($pagesDir)) {
    mkdir($pagesDir, 0777, true);
}

$data['meta']['updated_at'] = date('c');

$jsonPath = $dataDir . '/' . $page . '.json';
$json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

if (file_put_contents($jsonPath, $json) === false) {
    echo json_encode([
        'success' => false,
        'error' => 'Errore scrittura JSON'
    ]);
    exit;
}

$htmlPath = $pagesDir . '/' . $page . '.html';
//
//$html = renderPageHTML($data);
try {
    $html = renderPageHTML($data);
} catch (Throwable $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Errore render HTML: ' . $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine()
    ]);
    exit;
}
//--------------------------------
if (file_put_contents($htmlPath, $html) === false) {
    echo json_encode([
        'success' => false,
        'error' => 'JSON salvato ma errore scrittura HTML'
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'json' => 'data/' . $page . '.json',
    'html' => 'pages/' . $page . '.html'
]);

set_error_handler(function($severity, $message, $file, $line) {
    throw new ErrorException($message, 0, $severity, $file, $line);
});

//=================================
// Escape HTML 
//=================================
function h($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
//=================================
// Funzioni di rendering HTML video
//=================================
function getYoutubeVideoId(string $url): string
{
    $url = trim($url);

    if ($url === '') {
        return '';
    }

    // Accetta direttamente il solo ID YouTube
    if (preg_match('/^[A-Za-z0-9_-]{11}$/', $url)) {
        return $url;
    }

    $patterns = [

        '/youtube\.com\/watch\?v=([^&]+)/',

        '/youtu\.be\/([^?&]+)/',

        '/youtube\.com\/embed\/([^?&]+)/',

        '/youtube\.com\/shorts\/([^?&]+)/'

    ];

    foreach ($patterns as $pattern) {

        if (preg_match($pattern, $url, $matches)) {

            return $matches[1] ?? '';

        }

    }

    return '';
}


/*============================
 * Render pagina completa
 =============================*/

function renderPageHTML(array $data): string
{
    $sections = $data['sections'] ?? [];
    $colors = $data['global']['colors'] ?? [];
    $typography = $data['global']['typography'] ?? [];

    // Variabili CSS dalla configurazione
    $css = "<style id=\"fb-theme\">\n:root {\n";

    // COLORI
    foreach ($colors as $name => $value) {
        if (
            preg_match('/^[a-zA-Z][a-zA-Z0-9-]*$/', $name) &&
            is_string($value) &&
            preg_match('/^#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/', $value)
        ) {
            $css .= "    --color-{$name}: {$value};\n";
        }
    }

    // TIPOGRAFIA
    $heading = $typography['heading'] ?? [];
    $bodyFont = $typography['body'] ?? [];
    $sizes = $typography['sizes'] ?? [];

    foreach ([
        'heading' => $heading,
        'body' => $bodyFont
    ] as $name => $font) {

        $family = $font['fontFamily'] ?? 'Arial';
        $weight = $font['weight'] ?? 400;

        // Evita caratteri non validi nella famiglia font
        $family = preg_replace('/[^a-zA-Z0-9 ,_-]/', '', (string)$family);

        $css .= "    --font-{$name}: '{$family}';\n";
        $css .= "    --font-weight-{$name}: " . (int)$weight . ";\n";
    }

    foreach ([
        'h1' => 48,
        'h2' => 36,
        'h3' => 28,
        'body' => 16,
        'small' => 14
    ] as $name => $default) {

        $size = $sizes[$name] ?? $default;
        $css .= "    --font-size-{$name}: " . (int)$size . "px;\n";
    }

    $css .= "}\n</style>\n";

    // Rendering sezioni
    $body = '';

    foreach ($sections as $section) {
        $body .= renderSectionHTML($section) . "\n";
    }

    return $css . $body;
}
