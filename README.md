# Portafolio Personal - Marcos Nicolás Castro

## Descripción del Proyecto

Este es un portafolio web personal profesional desarrollado como proyecto parcial para la materia Programacion III.

El objetivo principal fue crear una experiencia de usuario moderna, legible y totalmente **adaptativa** (Diseño responsivo), utilizando las mejores prácticas de **HTML y CSS**. El diseño se centró en la simplicidad y la navegación fluida para exponer mi experiencia, educación y habilidades de manera clara.

## Características Principales y Soluciones Técnicas

Aquí se destacan las decisiones de código clave implementadas:

### 1. Arquitectura CSS

* **Variables CSS (`:root`):** Uso de variables para gestionar la paleta de colores (`--color-primario`, `--color-fondo`, etc.) y dimensiones (`--max-width-contenedor`), facilitando el mantenimiento y la posible implementación de un *Dark Mode*.
* **Modularidad de Estilos:** Se agruparon estilos base para componentes repetitivos (ej. Tarjetas de Cursos y Títulos), aplicando el principio **DRY (Don't Repeat Yourself)**.
* **CSS Grid y Flexbox:** Uso estratégico de:
    * **Flexbox:** Para *layouts* de una dimensión (Header, Footer, Sección Home y Experiencia).
    * **CSS Grid:** Para *layouts* de dos dimensiones (Secciones Cursos y Títulos), asegurando que las tarjetas se adapten perfectamente con `repeat(auto-fit, minmax(Xpx, 1fr))`.

### 2. Diseño Responsivo (Media Queries)

El diseño está optimizado para todos los dispositivos, con soluciones específicas en los *breakpoints*:

| Sección | Solución Técnica en Móvil (`@media (max-width: 768px)`) |
| :--- | :--- |
| **Header** | La navegación pasa a ser un menú **"hamburguesa"** (`display: none` / `fixed`) con enlaces a pantalla completa. |
| **Home / Sobre Mí** | Se cambia `display: flex` a **`flex-direction: column`** para apilar las columnas de texto y foto verticalmente. |
| **Experiencia (Timeline)** | El diseño de dos columnas se apila. Se ajustó el **`padding-left`** del ítem y el **`left`** del pseudo-elemento `::before` para mantener el nodo (círculo) alineado a la izquierda. |
| **Footer Fijo** | Se cambió de `height: 50px` a **`height: auto`** para permitir el apilamiento del contenido. El **`margin-bottom` del `body`** fue ajustado en la *media query* para evitar la superposición con el contenido de la última sección. |

### 3. Componentes Específicos

* **Timeline (Sección Experiencia):** Implementado con una combinación de `position: relative` en el contenedor y pseudo-elementos (`::before`) con `position: absolute` para dibujar la línea vertical y los nodos.
* **Enlaces de Contacto:** Se incluye un enlace para ver/descargar el CV (`<a href="assets/curriculum.pdf" download>`) facilitando el acceso al documento.

* **Formulario de Contacto Funcional (Formspree):** El envío de mensajes en la sección Contacto se gestiona mediante el servicio **Formspree.io**, lo que permite una funcionalidad completa sin necesidad de implementar código del lado del servidor, enfocando el desarrollo en el Frontend (HTML/CSS).

## Cómo Ejecutar el Proyecto

No se requiere ningún paso de instalación o dependencia.

1.  Descarga o clona el repositorio.
2.  Abre el archivo **`index.html`** directamente en tu navegador web.

## Estructura del Proyecto
```
|-- index.html # Estructura principal del portafolio. 
|-- README.md # Este archivo de documentación. 
|-- assets/ 
| |-- docs
| | |-- CV-Castro-Porfolio.pdf # Archivo del CV para descarga. 
| |-- icons
| | |-- [favicon] # Archivos del favicon (.ico, .png).
| |-- img
| | |-- [imagenes] # Imágenes de perfil, logos de cursos, etc. 
|-- scripts
| |-- main.js # Archivo javaScript para la funcionalidades.
|-- styles
| |-- main.css # Contiene el 100% de los estilos y media queries. 
```

## Enlace de Demostración

Puedes ver el portafolio en línea aquí: https://mncrmn2009.github.io/Portfolio/

---
*Desarrollado por: Marcos Nicolás Castro - https://github.com/mncrmn2009*
