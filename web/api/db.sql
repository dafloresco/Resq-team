-- =====================================================================
-- RESQ-TEAM — Esquema de base de datos
-- Importa este archivo desde phpMyAdmin (hPanel > Bases de datos > phpMyAdmin > Importar)
-- =====================================================================

SET NAMES utf8mb4;

-- Contador de visitas (una sola fila) -------------------------------
CREATE TABLE IF NOT EXISTS visits (
  id     TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  count  INT UNSIGNED     NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO visits (id, count) VALUES (1, 0)
  ON DUPLICATE KEY UPDATE id = id;

-- Comentarios / opiniones de visitantes -----------------------------
CREATE TABLE IF NOT EXISTS comments (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(80)  NOT NULL,
  message    TEXT         NOT NULL,
  rating     TINYINT UNSIGNED NULL,
  approved   TINYINT(1)   NOT NULL DEFAULT 1,
  ip         VARCHAR(45)  NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (approved, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Solicitudes del formulario de contacto ----------------------------
CREATE TABLE IF NOT EXISTS submissions (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,
  email      VARCHAR(160) NOT NULL,
  phone      VARCHAR(40)  NULL,
  message    TEXT         NOT NULL,
  ip         VARCHAR(45)  NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
