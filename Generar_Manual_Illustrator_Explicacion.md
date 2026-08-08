## Qué hace este script

Este es un script de Adobe Illustrator (ExtendScript) que crea automáticamente un manual de marca para “EL MERO GRANO”.

### Resumen
- Crea un nuevo documento RGB tamaño A4.
- Agrega 12 artboards adicionales, quedando 13 en total.
- Define paleta de colores de la marca y algunos colores de producto.
- Define funciones para:
  - dibujar un fondo sólido en cada artboard
  - agregar textos y texto con ajuste
  - insertar un logo desde un archivo PNG

### Lo que genera
- Página 1: portada con título, lema y logo
- Página 2: ADN de marca y propósito
- Página 3: personalidad y tono de marca
- Página 4: propuesta de valor
- Páginas 5-8: fichas de producto para frijol, lenteja, garbanzo y arveja
- Página 9: identidad visual y sistema de colores
- Página 10: tipografía
- Página 11: uso del logo correcto/incorrecto
- Página 12: diseño de empaque
- Página 13: mensajes clave

### Detalles clave
- Usa `doc.artboards.add(...)` para crear artboards en una grilla 4x3.
- Dibuja rectángulos y cajas con `pathItems.rectangle(...)`.
- Inserta una imagen de logo desde la ruta:
  `c:/Users/janus/Downloads/MANUAL DE MARCA MERO GRANO/WhatsApp Image 2026-03-20 at 1.53.57 PM-Photoroom.png`
- Al final muestra un `alert` avisando que el manual se importó correctamente.

> En pocas palabras: el script automatiza la creación de un documento de Illustrator con el contenido y diseño base de un manual de marca para “EL MERO GRANO”.
