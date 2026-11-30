# Pelusa — calendario de adviento

Calendario visual estático para Netlify. Sin login ni contraseña: el enlace de la web es el secreto.

## Estructura

```
pelusa/
  index.html      UI
  styles.css      Estilos
  app.js          Lógica (fechas Madrid, localStorage, animación)
  prizes.json     ← edita aquí los premios, el año y las fotos
  netlify.toml    Config de deploy
  assets/
    calendar-bg.svg     ← fondo del calendario
    prizes/             ← fotos de cada regalo (opcionales)
      day-01.svg        (ejemplo día 1)
      day-16.svg        (ejemplo día 16)
      ejemplo.svg
```

## Editar premios

Abre `prizes.json`. Cada día tiene `day`, `title`, `detail`, `note` e `image` (opcional).

### Foto del premio

1. Copia tu imagen a `assets/prizes/` (ej. `smash.jpg`).
2. En ese día: `"image": "assets/prizes/smash.jpg"`.
3. Déjalo en `""` si no quieres foto ese día.

### Orden caótico

`meta.layoutOrder` define en qué casilla va cada número (mezclado a propósito). El desbloqueo sigue el día real.

En `meta` también:

- `year` — año de adviento (por defecto `2026`).
- `backgroundImage` — ruta del fondo.
- `debugUnlockAll` — `true` solo para pruebas.

## Cambiar la imagen de fondo

1. Pon tu foto/ilustración en `assets/` (JPG, PNG o SVG).
2. Actualiza `meta.backgroundImage` en `prizes.json`.
3. Ideal: imagen horizontal (~3:2).

Vista previa local: `?roger=1` → **Zona Roger**.

## Probar en local

```bash
npx --yes serve .
# o: python3 -m http.server 5173
```

- Modo demo: `?demo=1`
- Zona Roger: `?roger=1`

## Deploy en Netlify

1. Arrastra la carpeta `pelusa/` a [Netlify Drop](https://app.netlify.com/drop).
2. Con `netlify.toml` no hace falta build (`publish = "."` si despliegas desde `pelusa/`).
3. El enlace es el acceso secreto.

## Progreso

Los días abiertos se guardan en `localStorage` del dispositivo.
