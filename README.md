# Dark Souls Boss Challenge

Aplicación web interactiva desarrollada con **Vite, JavaScript, HTML5 y CSS3**, en la que el jugador debe identificar a qué videojuego de la saga Souls pertenece cada jefe mediante un sistema de **Drag & Drop**.

El objetivo es poner a prueba los conocimientos sobre la saga, identificando correctamente a los jefes y gestionando un número limitado de vidas.

## Características

- **Selección aleatoria de videojuegos:** genera una partida seleccionando uno de los cinco videojuegos disponibles.
- **Generación de jefes:** muestra cartas de jefes aleatorios que el jugador puede arrastrar.
- **Drag & Drop:** permite arrastrar las cartas de los jefes hasta los espacios correspondientes.
- **Sistema de vidas:** el jugador comienza con tres vidas y pierde una por cada respuesta incorrecta.
- **Validación de respuestas:** comprueba automáticamente si el jefe pertenece al videojuego seleccionado.
- **Indicadores visuales:** las respuestas correctas se marcan en verde y las incorrectas en rojo.
- **Control de partida:** bloquea las cartas cuando se agotan las vidas o se completa el desafío.
- **Reinicio de partida:** permite generar un nuevo videojuego y comenzar otra ronda.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la aplicación |
| CSS3 | Estilos y diseño visual |
| JavaScript | Lógica del juego y manipulación del DOM |
| Vite | Entorno de desarrollo |
| Bootstrap 5 | Componentes y estilos |
| Underscore.js | Aleatorización de las cartas |
| HTML5 Drag & Drop API | Funcionalidad de arrastrar y soltar |

## Funcionamiento

1. Pulsa **Generar juego** para seleccionar aleatoriamente un videojuego.
2. Aparecerá la portada del videojuego seleccionado junto a tres espacios vacíos.
3. Pulsa **Generar boss/jefe** para crear cartas con diferentes jefes.
4. Arrastra cada carta hasta uno de los espacios disponibles.
5. Si el jefe pertenece al videojuego seleccionado, la respuesta será correcta.
6. Si no pertenece, perderás una vida.

El objetivo es conseguir colocar correctamente los tres jefes antes de perder las tres vidas disponibles.

## Estructura del proyecto

```text
JuegoSouls/
│
├── assets/
│   ├── jefes/
│   ├── juegos/
│   ├── vidas/
│   └── js/
│       └── juego.js
│
├── style/
│   └── estilos.css
│
└── index.html
```

## Instalación y ejecución

Clona el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Accede al directorio:

```bash
cd JuegoSouls
```

Instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo de Vite:

```bash
npm run dev
```

Abre la dirección local que proporciona Vite en el navegador.

## Objetivo del proyecto

Este proyecto tiene como finalidad practicar y reforzar conocimientos de JavaScript, especialmente la manipulación dinámica del DOM, la gestión de eventos, la generación aleatoria de elementos y la implementación de la API Drag & Drop de HTML5.

También permite trabajar con la organización del código y la interacción del usuario en una aplicación web.

---

**Desarrollado como proyecto de aprendizaje de Desarrollo de Aplicaciones Web (DAW).**
