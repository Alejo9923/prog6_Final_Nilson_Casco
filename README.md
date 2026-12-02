# Pokédex Teselia

Aplicación móvil hecha con **Ionic + Angular** para consultar los pokémon de la 5.ª generación (región de Teselia), armar un equipo de seis integrantes y calcular las debilidades y resistencias de cualquier combinación de tipos.

## Funcionalidades

La app se organiza en tres pestañas:

- **Pokedex**: lista de los 156 pokémon de Teselia en tarjetas, con buscador por nombre y filtro por uno o dos tipos. Al tocar una tarjeta se abre el detalle con la imagen, el número, los tipos y la descripción.
- **Equipo**: seis espacios para armar el equipo. En cada espacio se puede elegir un pokémon, ponerle un mote, cambiarlo o quitarlo. El equipo se guarda en el almacenamiento local del dispositivo, así que se conserva al cerrar la app.
- **Tipos**: tiene dos vistas:
  - **Tipos**: se eligen uno o dos tipos defensores y la app muestra cuánto daño reciben de cada tipo atacante (×4, ×2, ×1, ×0.5, ×0.25 o inmune).
  - **Mi equipo**: analiza el equipo guardado: sus debilidades sin compensar, los tipos que no puede golpear con ventaja y una tabla de defensa y cobertura por cada tipo.

## Fuente de datos

Los datos provienen de **[PokéAPI](https://pokeapi.co/)**. A partir de ella se generaron dos archivos JSON que la app lee de forma local, sin depender de la API en tiempo de ejecución:

| Archivo | Contenido |
| --- | --- |
| `src/assets/data/pokedex_gen5.json` | Los 156 pokémon de la 5.ª generación (N.º 494 a 649): número, nombre, tipos y descripción en español, y la URL de su imagen oficial. |
| `src/assets/data/tipos.json` | La tabla de efectividades: para cada tipo atacante, los multiplicadores de daño distintos de 1 contra cada tipo defensor. |

Las imágenes de los pokémon se cargan desde el repositorio de sprites de PokéAPI ([PokeAPI/sprites](https://github.com/PokeAPI/sprites)), por lo que hace falta conexión a internet para verlas.

Las rutas de ambos archivos se configuran en `src/environments/environment.ts`.

## Tecnologías

- [Ionic 9](https://ionicframework.com/) y [Angular 22](https://angular.dev/) (componentes standalone y signals)
- [Capacitor 8](https://capacitorjs.com/) para compilar la app en Android o iOS
- Vitest para pruebas unitarias y Playwright para pruebas e2e

## Descargar la APK

Para instalar la app en un teléfono Android, escanear el código QR o abrir el [enlace de descarga](https://drive.google.com/file/d/1TIhpU12dKNxLK5rVonDUXSnbzeoo-0z-/view?usp=drive_link):

<img src="docs/capturas/qr-apk.png" alt="Código QR para descargar la APK" width="200">

Al ser una APK fuera de Google Play, puede que Android pida permitir la instalación de apps de origen desconocido.

## Cómo ejecutarlo

### Requisitos

- [Node.js](https://nodejs.org/) en su versión LTS actual, con npm
- (Opcional) [Ionic CLI](https://ionicframework.com/docs/cli): `npm install -g @ionic/cli`

### Pasos

1. Clonar el repositorio e instalar las dependencias:

   ```bash
   git clone git@github.com:Alejo9923/prog6_Final_Nilson_Casco.git
   cd prog6_Final_Nilson_Casco
   npm install
   ```

2. Levantar el servidor de desarrollo:

   ```bash
   npm start
   ```

   o, con Ionic CLI instalado:

   ```bash
   ionic serve
   ```

3. Abrir <http://localhost:4200> en el navegador (con `ionic serve` se abre solo, en el puerto 8100). Para verla como en un teléfono, activar el modo de dispositivo móvil de las herramientas de desarrollo del navegador.

### Otros comandos

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Compila la app para producción en la carpeta `www/`. |
| `npm run lint` | Revisa el código con ESLint y Prettier. |
| `npm run test:unit` | Ejecuta las pruebas unitarias. |
| `npm run test:e2e` | Ejecuta las pruebas e2e con Playwright. |

## Flujo de uso

### 1. Explorar la Pokédex

Al abrir la app se muestra la pestaña **Pokedex** con todos los pokémon de Teselia.

![Pantalla Pokedex](docs/capturas/01-pokedex.png)

Se puede buscar por nombre y filtrar por uno o dos tipos:

![Búsqueda y filtros](docs/capturas/02-pokedex-filtros.png)

Al tocar una tarjeta se abre el detalle del pokémon:

![Detalle de un pokémon](docs/capturas/03-pokedex-detalle.png)

### 2. Armar el equipo

En la pestaña **Equipo** hay seis espacios. Al tocar uno vacío se abre un buscador para elegir el pokémon:

![Equipo vacío](docs/capturas/04-equipo-vacio.png)

![Elegir un pokémon](docs/capturas/05-equipo-selector.png)

Al tocar un espacio ocupado aparecen las opciones para ponerle un mote, cambiar el pokémon o quitarlo del equipo:

![Opciones de un integrante](docs/capturas/06-equipo-opciones.png)

![Equipo completo](docs/capturas/07-equipo-completo.png)

### 3. Consultar la efectividad de los tipos

En la pestaña **Tipos** se eligen uno o dos tipos y la app muestra cuánto daño reciben de cada tipo atacante:

![Pantalla Tipos](docs/capturas/08-tipos.png)

### 4. Analizar el equipo

En la misma pestaña **Tipos**, la vista **Mi equipo** analiza el equipo armado en la pestaña **Equipo**. Arriba se muestra un resumen:

- **Debilidades sin compensar**: tipos atacantes frente a los que el equipo tiene más integrantes débiles que integrantes que los resisten o son inmunes.
- **Tipos sin cobertura**: tipos defensores contra los que ningún integrante tiene un tipo propio súper efectivo.

Debajo, la tabla **Defensa y cobertura** muestra, para cada tipo, una marca por integrante del equipo:

- **Defensa**: en rojo, los pokémon débiles a ese tipo; en azul, los que lo resisten o son inmunes.
- **Cobertura**: en azul, los pokémon con un tipo propio súper efectivo contra ese tipo.

![Análisis del equipo](docs/capturas/09-analisis-equipo.png)

## Estructura del proyecto

```
src/
├── app/
│   ├── tabs/       # Barra de pestañas y rutas
│   ├── pokedex/    # Pantalla Pokedex
│   ├── equipo/     # Pantalla Equipo
│   ├── tipos/      # Pantalla Tipos (efectividad y análisis del equipo)
│   ├── models/     # Interfaces de los datos (Pokemon, Tipo, MiembroEquipo)
│   ├── services/   # Lectura de los JSON y guardado del equipo
│   └── utils/      # Colores por tipo, cálculo de efectividad y normalización de texto
├── assets/data/    # JSON generados a partir de PokéAPI
└── environments/   # Rutas de los archivos de datos
```

## Autor

Nilson Casco
