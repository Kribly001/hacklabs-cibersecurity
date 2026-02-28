# SOLUCIÓN (solo facilitador)

- `public/humans.txt` expone `Usuario: neo` y sugiere "¿recuerdas la cuchara?".
- En `src/views/login.ejs` hay un comentario Base64: `cGFzc3dvcmQ6IHRoZXJlaXNub3Nwb29uIQ==` -> `password: thereisnospoon!`.
- `public/js/hints.js` escribe en consola una pista adicional via `console.debug`.
- `public/robots.txt` menciona `humans.txt` y el comentario HTML.
- Con `neo` / `thereisnospoon!` el login permite acceder a `/flag` y ver `FLAG{login_osint_basico_2025}`.
