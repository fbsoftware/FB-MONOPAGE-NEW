<?php

require_once dirname(__DIR__, 2) . '/FB-EDITOR/config/app.php';

$siteConfigFile = dirname(__DIR__, 2) .
    '/FB-EDITOR/editor/site-config.json';

$siteConfig = [];

if (is_file($siteConfigFile)) {
    $siteConfig = json_decode(
        file_get_contents($siteConfigFile),
        true
    ) ?: [];
}

$softwareVersion = $siteConfig['software']['version'] ?? 'N/D';

?>

<h1>Bacheca</h1>

<p>Benvenuto in FB-ADMIN.</p>

<img
    src="<?= APP_URL ?>/FB-ADMIN/assets/images/logo.png"
    alt="logo"
    class="admin-logo-image"
>

<p class="admin-software-version">
    FB-EDITOR — Versione
    <strong><?= htmlspecialchars($softwareVersion, ENT_QUOTES, 'UTF-8') ?></strong>
</p>