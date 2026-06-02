# Guía de publicación en Hostinger — RESQ-TEAM

Esta web es **estática (HTML/CSS/JS)** + un pequeño **backend PHP/MySQL** para el
formulario, el contador de visitas y los comentarios. Hostinger soporta PHP y MySQL
de serie en sus planes de hosting compartido, así que no necesitas nada extra.

---

## 1) Crear la base de datos MySQL

1. Entra en **hPanel** → **Bases de datos** → **Bases de datos MySQL**.
2. Crea una base de datos nueva (anota el **nombre**).
3. Crea un **usuario** y **contraseña**, y asígnalo a esa base de datos.
4. Guarda estos 4 datos: **host** (normalmente `localhost`), **nombre BD**, **usuario**, **contraseña**.

## 2) Importar las tablas

1. En hPanel abre **phpMyAdmin** y selecciona tu base de datos.
2. Pestaña **Importar** → sube el archivo `api/db.sql` → **Continuar**.
3. Deberían crearse 3 tablas: `visits`, `comments`, `submissions`.

## 3) Configurar las credenciales

Abre `api/config.php` y rellena con tus datos del paso 1:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'u123456789_resq');     // tu nombre de BD
define('DB_USER', 'u123456789_admin');    // tu usuario
define('DB_PASS', 'tu_contraseña');       // tu contraseña
define('NOTIFY_EMAIL', 'info@resq-team.com');
```

## 4) Subir los archivos

1. hPanel → **Administrador de archivos** (o por FTP).
2. Sube **todo el contenido de la carpeta `web/`** dentro de `public_html/`.
   - Debe quedar así:
     ```
     public_html/
     ├── index.html
     ├── styles.css
     ├── script.js
     ├── favicon.svg
     ├── assets/        (tus fotos y videos)
     └── api/
         ├── config.php
         ├── contact.php
         ├── visits.php
         └── comments.php
     ```
   - ⚠️ Sube el **contenido** de `web/`, no la carpeta `web` en sí.
   - El archivo `db.sql` ya no hace falta en el servidor (puedes borrarlo tras importarlo).

## 5) Probar

- Abre `https://resq-team.com/` → el **contador de visitas** debe mostrar un número.
- Envía el **formulario** → revisa que llegue el email y que aparezca en la tabla `submissions`.
- Publica un **comentario** → debe aparecer en la lista y guardarse en la tabla `comments`.

---

## Notas

- **Emails:** lo más fiable en Hostinger es crear un buzón en hPanel → **Correos**
  (p. ej. `web@resq-team.com`) y usarlo como remitente (`FROM_EMAIL` en `config.php`).
  Si los emails no llegan, revisa la carpeta de spam o usa SMTP.
- **Moderar comentarios:** en `config.php` pon `COMMENTS_AUTO_APPROVE` a `0`.
  Los comentarios quedarán ocultos hasta que pongas `approved = 1` en phpMyAdmin.
- **Ver solicitudes del formulario:** en phpMyAdmin, tabla `submissions`.
- **Seguridad:** las consultas usan *prepared statements* (PDO) y hay un *honeypot*
  anti-spam en los formularios.
