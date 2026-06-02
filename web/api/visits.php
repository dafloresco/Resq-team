<?php
/* RESQ-TEAM — Contador de visitas
   GET: incrementa una vez por sesión y devuelve el total. */
require __DIR__ . '/config.php';

try {
    session_start();
    $pdo = db();

    // Incrementa solo una vez por sesión de navegador
    if (empty($_SESSION['rt_counted'])) {
        $pdo->exec('UPDATE visits SET count = count + 1 WHERE id = 1');
        $_SESSION['rt_counted'] = true;
    }

    $count = (int) $pdo->query('SELECT count FROM visits WHERE id = 1')->fetchColumn();
    json_out(['count' => $count]);
} catch (Throwable $e) {
    json_out(['error' => 'No se pudo obtener el contador'], 500);
}
