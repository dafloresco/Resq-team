<?php
/* RESQ-TEAM — Comentarios
   GET : lista los comentarios aprobados.
   POST: guarda un nuevo comentario (JSON: name, message, rating, website[honeypot]). */
require __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    $pdo = db();

    if ($method === 'GET') {
        $stmt = $pdo->query(
            'SELECT name, message, rating, created_at
             FROM comments WHERE approved = 1
             ORDER BY created_at DESC LIMIT 100'
        );
        $rows = $stmt->fetchAll();
        foreach ($rows as &$r) {
            $r['name']    = htmlspecialchars($r['name'], ENT_QUOTES, 'UTF-8');
            $r['message'] = htmlspecialchars($r['message'], ENT_QUOTES, 'UTF-8');
            $r['rating']  = $r['rating'] !== null ? (int) $r['rating'] : null;
        }
        json_out(['comments' => $rows]);
    }

    if ($method === 'POST') {
        $data = read_input();

        // Honeypot anti-spam: si viene relleno, lo ignoramos en silencio
        if (!empty($data['website'])) {
            json_out(['ok' => true], 201);
        }

        $name    = trim($data['name'] ?? '');
        $message = trim($data['message'] ?? '');
        $rating  = isset($data['rating']) ? (int) $data['rating'] : null;

        if ($name === '' || $message === '' ||
            mb_strlen($name) > 80 || mb_strlen($message) > 1000) {
            json_out(['error' => 'Revisa tu nombre y comentario.'], 422);
        }
        if ($rating !== null && ($rating < 1 || $rating > 5)) {
            $rating = null;
        }

        $approved = COMMENTS_AUTO_APPROVE ? 1 : 0;
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;

        $stmt = $pdo->prepare(
            'INSERT INTO comments (name, message, rating, approved, ip)
             VALUES (?, ?, ?, ?, ?)'
        );
        $stmt->execute([$name, $message, $rating, $approved, $ip]);

        json_out(['ok' => true, 'approved' => (bool) $approved], 201);
    }

    json_out(['error' => 'Método no permitido'], 405);
} catch (Throwable $e) {
    json_out(['error' => 'Error del servidor'], 500);
}
