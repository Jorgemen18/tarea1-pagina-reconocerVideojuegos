# 🎮 Descubre tu Videojuego

¡Bienvenido al proyecto **Descubre tu Videojuego**! Esta es una aplicación web estática diseñada para simular el reconocimiento de imágenes de videojuegos mediante una interfaz moderna e intuitiva.

## 🚀 Características Principales

* **Interfaz dinámica:** Permite subir imágenes de videojuegos seleccionando el archivo tradicionalmente o arrastrándolo a la zona de carga.
* **Validación estricta:** Verifica en tiempo real que el archivo sea una imagen válida (JPG, PNG, GIF) y que su tamaño no exceda los 5MB antes de procesarlo.
* **Simulación de análisis:** Muestra una previsualización instantánea de la imagen y, tras una pequeña pausa que simula el procesamiento de datos, rellena los paneles con la información del juego.
* **Diseño Responsivo:** Interfaz adaptable, construida con HTML5 y CSS3 puro (sin frameworks externos).

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica.
* **CSS3:** Estilos, uso de variables, y layout.
* **JavaScript (Vanilla):** Manejo del DOM (Document Object Model), validación de archivos y simulación asíncrona.
* **JSON:** Almacenamiento de datos estáticos para la lectura del cliente (`games.json`).

# 💻 Cómo probarlo localmente

Si deseas descargar el código y correrlo en tu propia máquina (requiere Python instalado):

1. Descarga o clona el repositorio.
2. Abre PowerShell en la carpeta raíz del proyecto.
3. Ejecuta un servidor estático rápido con el siguiente comando:
   ```bash
   python -m http.server 8000
