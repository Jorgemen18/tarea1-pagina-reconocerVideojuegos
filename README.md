Proyecto: Página estática "Descubre tu videojuego"

Archivos creados:
- index.html : Interfaz principal
- css/styles.css : Estilos
- js/app.js : Lógica de subida, preview y rellenado de paneles con datos estáticos
- data/games.json : Fuente de datos estáticos
- assets/placeholder.svg : Imagen por defecto

Cómo probar (PowerShell en Windows):

1) Abrir PowerShell en la carpeta del proyecto (donde está `index.html`).
2) Ejecutar servidor estático rápido con Python:

```pwsh
python -m http.server 8000
```

3) Abrir en el navegador: http://localhost:8000

Descripción rápida:
- La página permite subir una imagen por input o arrastrando y soltando.
- Se valida tipo (JPG/PNG/GIF) y tamaño (<= 5MB).
- Se previsualiza la imagen y, tras una pequeña pausa simulada, se rellenan los paneles con información estática (por defecto "Mega Man 2").
- No hay backend ni base de datos; todo funciona en el cliente y con el archivo estático `data/games.json`.

Siguientes pasos opcionales que puedo hacer ahora:
- Añadir más registros a `data/games.json` y mejorar heurística de mapping por nombre/etiquetas.
- Mejorar diseño CSS para una réplica visual más exacta.
- Añadir tests unitarios para las funciones JS (validateFile, readAndPreview).
