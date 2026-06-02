<?php
/* RESQ-TEAM — Formulario de contacto
   POST (JSON o form): nombre/name, email, telefono/phone, mensaje/message, website[honeypot].
   Guarda la solicitud en la base de datos y envía un email de aviso. */
require __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_out(['error' => 'Método no permitido'], 405);
}

try {
    $data = read_input();

    // Honeypot anti-spam
    if (!empty($data['website'])) {
        json_out(['ok' => true], 201);
    }

    $name    = trim($data['nombre']   ?? $data['name']    ?? '');
    $email   = trim($data['email']    ?? '');
    $phone   = trim($data['telefono'] ?? $data['phone']   ?? '');
    $message = trim($data['mensaje']  ?? $data['message'] ?? '');

    if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_out(['error' => 'Revisa los campos obligatorios e introduce un email válido.'], 422);
    }

    $ip = $_SERVER['REMOTE_ADDR'] ?? null;

    $pdo  = db();
    $stmt = $pdo->prepare(
        'INSERT INTO submissions (name, email, phone, message, ip)
         VALUES (?, ?, ?, ?, ?)'
    );
    $stmt->execute([$name, $email, $phone, $message, $ip]);

    // Aviso por email (no bloquea la respuesta si el servidor de correo falla)
    $subject = 'Nueva solicitud de servicio - ' . $name;
    $body    = "Has recibido una nueva solicitud desde la web:\n\n"
             . "Nombre:   $name\n"
             . "Email:    $email\n"
             . "Teléfono: $phone\n\n"
             . "Mensaje:\n$message\n";
    $headers = 'From: ' . FROM_EMAIL . "\r\n"
             . 'Reply-To: ' . $email . "\r\n"
             . 'Content-Type: text/plain; charset=utf-8' . "\r\n";
    @mail(NOTIFY_EMAIL, $subject, $body, $headers);

    json_out(['ok' => true], 201);
} catch (Throwable $e) {
    json_out(['error' => 'No se pudo enviar. Inténtalo de nuevo más tarde.'], 500);
}
