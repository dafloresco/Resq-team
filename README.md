# RESQ-TEAM — Sitio web

Sitio web de **RESQ-TEAM**, equipo profesional de rescate y respuesta a emergencias
(Lima, Perú). *"Corremos hacia el peligro para que otros regresen a salvo."*

## 👀 Ver el sitio en local (para revisión del cliente)

Necesitas [Node.js](https://nodejs.org) instalado. En la carpeta del proyecto:

```bash
npx serve web
```

Luego abre en el navegador la dirección que aparece (normalmente
`http://localhost:3000`).

> En local, el formulario, el contador de visitas y los comentarios funcionan en
> **modo demostración** (guardan datos en el navegador). En producción usan la
> base de datos real (PHP + MySQL). No afecta a la revisión visual.

## ✨ Qué incluye

- **Hero** con video de fondo y llamados a la acción.
- **Operaciones** (servicios) con fotos reales.
- **Carrusel / reel** con pies de foto.
- **Misión y compromiso**.
- **Galería** de operaciones con visor ampliable (lightbox).
- **Historias de Instagram** (`@resq_team4`) en visor vertical.
- **Por qué elegirnos**, **Alianzas** (Security Tech, Amkus + video demo).
- **Opiniones** con valoración por estrellas.
- **FAQ**, **contador de visitas**, **formulario de contacto**.
- Botón flotante de **WhatsApp**, redes sociales, diseño **responsive** y SEO.

## 📁 Estructura

```
.
├── web/                  ← el sitio web (esto es lo que se publica)
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── favicon.svg
│   ├── assets/           ← fotos y videos reales
│   ├── api/              ← backend PHP + MySQL (formulario, visitas, comentarios)
│   ├── SETUP-HOSTINGER.md← guía de publicación
│   └── seleccionar-fotos.html ← herramienta interna para elegir fotos
└── README.md
```

## 🚀 Publicación

El sitio está pensado para **Hostinger** (PHP + MySQL). Los pasos detallados están
en [`web/SETUP-HOSTINGER.md`](web/SETUP-HOSTINGER.md).

## 📞 Contacto

Lima, Perú · +51 993 118 532 · info@resq-team.com · [@resq_team4](https://www.instagram.com/resq_team4/)
