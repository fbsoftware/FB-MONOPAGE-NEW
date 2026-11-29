<?php

//=================================
// Render Img Zoom nel sito pubblico
//=================================

function renderImgZoomWidgetHTML(array $widget): string
{
    $p = $widget['props'] ?? [];

    $src = $p['src'] ?? '';
    $alt = $p['alt'] ?? '';

    if ($src === '') {
        return '';
    }

    $mode = $p['mode'] ?? 'side';

    if (!in_array($mode, ['side', 'lens', 'inner'], true)) {
        $mode = 'side';
    }

    $zoom = max(1.5, min(5, (float)($p['zoom'] ?? 2.5)));
    $lens = max(60, min(300, (int)($p['lens'] ?? 150)));
    $width = max(10, min(100, (float)($p['width'] ?? 100)));

    $padding = (int)($p['padding'] ?? 0);
    $margin = (int)($p['margin'] ?? 0);

    $customCss = $p['customCss'] ?? '';
    $customClass = $p['customClass'] ?? '';

    return '
        <div class="' . h($customClass) . '"
             style="
                width:100%;
                box-sizing:border-box;
                padding:' . $padding . 'px;
                margin:' . $margin . 'px 0;
                ' . h($customCss) . '">

            <div class="fb-zoom widget-img-zoom"
                 data-mode="' . h($mode) . '"
                 data-zoom="' . $zoom . '"
                 data-lens="' . $lens . '"
                 style="width:' . $width . '%;">

                <div class="fb-zoom-stage">
                    <img src="' . h($src) . '"
                         alt="' . h($alt) . '">
                </div>

            </div>

        </div>
    ';
}