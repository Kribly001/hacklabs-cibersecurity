# Hacklab: Login + OSINT (básico)

Mini laboratorio donde el objetivo es iniciar sesión averiguando usuario y contraseña investigando la propia web (archivos públicos, comentarios, etc.). No hay base de datos; las credenciales son estáticas.

## Requisitos
- Node.js 18+
- Windows PowerShell (o cualquier terminal)

## Ejecutar
1. Instala dependencias:
```
npm install
```
2. Inicia el servidor:
```
npm start
```
3. Abre http://localhost:3000/login

## Objetivo
- Encuentra el usuario y la contraseña explorando:
  - `robots.txt`
  - `humans.txt`
  - `sitemap.xml`
  - `.well-known/security.txt`
  - Comentarios en el HTML del login
  - Consola del navegador (JS)

## Solución (spoiler)
Consulta `SOLUTION.md` si eres facilitador.
