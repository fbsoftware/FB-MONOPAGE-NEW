<?php
require_once dirname(__DIR__) . '/FB-EDITOR/config/app.php';
?>
<!DOCTYPE html>
<html lang="it">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>FB Admin</title>

    <link rel="stylesheet"
          href="<?= APP_URL ?>/FB-ADMIN/assets/css/admin.css">

    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet">
    <link rel="stylesheet"
        href="<?= APP_URL ?>/FB-ADMIN/assets/css/enumerati.css">
</head>

<body>

<div class="admin-layout">

    <!-- SIDEBAR -->
    <aside class="admin-sidebar">

        <div class="admin-logo">
            FB-ADMIN
        </div>

        <nav class="admin-menu">

<!-- dashboard -------------------------------------------------->
            <a href="#" class="admin-menu-item active" data-view="dashboard">

                <span class="material-symbols-outlined">
                    dashboard
                </span>

                Bacheca

            </a>

<!-- media -------------------------------------------------->
<a href="#" class="admin-menu-item" data-view="media">
    <span class="material-symbols-outlined">
        perm_media
    </span>
    Media
</a>
<!-- enumerati -------------------------------------------- -->
            <a href="#" class="admin-menu-item" data-view="enumerati">
                <span class="material-symbols-outlined">
                    list_alt
                </span>
                Enumerati
            </a>
<!-- pages -------------------------------------------------->
<a href="#" class="admin-menu-item" data-view="pages">

    <span class="material-symbols-outlined">
        description
    </span>

    Pagine

</a>
<!-- global -------------------------------------------------->
<a href="#" class="admin-menu-item" data-view="global">

    <span class="material-symbols-outlined">
        language
    </span>

    Globali

</a>
<!-- templates -------------------------------------------------->
<a href="#" class="admin-menu-item" data-view="templates">
                <span class="material-symbols-outlined">
                    dashboard_customize
                </span>

                Templates

            </a>

<!-- slides -------------------------------------------------->
<a href="#" class="admin-menu-item" data-view="slides">

    <span class="material-symbols-outlined">
        view_carousel
    </span>

    Slides

</a>
<!--   appearance -------------------------------------------------->
            <div class="admin-menu-group">

                <div class="admin-menu-item">

                    <span class="material-symbols-outlined">
                        palette
                    </span>

                    Aspetto

                </div>

            <a href="#" class="admin-submenu-item" data-view="menu">
                Menu
            </a>

            </div>


<!-- settings -------------------------------------------------- -->
            <a href="#" class="admin-menu-item" data-view="configuration">

                <span class="material-symbols-outlined">
                    settings
                </span>

                Configurazione

            </a>


        </nav>

    </aside>


<!-- CONTENUTO -->
<main class="admin-content" id="admin-content">

    <?php require __DIR__ . '/views/dashboard.php'; ?>

</main>

</div>
<script> window.APP_URL = <?= json_encode(APP_URL) ?>;</script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/admin.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/pages.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/global.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/templates.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/slides.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/configuration.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/menu.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/media.js"></script>
<script src="<?= APP_URL ?>/FB-ADMIN/assets/js/enumerati.js"></script>

</body>
</html>