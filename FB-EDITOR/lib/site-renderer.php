<?php
require_once APP_ROOT .
    '/FB-EDITOR/widgets/img-zoom/render-img-zoom.php';
//=================================
// Funzioni di supporto video
//=================================

function getVideoAspectRatioPadding(string $ratio): string
{
    switch ($ratio) {

        case '16:9':
            return '56.25%';

        case '4:3':
            return '75%';

        case '1:1':
            return '100%';

        case '21:9':
            return '42.86%';

        default:
            return '56.25%';
    }
}
//******************************************
 // Render singolo widget in HTML pubblico
//****************************************** 
function renderWidgetHTML(array $widget): string
{
    $type  = $widget['type'] ?? '';
    $props = $widget['props'] ?? [];
     switch ($type) {
        case 'text':
            $text  = $props['text'] ?? '';
            $align = $props['align'] ?? 'left';
            $color = $props['color'] ?? 'inherit';
            $padding = isset($props['padding']) ? ((int)$props['padding'] . 'px') : '0px';
            $margin = isset($props['margin']) ? ((int)$props['margin'] . 'px') : '0px';
            $customCss = $props['customCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

            return '<div class="widget-text ' . h($customClass) . '" 
                style="text-align:' . h($align) . '; 
                color:' . h($color) . ';
                padding:' . h($padding) . ';
                margin:' . h($margin) . ';
                 ' . h($customCss) . '">'
                . nl2br(h($text))
                . '</div>';

        case 'textarea':
            $text  = $props['text'] ?? '';
            $align = $props['align'] ?? 'left';
            $padding = isset($props['padding']) ? ((int)$props['padding'] . 'px') : '0px';
            $margin = isset($props['margin']) ? ((int)$props['margin'] . 'px') : '0px';
            $color = $props['color'] ?? 'inherit';
            $customCss = $props['customCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

            return '<div class="widget-text ' . h($customClass) . '" 
                        style="text-align:' . h($align) . ';
                        color:' . h($color) . ';
                        padding:' . h($padding) . ';
                        margin:' . h($margin) . ';

                         ' . h($customCss) . '">'
                . nl2br(h($text))
                . '</div>';

        
case 'header':

    $text = $props['text'] ?? '';
    $level = $props['level'] ?? 'h2';
    $align = $props['align'] ?? 'left';
    $color = $props['color'] ?? '#000000';

    $padding = isset($props['padding'])
        ? ((int)$props['padding'] . 'px')
        : '0px';

    $margin = isset($props['margin'])
        ? ((int)$props['margin'] . 'px')
        : '0px';

    $customCss = $props['customCss'] ?? '';
    $customClass = $props['customClass'] ?? '';

    // TAG HTML
    $allowedTags = ['h1', 'h2', 'h3'];

    if (!in_array($level, $allowedTags, true)) {
        $level = 'h2';
    }

    // FONT
    $fontChoice = $props['fontFamily'] ?? 'global-heading';

    if ($fontChoice === 'global-body') {
        $fontFamily = 'var(--font-body)';
    } elseif ($fontChoice === 'global-heading') {
        $fontFamily = 'var(--font-heading)';
    } else {
        $family = preg_replace(
            '/[^a-zA-Z0-9 ,_-]/',
            '',
            (string)$fontChoice
        );

        $fontFamily = "'" . $family . "'";
    }

    // PESO
    $fontWeight = $fontChoice === 'global-body'
        ? 'var(--font-weight-body)'
        : 'var(--font-weight-heading)';

    $weightChoice = (string)($props['fontWeight'] ?? 'global');

    if (in_array($weightChoice, ['400', '600', '700'], true)) {
        $fontWeight = $weightChoice;
    }

    // DIMENSIONE
    $sizeChoice = $props['fontSize'] ?? 'global';

    $allowedSizes = ['h1', 'h2', 'h3', 'body', 'small'];

    $size = in_array($sizeChoice, $allowedSizes, true)
        ? $sizeChoice
        : $level;

    $fontSize = 'var(--font-size-' . $size . ')';

    return '<div class="widget-header ' . h($customClass) . '">'
        . '<' . $level . ' style="
            font-family:' . h($fontFamily) . ';
            font-weight:' . h($fontWeight) . ';
            font-size:' . h($fontSize) . ';
            text-align:' . h($align) . ';
            color:' . h($color) . ';
            padding:' . h($padding) . ';
            margin:' . h($margin) . ';
            ' . h($customCss) . '
        ">'
        . h($text)
        . '</' . $level . '>'
        . '</div>';

        case 'button':
            $text  = $props['text'] ?? 'Bottone';
            $url   = $props['url'] ?? '#';
            $align = $props['align'] ?? 'left';
            $color = $props['color'] ?? 'accent';
            $sfondo = $props['sfondo'] ?? '';
            $bordo = $props['bordo'] ?? 25;
            $padd = $props['padd'] ?? 20;
            $padding = $props['padding'] ?? 20;
            $fontSize = $props['fontSize'] ?? 22;
            $fontWeight = $props['fontWeight'] ?? 600;
            $customCss = $props['customCss'] ?? '';
            $buttonCss = $props['buttonCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

            return '<div class="widget-button ' . h($customClass) . '" 
                            style="text-align:' . h($align) . '; 
                            padding:' . h($padding) . 'px;  
                            ' . h($customCss) . '">
                <a href="' . h($url) . '" style="
                    display:inline-block;
                    width:auto;
                    background-color:' . h($sfondo) . ';
                    border-radius:' . h($bordo) . 'px;
                    padding:' . h($padd) . 'px;
                    text-decoration:none;
                    font-size:' . h($fontSize) . 'px;
                    font-weight:' . h($fontWeight) . ';
                    color:' . h($color) . ';
                    cursor:pointer;
                    ' . h($buttonCss) . '
                ">
                    ' . h($text) . '
                </a>
            </div>';

        case 'image':
            $src = $props['src'] ?? '';
            $alt = $props['alt'] ?? '';
            $align = $props['align'] ?? 'left';
            $height = isset($props['height']) ? ((int)$props['height'] . 'px') : 'auto';
            $padding = isset($props['padding']) ? ((int)$props['padding'] . 'px') : '0px';
            $margin = isset($props['margin']) ? ((int)$props['margin'] . 'px') : '0px';
            $customCss = $props['customCss'] ?? '';
            $imgCss = $props['imgCss'] ?? '';
            $customClass = $props['customClass'] ?? '';
            $lightbox = !empty($props['lightbox']);

                $lightboxClass = $lightbox
                    ? ' gallery-lightbox-trigger'
                    : '';

                $lightboxData = $lightbox
                    ? ' data-src="' . h($src) . '"'
                    : '';

        return '<div class="widget-image ' . h($customClass) . '"
                    style="justify-content:' . h($align) . ';
                    align-items:' . h($align) . ';
                    margin:' . h($margin) . ';
                    padding:' . h($padding) . ';
                    ' . h($customCss) . '">'
            . '<img src="' . h($src) . '"
                ' . $lightboxData . '
                class="' . h(trim($lightboxClass)) . '"
                alt="' . h($alt) . '"
                style="height:' . h($height) . ';
                ' . h($imgCss) . '">'
            . '</div>';

        case 'spacer':
            $height = isset($props['height']) ? ((int)$props['height'] . 'px') : '40px';
            $customCss = $props['customCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

            return '<div class="widget-spacer ' . h($customClass) . '" 
                        style="height:' . h($height) . ';
                        ' . h($customCss) . '">
                    </div>';

        case 'icon':
            $align = $props['align'] ?? 'center';
            $size = $props['size'] ?? 48;
            $color = $props['color'] ?? 'var(--color-primary)';
            $name = $props['name'] ?? 'home';
            $padding = isset($props['padding']) ? ((int)$props['padding'] . 'px') : '0px';
            $margin = isset($props['margin']) ? ((int)$props['margin'] . 'px') : '0px';
            $customCss = $props['customCss'] ?? '';
            $iconCss = $props['iconCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

             return '<div class="widget-icon ' . h($props['customClass'] ?? '') . '" 
                style="display:flex;
                    justify-content:' . h($align) . ';
                    align-items:' . h($align) . ';
                    padding:' . h($padding) . ';
                    margin:' . h($margin) . ';
                    ' . h($customCss) . '">
                <span class="material-symbols-outlined" style="
                    font-size:' . h($size) . 'px!important;
                    color:' . h($color) . ';
                    padding:' . h($padding) . ';
                    margin:' . h($margin) . ';
                    ' . h($iconCss) . '">
                    ' . h($name) . '
                </span>
            </div>';

        case 'video':

            $url = $props['url'] ?? '';
            $aspectRatio = $props['aspectRatio'] ?? '16:9';
            $align = $props['align'] ?? 'center';
            $padding = isset($props['padding']) ? (int)$props['padding'] : 0;
            $margin = isset($props['margin']) ? (int)$props['margin'] : 0;
            $customCss = $props['customCss'] ?? '';
            $videoCss = $props['videoCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

            $videoId = getYoutubeVideoId($url);

            if ($videoId === '') {
                return '';
            }

            $ratioPadding = getVideoAspectRatioPadding($aspectRatio);

            return '
                <div class="widget-video ' . h($customClass) . '" 
                        style="text-align:' . h($align) . ';
                        padding:' . h($padding) . 'px;
                        margin:' . h($margin) . 'px;
                        ' . h($customCss) . ' ">
                    <div style="
                        position:relative;
                        width:100%;
                        max-width:100%;
                        padding-top:' . h($ratioPadding) . ';
                        overflow:hidden;
                        border-radius:8px; ">
                        <iframe
                            src="https://www.youtube.com/embed/' . h($videoId) . '"
                            title="YouTube video player"
                            style="
                                position:absolute;
                                top:0;
                                left:0;
                                width:100%;
                                height:100%;
                                border:0;
                                ' . h($videoCss) . '
                            "
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowfullscreen>
                        </iframe>
                    </div>
                </div>
            ';
        case 'divider':
            $size = $props['size'] ?? 48;
            $color = $props['color'] ?? 'var(--color-primary)';
            $name = $props['name'] ?? 'home';
            $padding = isset($props['padding']) ? ((int)$props['padding'] . 'px') : '0px';
            $margin = isset($props['margin']) ? ((int)$props['margin'] . 'px') : '0px';
            $height = isset($props['height']) ? ((int)$props['height'] . 'px') : '1px';
            $lineaCss = $props['lineaCss'] ?? '';
            $iconaCss = $props['iconaCss'] ?? '';
            $customClass = $props['customClass'] ?? '';

            return '<div class="widget-divider ' . h($customClass) . '" 
                            style="display:flex;
                            justify-content:center;
                            align-items:center;">
                        <div style="flex: 1; height:'. h($height).'; 
                                background:'. h($color).';
                                ' . h($lineaCss) . '">
                        </div>
                        <div>
                            <span class="material-symbols-outlined" 
                                style="font-size:' . h($size) . 'px!important;
                                color:' . h($color) . ';
                                padding:' . h($padding) . ';
                                margin:' . h($margin) . ';
                                ' . h($iconaCss) . '">
                                ' . h($name) . '
                            </span>
                        </div>
                    <div style="flex: 1; 
                            height:'. h($height).'; 
                            background:'. h($color).';
                            ' . h($lineaCss) . '">
                    </div>
            </div>';


case 'separator':

    $width = max(1, min(100, (float)($props['width'] ?? 100)));
    $height = max(1, (float)($props['height'] ?? 2));

    $padding = (float)($props['padding'] ?? 0);
    $margin = (float)($props['margin'] ?? 10);

    // COLORE
$colorMap = [
    'global-text'      => 'var(--color-text)',
    'global-primary'   => 'var(--color-primary)',
    'global-secondary' => 'var(--color-secondary)',
    'global-accent'    => 'var(--color-accent)',
    'global-bg'        => 'var(--color-bg)'
];

    $colorChoice = $props['color'] ?? 'global-text';

if ($colorChoice === 'custom') {
    $customColor = $props['customColor'] ?? '#222222';

    $color = preg_match(
        '/^(#[0-9a-fA-F]{6}|var\(--color-(primary|secondary|accent|text|bg)\))$/',
        $customColor
    )
        ? $customColor
        : '#222222';
} else {
    $color = $colorMap[$colorChoice] ?? 'var(--color-text)';
}

    $customCss = $props['customCss'] ?? '';
    $customClass = $props['customClass'] ?? '';

    return '
        <div class="widget-separator ' . h($customClass) . '"
             style="
                width:100%;
                box-sizing:border-box;
                padding:' . $padding . 'px;
                margin:' . $margin . 'px 0;
                ' . h($customCss) . '
             ">
            <div style="
                width:' . $width . '%;
                height:' . $height . 'px;
                background-color:' . h($color) . ';
                margin:0 auto;
            "></div>
        </div>';


        case 'richtext':

    $html = $props['html'] ?? '';

    $padding = isset($props['padding'])
        ? ((int)$props['padding'] . 'px')
        : '0px';

    $margin = isset($props['margin'])
        ? ((int)$props['margin'] . 'px')
        : '0px';

    $customCss = $props['customCss'] ?? '';
    $customClass = $props['customClass'] ?? '';

    // FONT
    $fontChoice = $props['fontFamily'] ?? 'global-body';

    if ($fontChoice === 'global-heading') {
        $fontFamily = 'var(--font-heading)';
    } elseif ($fontChoice === 'global-body') {
        $fontFamily = 'var(--font-body)';
    } else {
        $fontFamily = "'" .
            str_replace("'", "", $fontChoice) .
            "'";
    }

    // PESO
    $fontWeight = $fontChoice === 'global-heading'
        ? 'var(--font-weight-heading)'
        : 'var(--font-weight-body)';

    $weightChoice = (string)($props['fontWeight'] ?? 'global');

    if (in_array($weightChoice, ['400', '600', '700'], true)) {
        $fontWeight = $weightChoice;
    }

    // DIMENSIONE
    $sizeChoice = $props['fontSize'] ?? 'body';

    $allowedSizes = ['h1', 'h2', 'h3', 'body', 'small'];

    if (!in_array($sizeChoice, $allowedSizes, true)) {
        $sizeChoice = 'body';
    }

    $fontSize = 'var(--font-size-' . $sizeChoice . ')';

    // COLORE TESTO
$colorMap = [
    'global-text'      => 'var(--color-text)',
    'global-primary'   => 'var(--color-primary)',
    'global-secondary' => 'var(--color-secondary)',
    'global-accent'    => 'var(--color-accent)',
    'global-bg'        => 'var(--color-bg)'
];

    $colorChoice = $props['color'] ?? 'global-text';

    error_log(
    'RICHTEXT - color: ' . $colorChoice .
    ' - customColor: ' . ($props['customColor'] ?? 'ASSENTE')
);

    if ($colorChoice === 'custom') {
        $customColor = $props['customColor'] ?? '#222222';

        $color = preg_match('/^#[0-9a-fA-F]{6}$/', $customColor)
            ? $customColor
            : '#222222';
    } else {
        $color = $colorMap[$colorChoice] ?? 'var(--color-text)';
    }
    error_log('RICHTEXT - colore finale: ' . $color);

    return '<div class="widget-richtext ' .
        h($customClass) .
        '" style="
            font-family:' . h($fontFamily) . ';
            font-weight:' . h($fontWeight) . ';
            font-size:' . h($fontSize) . ';
            color:' . h($color) . ';
            padding:' . h($padding) . ';
            margin:' . h($margin) . ';
            ' . h($customCss) . '
        ">' . $html . '</div>';
       
        case 'navbar':
            return renderNavbarWidgetHTML($widget);   
        case 'gallery':
            return renderGalleryWidgetHTML($widget);  
        case 'imageSlide':
            return renderImageSlideWidgetHTML($widget); 
        case 'img-zoom':
            return renderImgZoomWidgetHTML($widget);

           return renderHeroWidgetHTML($widget);
        default:
                return '<div class="widget-unknown">Widget non supportato: ' . h($type) . '</div>';
        }

}
// ------------------------------------------
// Render widget navbar in HTML pubblico
// ------------------------------------------

function renderNavbarWidgetHTML($widget)
{
    $p = $widget['props'] ?? [];

    $align = $p['align'] ?? 'right';
    $gap = intval($p['gap'] ?? 20);
    $orientation = $p['orientation'] ?? 'horizontal';
    $color = $p['color'] ?? '#000000';
    $fontSize = intval($p['fontSize'] ?? 16);
    $padding = intval($p['padding'] ?? 10);
    $customCss = $p['customCss'] ?? '';

    $justify = 'flex-end';

    if ($align === 'left') {
        $justify = 'flex-start';
    }

    if ($align === 'center') {
        $justify = 'center';
    }


    // =================================================
    // SORGENTE DEL MENU
    // =================================================

    $source = $p['source'] ?? 'manual';

    if ($source === 'site') {

    $menuPath = APP_ROOT . '/data/site-menu.json';

    if (file_exists($menuPath)) {

        $json = file_get_contents($menuPath);
        $siteMenu = json_decode($json, true);

        $items = is_array($siteMenu)
            ? $siteMenu
            : [];

    } else {

        $items = [];
    }

} else {

    $items = $p['items'] ?? [];
}

    // =================================================
    // COSTRUISCE ALBERO DEL MENU
    // =================================================

    $buildMenuTree = function($items) {

        $root = [];
        $stack = [];

        foreach ($items as $item) {

            $level = max(
                0,
                intval($item['level'] ?? 0)
            );

            $node = $item;
            $node['children'] = [];

            if ($level === 0) {

                $root[] = $node;

                $index = count($root) - 1;

                $stack[0] = &$root[$index];

                $stack = array_slice($stack, 0, 1);

                unset($node);

                continue;
            }

            if (isset($stack[$level - 1])) {

                $stack[$level - 1]['children'][] = $node;

                $index = count(
                    $stack[$level - 1]['children']
                ) - 1;

                $stack[$level] =
                    &$stack[$level - 1]['children'][$index];

                $stack = array_slice(
                    $stack,
                    0,
                    $level + 1
                );

            } else {

                // Livello non valido:
                // riportiamo la voce alla radice

                $root[] = $node;

                $index = count($root) - 1;

                $stack[0] = &$root[$index];

                $stack = array_slice($stack, 0, 1);
            }

            unset($node);
        }

        return $root;
    };


    $menuTree = $buildMenuTree($items);


    // =================================================
    // RENDER RICORSIVO DEL MENU
    // =================================================

    $renderMenuTree = function($nodes) use (
        &$renderMenuTree,
        $color
    ) {

        $html = '';

        foreach ($nodes as $item) {

            $label = $item['label']
                ?? $item['title']
                ?? 'Voce';

            $type = $item['type'] ?? 'anchor';
            $target = $item['target'] ?? '';

            $href = '#';


            // -----------------------------------------
            // Anchor
            // -----------------------------------------

            if ($type === 'anchor') {

                $href = '#' . ltrim($target, '#');
            }


            // -----------------------------------------
            // Pagina
            // -----------------------------------------

if ($type === 'page') {

    $page = preg_replace(
        '/\.html$/',
        '',
        $target
    );

    $href =
        '/FB-MONOPAGE-NEW/index.php?page=' .
        $page;
}


            // -----------------------------------------
            // Link esterno
            // -----------------------------------------

            if (
                $type === 'external' ||
                $type === 'url'
            ) {

                $href = $target;
            }


            $html .= '
                <li class="navbar-item">

                    <a
                        href="' . h($href) . '"
                        style="color:' . h($color) . ';"
                    >
                        ' . h($label) . '
                    </a>
            ';


            // -----------------------------------------
            // Eventuali figli
            // -----------------------------------------

            if (
                !empty($item['children']) &&
                is_array($item['children'])
            ) {

                $html .= '
                    <ul class="navbar-submenu">
                        ' .
                        $renderMenuTree(
                            $item['children']
                        ) .
                    '
                    </ul>
                ';
            }


            $html .= '
                </li>
            ';
        }

        return $html;
    };


    // =================================================
    // HTML FINALE
    // =================================================

    $links = '
        <ul class="navbar-menu">
            ' .
            $renderMenuTree($menuTree) .
            '
        </ul>
    ';
    $orientationClass =
        $orientation === 'vertical'
            ? 'vertical'
            : 'horizontal';

    return '
        <nav class="widget-navbar ' . h($orientationClass) . '" style="
            display:flex; 
            justify-content:' . h($justify) . ';
            align-items:center;
            gap:' . $gap . 'px;
            padding:' . $padding . 'px;
            font-size:' . $fontSize . 'px;
            ' . $customCss . '
        ">
            ' . $links . '
        </nav>
    ';
}
//------------------------------------------
// Render widget gallery in HTML pubblico
//------------------------------------------
function renderGalleryWidgetHTML($widget)
{ 
    $p = $widget['props'] ?? [];
    $folder = trim($p['folder'] ?? 'portfolio', '/');
     $columns = intval($p['columns'] ?? 3);
     $gap = intval($p['gap'] ?? 16);
     $radius = intval($p['radius'] ?? 8);
     $height = isset($p['height']) ? ((int)$p['height'] . 'px') : 'auto';

    $galleryDir = APP_ROOT . '/assets/galleries/' . $folder;

    $images = [];

    if (is_dir($galleryDir)) {

        $files = scandir($galleryDir);
        sort($files);

        foreach ($files as $file) {

            if ($file === '.' || $file === '..') {
                continue;
            }

            $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));

            if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif'])) {
                $images[] = ASSETS_URL . '/galleries/' . $folder . '/' . $file;
            }
        }
    }

    $html = '';

    foreach ($images as $src) {
        $html .= '
            <div class="widget-gallery-item">
        <img 
            src="' . h($src) . '" 
            data-src="' . h($src) . '" 
            class="gallery-lightbox-trigger"
            style="
                width:100%;
                display:block;
                border-radius:' . $radius . 'px;
                height:' . $height . 'px;
                object-fit:cover;
            ">
    </div>
        ';
    }

    return '
        <div class="widget-gallery" style="
            display:grid;
            grid-template-columns:repeat(' . $columns . ', 1fr);
            gap:' . $gap . 'px;
        ">
            ' . $html . '
        </div>
    ';
}


//------------------------------------------
// Render widget Image Slide nel sito
//------------------------------------------
function renderImageSlideWidgetHTML($widget)
{
    $p = $widget['props'] ?? [];

    $folder = trim($p['folder'] ?? 'portfolio', '/');
    $height = intval($p['height'] ?? 400);
    $interval = intval($p['interval'] ?? 5000);

    /*
     * Compatibilità con booleani veri
     * e vecchi valori salvati come stringhe.
     */
    $showArrows = filter_var(
        $p['showArrows'] ?? true,
        FILTER_VALIDATE_BOOLEAN,
        FILTER_NULL_ON_FAILURE
    );

    $showDots = filter_var(
        $p['showDots'] ?? true,
        FILTER_VALIDATE_BOOLEAN,
        FILTER_NULL_ON_FAILURE
    );

    if ($showArrows === null) {
        $showArrows = true;
    }

    if ($showDots === null) {
        $showDots = true;
    }

    /*
     * Path filesystem:
     * usato da PHP per leggere la cartella.
     */
    $sliderDir = APP_ROOT . '/assets/galleries/' . $folder;

    /*
     * URL pubblici:
     * usati negli attributi src delle immagini.
     */
    $images = [];

    if (is_dir($sliderDir)) {

        $files = scandir($sliderDir);
        sort($files, SORT_NATURAL | SORT_FLAG_CASE);

        foreach ($files as $file) {

            if ($file === '.' || $file === '..') {
                continue;
            }

            $filePath = $sliderDir . '/' . $file;

            if (!is_file($filePath)) {
                continue;
            }

            $ext = strtolower(
                pathinfo($file, PATHINFO_EXTENSION)
            );

            if (
                in_array(
                    $ext,
                    ['jpg', 'jpeg', 'png', 'webp', 'gif'],
                    true
                )
            ) {
                $images[] =
                    ASSETS_URL .
                    '/galleries/' .
                    rawurlencode($folder) .
                    '/' .
                    rawurlencode($file);
            }
        }
    }

    if (!$images) {
        return '
            <div class="widget-slider-empty">
                Nessuna immagine nella cartella:
                ' . h($folder) . '
            </div>
        ';
    }

    $slidesHtml = '';

    foreach ($images as $index => $src) {

        $activeClass = $index === 0
            ? ' active'
            : '';

        $slidesHtml .= '
            <div class="slide' . $activeClass . '">
                <img
                    src="' . h($src) . '"
                    alt=""
                    style="
                        width:100%;
                        height:' . $height . 'px;
                        display:block;
                        object-fit:cover;
                    "
                >
            </div>
        ';
    }

    $arrowsHtml = '';

    if ($showArrows) {
        $arrowsHtml = '
            <button
                type="button"
                class="prev"
                aria-label="Immagine precedente">
                &#10094;
            </button>

            <button
                type="button"
                class="next"
                aria-label="Immagine successiva">
                &#10095;
            </button>
        ';
    }

    $dotsHtml = '';

    if ($showDots) {

        $dotsHtml = '
            <div class="slider-dots">
        ';

        foreach ($images as $index => $_src) {

            $activeClass = $index === 0
                ? ' active'
                : '';

            $dotsHtml .= '
                <button
                    type="button"
                    class="dot' . $activeClass . '"
                    data-slide="' . $index . '"
                    aria-label="Vai all’immagine ' . ($index + 1) . '">
                </button>
            ';
        }

        $dotsHtml .= '</div>';
    }

    return '
        <div
            class="widget-slider"
            data-widget-id="' . h($widget['id'] ?? '') . '"
            data-interval="' . $interval . '"
        >
            <div class="slider-slides">
                ' . $slidesHtml . '
            </div>

            ' . $arrowsHtml . '
            ' . $dotsHtml . '
        </div>
    ';
}
//***********************************
// Render colonna in HTML pubblico
//***********************************     
function renderColumnHTML(array $column): string
{
    $width     = $column['width'] ?? 100;
    $height     = $column['height'] ?? 100;
    $padding   = isset($column['padding']) ? ((int)$column['padding'] . 'px') : '0px';
    $margin    = isset($column['margin']) ? ((int)$column['margin'] . 'px') : '0px';
    $background = $column['background'] ?? ($column['sfondoColor'] ?? 'transparent');

    //=================================
    // Sfondo gradiente colonna
    //=================================
    if (($column['backgroundType'] ?? 'color') === 'gradient') {

        $color1 = $column['gradientColor1'] ?? '#066a0d';
        $color2 = $column['gradientColor2'] ?? '#a1f7b2';

        if (($column['gradientType'] ?? 'linear') === 'radial') {

            $background = "radial-gradient(circle, {$color1}, {$color2})";

        } else {

            $angle = (float)($column['gradientAngle'] ?? 135);

            $background = "linear-gradient({$angle}deg, {$color1}, {$color2})";
        }
    }

    $customCss = $column['customCss'] ?? '';
    $customClass = $column['customClass'] ?? '';

    $widgets = $column['widgets'] ?? [];

    $html = '<div class="page-column" style="
        flex-basis:' . h($width) . '%;
        height:' . h($height) . 'px;
        padding:' . h($padding) . ';
        margin:' . h($margin) . ';
        background:' . h($background) . ';
        ' . h($customCss) . '
    ">';

    foreach ($widgets as $widget) { 
        $html .= renderWidgetHTML($widget);
    }

    $html .= '</div>';

    return $html;
}

/************************************
 * Render sezione in HTML pubblico
 ************************************/
function renderSectionHTML(array $section, bool $allowSlider = true): string
{
    $background = $section['background'] ?? 'transparent';
    $padding    = isset($section['padding']) ? ((int)$section['padding'] . 'px') : '20px';
    $margin     = isset($section['margin']) ? ((int)$section['margin'] . 'px') : '0px';
    $height     = isset($section['height']) ? ((int)$section['height'] . 'px') : 'auto';
    $customCss  = $section['customCss'] ?? '';
    $backgroundImage = $section['backgroundImage'] ?? '';
    $backgroundSection = trim($section['backgroundSection'] ?? '', '/');
    $backgroundGallery = trim($section['backgroundGallery'] ?? '', '/');
    $backgroundType = $section['backgroundType'] ?? 'empty';
    $sliderSections = [];

if (
    $allowSlider &&
    $backgroundType === 'section' &&
    $backgroundSection !== ''
) {

    $sliderDir =
    APP_ROOT .
    '/FB-EDITOR/templates/' .
    $backgroundSection;

    if (is_dir($sliderDir)) {

        $files = scandir($sliderDir);
        sort($files);

        foreach ($files as $file) {

            if (
                $file === '.' ||
                $file === '..'
            ) {
                continue;
            }

            if (
                strtolower(
                    pathinfo($file, PATHINFO_EXTENSION)
                ) !== 'json'
            ) {
                continue;
            }

            $filePath = $sliderDir . '/' . $file;

            $data = json_decode(
                file_get_contents($filePath),
                true
            );

            if (
                is_array($data) &&
                isset($data['section']) &&
                is_array($data['section'])
            ) {

                $sliderSections[] = $data['section'];
            }
        }
    }
}
    $sliderInterval = isset($section['sliderInterval'])
        ? (float)$section['sliderInterval']
        : 5;
    $sliderFade = isset($section['sliderFade'])
        ? (float)$section['sliderFade']
        : 1;
    $overlayColor    = $section['overlayColor'] ?? '#000000';
    $overlayOpacity  = $section['overlayOpacity'] ?? 0.4;
    $columns    = $section['columns'] ?? [];
    $height     = isset($section['height']) ? ((int)$section['height'] . 'px') : 'auto';
    $backgroundPositionY = isset($section['backgroundPositionY']) ? ((int)$section['backgroundPositionY'] . '%') : '50%';
    $anchor = $section['anchor'] ?? '';
    $bgStyle = '';

//=================================
// Sfondo gradiente sezione
//=================================
if ($backgroundType === 'gradient') {

    $color1 = $section['gradientColor1'] ?? '#066a0d';
    $color2 = $section['gradientColor2'] ?? '#a1f7b2';
    $gradientType = $section['gradientType'] ?? 'linear';

    if ($gradientType === 'radial') {

        $gradient = "radial-gradient(circle, {$color1}, {$color2})";

    } else {

        $angle = (float)($section['gradientAngle'] ?? 135);

        $gradient = "linear-gradient({$angle}deg, {$color1}, {$color2})";
    }

    $bgStyle .= 'background-image:' . h($gradient) . ';';
}

$sliderImages = [];

if ($backgroundType === 'gallery' && $backgroundGallery !== '') {

    $sliderDir = APP_ROOT . '/assets/galleries/' . $backgroundGallery;

        if (is_dir($sliderDir)) {

            $files = scandir($sliderDir);
            sort($files);

            foreach ($files as $file) {

                if ($file === '.' || $file === '..') {
                    continue;
                }

                $ext = strtolower(
                    pathinfo($file, PATHINFO_EXTENSION)
                );

                if (in_array($ext, [
                    'jpg',
                    'jpeg',
                    'png',
                    'webp',
                    'gif'
                ])) {
                $sliderImages[] =
                    ASSETS_URL .
                    '/galleries/' .
                    $backgroundGallery .
                    '/' .
                    $file;
                }
            }
        }
    }

    $bgStyle .= "
        position:relative;
        overflow:hidden;
    ";

    if ($backgroundType === 'image' && $backgroundImage) {
        $bgStyle .= "
            background-image:url('" . h($backgroundImage) . "');
            background-size:cover;
            background-position:center " . h($backgroundPositionY) . ";
        ";
    }

    $html = '<section class="page-section" id="' . h($anchor) . '" style="
    background:' . h($background) . ';
    padding:' . h($padding) . ';
    margin:' . h($margin) . ';
    min-height:' . h($height) . ';
    background-position:center ' . h($backgroundPositionY) . ';
    ' . $bgStyle . '
    ' . h($customCss) . '
">';

error_log('ENTRO NEL NUOVO SLIDER JSON');

if (!empty($sliderSections)) {

    $html .= '<div class="section-background-slider" style="
        position:absolute;
        inset:0;
        z-index:0;
        overflow:hidden;
    ">';

    foreach ($sliderSections as $index => $slideSection) {

error_log('RENDERIZZO SLIDE JSON ' . ($index + 1));

        $html .= '
            <div
                class="section-json-slide"
                style="
                    position:absolute;
                    inset:0;
                    opacity:' . ($index === 0 ? '1' : '0') . ';
                    transition:opacity ' . $sliderFade . 's ease;
                "
            >';



        $html .= renderSectionHTML(
            $slideSection,
            false
        );

        $html .= '
            </div>
        ';
    }

    $html .= '</div>';

    $html .= '
    <script>
    (function(){

        const sliders = document.querySelectorAll(
            ".section-background-slider"
        );

        sliders.forEach(function(slider){

            const slides = slider.querySelectorAll(
                ".section-json-slide"
            );

            if (slides.length <= 1) return;

            let current = 0;

            setInterval(function(){

                slides[current].style.opacity = "0";

                current++;

                if (current >= slides.length) {
                    current = 0;
                }

                slides[current].style.opacity = "1";

            }, ' . ($sliderInterval * 1000) . ');

        });

    })();
    </script>
    ';
}

//=================================
// Gallery immagini come sfondo
//=================================
if (
    $backgroundType === 'gallery' &&
    !empty($sliderImages)
) {

    $html .= '<div class="section-gallery-slider" style="
        position:absolute;
        inset:0;
        z-index:0;
        overflow:hidden;
    ">';

    foreach ($sliderImages as $index => $image) {

        $html .= '
            <div
                class="section-gallery-slide"
                style="
                    position:absolute;
                    inset:0;
                    background-image:url(\'' . h($image) . '\');
                    background-size:cover;
                    background-position:center ' . h($backgroundPositionY) . ';
                    background-repeat:no-repeat;
                    opacity:' . ($index === 0 ? '1' : '0') . ';
                    transition:opacity ' . $sliderFade . 's ease;
                "
            ></div>
        ';
    }

    $html .= '</div>';

    $html .= '
    <script>
    (function(){

        const sliders = document.querySelectorAll(
            ".section-gallery-slider"
        );

        sliders.forEach(function(slider){

            const slides = slider.querySelectorAll(
                ".section-gallery-slide"
            );

            if (slides.length <= 1) return;

            let current = 0;

            setInterval(function(){

                slides[current].style.opacity = "0";

                current++;

                if (current >= slides.length) {
                    current = 0;
                }

                slides[current].style.opacity = "1";

            }, ' . ($sliderInterval * 1000) . ');

        });

    })();
    </script>
    ';
}

if ($backgroundType === 'image' && $backgroundImage) {

    $html .= '<div class="section-overlay" style="
        position:absolute;
        inset:0;
        background:' . h($overlayColor) . ';
        opacity:' . h($overlayOpacity) . ';
        pointer-events:none;
        ">
        </div>';
}

    $html .= '<div class="page-columns" style="position:relative;z-index:2;">';
 
    foreach ($columns as $column) {
        $html .= renderColumnHTML($column);
    }

$html .= '</div>';
$html .= '</section>';

return $html;
}
