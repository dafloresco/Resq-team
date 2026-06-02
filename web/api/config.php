<?php
/* =====================================================================
   RESQ-TEAM — Configuración del backend (PHP + MySQL)
   ---------------------------------------------------------------------
   1) En hPanel de Hostinger ve a:  Bases de datos > Bases de datos MySQL
   2) Crea una base de datos y un usuario, y anota los datos aquí abajo.
   3) Importa el archivo db.sql desde phpMyAdmin (pestaña Importar).
   ===================================================================== */

define('DB_HOST', 'localhost');                 // En Hostinger casi siempre es 'localhost'
define('DB_NAME', 'TU_BASE_DE_DATOS');          // p. ej. u123456789_resq
define('DB_USER', 'TU_USUARIO');                // p. ej. u123456789_admin
define('DB_PASS', 'TU_CONTRASENA');             // la contraseña que definiste

// Email donde quieres recibir las solicitudes del formulario
define('NOTIFY_EMAIL', 'info@resq-team.com');
// Remitente (mejor un buzón de tu dominio creado en hPanel > Correos)
define('FROM_EMAIL', 'web@resq-team.com');

// Mostrar comentarios al instante (1) o dejarlos pendientes de aprobar (0)
define('COMMENTS_AUTO_APPROVE', 1);

/* --------------------------------------------------------------------- */

function db() {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    }
    return $pdo;
}

function json_out($data, $code = 200) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Devuelve el cuerpo JSON de la petición (o el array $_POST si no es JSON). */
function read_input() {
    $raw = file_get_contents('php://input');
    $json = json_decode($raw, true);
    return is_array($json) ? $json : $_POST;
}
