<?php
require_once 'stats.php';

$ref = $_SERVER['HTTP_REFERER'] ?? 'Directo';
$ua = $_SERVER['HTTP_USER_AGENT'];
$ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'];

stats(
    $ip,
    $ref,
    $ua,
    gethostbyaddr($ip)
);
$content = "Web Software Developer, Software Development Technician";
$content .= "Full Stack. PHP/JavaScript. Native Spanish and Intermediate English.";
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="<?php // echo $content; 
                                        ?>">
    <title>Luciano Campos Kriegl - Software developer</title>

    <!-- Favicon links -->
    <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="shortcut icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <link rel="stylesheet" href="style.css" type="text/css">
    <script src="es.js"></script>
</head>

<body onkeyup="keypressing(event);">
    <div id="x">
        <div class="option" onclick="executeFromSelect('cv');">Mostrar CV</div>
        <div class="option" onclick="executeFromSelect('printable');">
            Descargar CV imprimible
        </div>
        <div class="option" onclick="executeFromSelect('projects');">
            Mis proyectos personales
        </div>
        <div class="option" onclick="executeFromSelect('github');">
            Mis repositorios de Github
        </div>
        <div class="option" onclick="executeFromSelect('contact');">
            ¡Contáctame!
        </div>
        <div class="option" onclick="executeFromSelect('quotes');">
            Leer una cita inspiradora
        </div>
        <div class="option" onclick="executeFromSelect('help');">
            Mostrar ayuda del terminal
        </div>
        <div class="option" onclick="exitTerminal()">
            Exit
        </div>
    </div>
    <div class="terminal" id="terminal">
        <pre style="margin: 0 auto; width: 60%; min-width: 50em;">


    888                        d8b                                                       Desarrollador de Software
    888                        Y8P              
    888
    888      888  888  .d8888b 888  8888b.  88888b.   .d88b.                           (Presiona 'h' o 'help' para
    888      888  888 d88P"    888     "88b 888 "88b d88""88b                        ver los comandos disponibles)
    888      888  888 888      888 .d888888 888  888 888  888
    888      Y88b 888 Y88b.    888 888  888 888  888 Y88..88P           
    88888888  "Y88888  "Y8888P 888 "Y888888 888  888  "Y88P"

    .d8888b.                                                         888    d8P          d8b                   888
    d88P  Y88b                                                       888   d8P           Y8P                   888
    888    888                                                       888  d8P                                  888
    888         8888b.  88888b.d88b.  88888b.   .d88b.  .d8888b      888d88K     888d888 888  .d88b.   .d88b.  888
    888            "88b 888 "888 "88b 888 "88b d88""88b 88K          8888888b    888P"   888 d8P  Y8b d88P"88b 888
    888    888 .d888888 888  888  888 888  888 888  888 "Y8888b.     888  Y88b   888     888 88888888 888  888 888
    Y88b  d88P 888  888 888  888  888 888 d88P Y88..88P      X88     888   Y88b  888     888 Y8b.     Y88b 888 888
     "Y8888P"  "Y888888 888  888  888 88888P"   "Y88P"   88888P'     888    Y88b 888     888  "Y8888   "Y88888 888
                                      888                                                                  888
                                      888                                                             Y8b d88P
                                      888                                                              "Y88P"
    </pre>
        <p class="hl center">
            <a href="index.php" onclick="event.stopPropagation();">English Version</a>
        </p>
        <p class="commandLine"><span class="prompt">visitor@lucianock:~</span>
            <noscript>
                <span class="hl">(This site requires javascript - won't work)</span>
            </noscript>
            <span class="command">
                <span id="currentCommand"></span><span class="cursor">_</span>
            </span>
        </p>
    </div>
    <div id="contact">
        <a href="index.php" id="language">
            <strong>EN</strong>
        </a>
        <a href="https://www.linkedin.com/in/lucianock/">
            <img src="linkedin.png" alt="LinkedIn Logo">
        </a>

        <a href="https://github.com/lucianock">
            <img src="github.png" alt="GitHub Logo">
        </a>
    </div>
</body>

</html>