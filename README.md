# Visor 360° con Hotspots Interactivos (Three.js)

Este proyecto es un **visor de panoramas 360°** desarrollado con
**Three.js**, que permite: - Visualizar una escena panorámica HDR. -
Crear **hotspots interactivos** sobre edificios u objetos. - Detectar
**hover y clic** con raycasting. - Abrir **modales informativos** al
hacer clic en zonas específicas. - Usar **polígonos personalizados
(ShapeGeometry)** para mapear áreas reales dentro de la escena.

El proyecto está pensado como base para crear: - Tours virtuales -
Visores inmobiliarios - Mapas interactivos - Experiencias WebGL en 360°

------------------------------------------------------------------------

# Demo

Ejemplo publicado:

    https://3demo.beskar.mx

------------------------------------------------------------------------

# Tecnologías usadas

-   **Three.js**
-   **WebGL**
-   **Vite**
-   **CSS2DRenderer**
-   **Raycasting**
-   **HDR Environment Maps**

------------------------------------------------------------------------

# Características

✔ Visor panorámico 360°\
✔ Hotspots con forma personalizada\
✔ Hover interactivo\
✔ Apertura de modales\
✔ Etiquetas flotantes en 3D\
✔ Compatible con Safari, Chrome y Firefox

------------------------------------------------------------------------

# Estructura del proyecto

    project
    │
    ├─ public
    │   └─ assets
    │        └─ studio.hdr
    │
    ├─ src
    │   └─ main.js
    │
    ├─ index.html
    └─ package.json

------------------------------------------------------------------------

# Instalación

Clona el repositorio:

``` bash
git clone https://github.com/tu-usuario/tu-repo.git
```

Instala dependencias:

``` bash
npm install
```

Ejecuta el servidor de desarrollo:

``` bash
npm run dev
```

------------------------------------------------------------------------

# Build para producción

Para generar la versión optimizada:

``` bash
npm run build
```

Esto creará la carpeta:

    dist

El contenido de esa carpeta es el que se debe subir al hosting.

------------------------------------------------------------------------

# Cómo crear un hotspot

Ejemplo:

``` javascript
createHotspot({
  points: [
    [-4,-2],
    [-4,2.6],
    [6.2,14],
    [13,11],
    [11.5,-3],
    [5.5,-3.4]
  ],
  position: { x: 11.5, y: 1.7, z: -5.6 },
  rotation: { x: -0.05, y: -0.82, z: 0 },
  modalId: "modal",
  labelText: "Edificio"
})
```

### Explicación

**points**\
Define el polígono que representa la zona interactiva.

**position**\
Posición del hotspot en el mundo 3D.

**rotation**\
Rotación del hotspot para alinearlo con la escena.

**modalId**\
ID del modal HTML que se abrirá al hacer clic.

**labelText**\
Texto que aparecerá flotando sobre el hotspot.

------------------------------------------------------------------------

# Cómo ajustar hotspots

Para alinear correctamente un hotspot con un edificio:

1.  Aumenta temporalmente la opacidad:

``` javascript
opacity: 0.4
```

2.  Ajusta:

```{=html}
<!-- -->
```
    position
    rotation
    points

3.  Cuando quede bien:

```{=html}
<!-- -->
```
    opacity: 0.15

o incluso

    opacity: 0

para hacerlo invisible pero interactivo.

------------------------------------------------------------------------

# Compatibilidad

Probado en:

-   Chrome
-   Firefox
-   Safari
-   Edge

------------------------------------------------------------------------

# Mejoras futuras

-   Editor visual para dibujar hotspots
-   Guardar hotspots en JSON
-   Cambio entre panoramas
-   Navegación entre habitaciones
-   Animaciones de hotspots

------------------------------------------------------------------------

# Licencia

MIT License

------------------------------------------------------------------------

# Autor

Proyecto desarrollado para experimentación con **WebGL y tours 360°
interactivos** usando Three.js.
