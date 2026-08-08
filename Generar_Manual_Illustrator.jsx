// Script para generar Manual de Marca "EL MERO GRANO" en Adobe Illustrator
// Autor: Antigravity AI

var doc = app.documents.add(DocumentColorSpace.RGB, 841.89, 595.28);
var w = 841.89; // Ancho A4
var h = 595.28; // Alto A4

// Crear las 12 mesas de trabajo adicionales (13 en total) en forma de grilla
var columns = 4; // 4 columnas
for (var i = 1; i < 13; i++) {
    var c = i % columns;
    var r = Math.floor(i / columns);
    var left = c * (w + 50);
    var top = -(r * (h + 50)); // Espaciado de 50pt
    var right = left + w;
    var bottom = top - h;
    doc.artboards.add([left, top, right, bottom]);
}

// ====================== COLORES ======================
function rgb(r, g, b) {
    var c = new RGBColor();
    c.red = r; c.green = g; c.blue = b;
    return c;
}

var brandDark = rgb(70, 63, 58);    // #463F3A
var brandOrange = rgb(250, 181, 73);  // #FAB549
var brandYellow = rgb(255, 214, 75);  // #FFD64B
var brandWhite = rgb(255, 255, 255);
var cGray = rgb(230, 230, 230);

var cFrijol = rgb(155, 28, 28);
var cLenteja = rgb(85, 107, 47);
var cGarbanzo = rgb(230, 215, 168);
var cArveja = rgb(50, 205, 50);

// ====================== UTILIDADES ======================
function dl(index, fillColor) { 
    var r = doc.artboards[index].artboardRect;
    var p = doc.pathItems.rectangle(r[1], r[0], w, h);
    p.fillColor = fillColor;
    p.stroked = false;
    return p;
}

function t(content, index, xOffset, yOffset, size, color) { 
    var r = doc.artboards[index].artboardRect;
    var tf = doc.textFrames.add();
    tf.contents = content;
    tf.position = [r[0] + xOffset, r[1] - yOffset];
    tf.textRange.characterAttributes.size = size;
    tf.textRange.characterAttributes.fillColor = color;
    // Intenta poner fuentes si existen en el sistema (opcional)
    try {
        if(size >= 30) {
            tf.textRange.characterAttributes.textFont = app.textFonts.getByName("Poppins-Bold");
        } else {
            tf.textRange.characterAttributes.textFont = app.textFonts.getByName("Montserrat-Bold");
        }
    } catch(e) {}
    return tf;
}

function tWrap(content, index, xOffset, yOffset, width, size, color) {
    var r = doc.artboards[index].artboardRect;
    var path = doc.pathItems.rectangle(r[1] - yOffset, r[0] + xOffset, width, 500);
    var tf = doc.textFrames.areaText(path);
    tf.contents = content;
    tf.textRange.characterAttributes.size = size;
    tf.textRange.characterAttributes.fillColor = color;
    try {
        tf.textRange.characterAttributes.textFont = app.textFonts.getByName("Montserrat-Regular");
    } catch(e) {}
    return tf;
}

function insertarLogo(index, dx, dy, wImg, hImg) {
    try {
        var img = doc.placedItems.add();
        img.file = new File("c:/Users/janus/Downloads/MANUAL DE MARCA MERO GRANO/WhatsApp Image 2026-03-20 at 1.53.57 PM-Photoroom.png");
        var rect = doc.artboards[index].artboardRect;
        // Escalar la imagen (aproximado)
        var scale = wImg / img.width;
        img.width = wImg;
        img.height = img.height * scale;
        img.position = [rect[0] + dx, rect[1] - dy];
    } catch(e) {}
}

// ====================== GENERACIÓN DE PÁGINAS ======================

// PÁGINA 1: Portada
dl(0, brandDark);
t("EL MERO GRANO", 0, 160, 250, 70, brandWhite);
t("Bueno de verdad", 0, 300, 310, 30, brandYellow);
var lp0 = doc.pathItems.rectangle(doc.artboards[0].artboardRect[1] - 380, doc.artboards[0].artboardRect[0] + 160, 520, 2);
lp0.fillColor = brandOrange; lp0.stroked=false;
t("SISTEMA DE IDENTIDAD DE MARCA", 0, 240, 420, 20, brandWhite);
t("Línea de granos (frijol, lenteja, garbanzo, arveja)", 0, 240, 450, 15, brandYellow);
// Imagen Logo
insertarLogo(0, 300, 60, 240, 180);

// PÁGINA 2: ADN de Marca
dl(1, brandWhite);
t("🧩 ¿Qué es EL MERO GRANO?", 1, 60, 60, 20, brandOrange);
t("ADN DE MARCA", 1, 60, 120, 50, brandDark);

tWrap("EL MERO GRANO – Bueno de verdad es una marca creada para llevar\n" +
      "alimentos esenciales a los hogares colombianos, con un enfoque\n" +
      "claro en rendimiento, calidad y confianza.\n\n" +
      "Nace como respuesta a una necesidad real:\n" +
      "👉 Comer bien sin gastar de más.\n\n" +
      "No es una marca aspiracional. Es una marca que cumple.", 1, 60, 200, 350, 16, brandDark);

var p1_b1 = doc.pathItems.rectangle(doc.artboards[1].artboardRect[1] - 180, doc.artboards[1].artboardRect[0] + 450, 300, 150);
p1_b1.fillColor = brandDark; p1_b1.stroked=false;
t("💡 Propósito", 1, 470, 220, 18, brandYellow);
t("Alimentar a las familias colombianas\ncon productos que:\nRinden • Nutren • Cumplen", 1, 470, 260, 16, brandWhite);

var p1_b2 = doc.pathItems.rectangle(doc.artboards[1].artboardRect[1] - 350, doc.artboards[1].artboardRect[0] + 450, 300, 180);
p1_b2.fillColor = brandDark; p1_b2.stroked=false;
t("🎯 Promesa de marca", 1, 470, 390, 18, brandWhite);
t("👉 Bueno de verdad", 1, 470, 430, 22, brandOrange);
t("Sin exageraciones. Sin adornos.\nSolo producto que responde.", 1, 470, 480, 16, brandWhite);

// PÁGINA 3: Personalidad
dl(2, brandWhite);
t("🧠 Nuestra base", 2, 60, 60, 20, brandOrange);
t("PERSONALIDAD DE MARCA", 2, 60, 120, 50, brandDark);

t("Personalidad", 2, 60, 200, 24, brandOrange);
t("✓ Directa\n✓ Honesta\n✓ Cercana\n✓ Trabajadora\n✓ Sin pretensiones", 2, 60, 240, 18, brandDark);

t("🗣️ Tono de comunicación", 2, 350, 200, 24, brandDark);
t("• Claro\n• Popular (sin caer en vulgar)\n• Seguro\n• Confiable", 2, 350, 240, 18, brandDark);

var p2_b1 = doc.pathItems.rectangle(doc.artboards[2].artboardRect[1] - 400, doc.artboards[2].artboardRect[0] + 60, 700, 150);
p2_b1.fillColor = brandDark; p2_b1.stroked=false;
t("Ejemplos de comunicación:", 2, 80, 430, 14, brandWhite);
t("“El que sí llena”      “Rinde más”      “Bueno de verdad”", 2, 80, 480, 22, brandYellow);

// PÁGINA 4: Propuesta Valor
dl(3, brandDark);
t("PROPUESTA DE VALOR", 3, 60, 120, 50, brandWhite);

t("🔥 Diferencial", 3, 60, 200, 24, brandYellow);
t("En un mercado lleno de productos similares,\nEL MERO GRANO – Bueno de verdad se posiciona como:", 3, 60, 240, 18, brandWhite);

var p3_b1 = doc.pathItems.rectangle(doc.artboards[3].artboardRect[1] - 320, doc.artboards[3].artboardRect[0] + 60, 700, 80);
p3_b1.fillColor = brandWhite; p3_b1.stroked=false;
t("👉 El producto que sí cumple lo que promete.", 3, 150, 365, 22, brandDark);

t("💸 Enfoque", 3, 60, 450, 24, brandYellow);
t("🏷️ Precio accesible          📈 Alto rendimiento          💪 Nutrición básica real", 3, 60, 500, 18, brandWhite);

// FUNCION PARA PRODUCTOS (Páginas 5,6,7,8)
function generarPaginaProducto(idx, emoji, titulo, colorMarca, li1, li2, li3, li4, benEmocional, aplicacion) {
    dl(idx, brandWhite);
    var pRight = doc.pathItems.rectangle(doc.artboards[idx].artboardRect[1], doc.artboards[idx].artboardRect[0] + 420, 421.89, h);
    pRight.fillColor = colorMarca; pRight.stroked=false;
    
    t(emoji + " Producto", idx, 60, 60, 20, brandOrange);
    t(titulo, idx, 60, 120, 50, colorMarca);
    
    t("💪 Bondades", idx, 60, 190, 20, brandDark);
    t("✓ " + li1 + "\n✓ " + li2 + "\n✓ " + li3 + "\n✓ " + li4, idx, 60, 230, 16, brandDark);
    
    t("🧠 Beneficio emocional", idx, 60, 340, 20, brandDark);
    t("👉 " + benEmocional, idx, 60, 380, 24, colorMarca);
    
    var b1 = doc.pathItems.rectangle(doc.artboards[idx].artboardRect[1] - 440, doc.artboards[idx].artboardRect[0] + 60, 320, 120);
    b1.fillColor = brandDark; b1.stroked=false;
    t("💬 Aplicación en marca", idx, 80, 470, 12, brandYellow);
    t("EL MERO GRANO – Bueno de verdad", idx, 80, 500, 14, brandWhite);
    t(aplicacion, idx, 80, 530, 14, colorMarca);
    
    t("[ IMAGEN EMPAQUE ]", idx, 480, 300, 25, brandWhite);
}

generarPaginaProducto(4, "🫘", "FRIJOL", cFrijol, "Alto en proteína vegetal", "Rico en hierro", "Alto en fibra", "Genera saciedad (llena más)", "“Te sostiene el día”", "Frijol que rinde y alimenta de verdad.");
generarPaginaProducto(5, "🌿", "LENTEJA", cLenteja, "Proteína vegetal", "Rica en fibra", "Fácil y rápida de preparar", "Baja en grasa", "“Solución rápida y rendidora”", "Lenteja práctica, nutritiva y cumplidora.");
generarPaginaProducto(6, "🟡", "GARBANZO", cGarbanzo, "Energía sostenida", "Rico en minerales", "Aporta fuerza y nutrición", "(Extra nutrición)", "“Energía que se siente”", "Garbanzo que alimenta fuerte.");
generarPaginaProducto(7, "🟢", "ARVEJA", cArveja, "Rica en vitaminas", "Alta en fibra", "Ligera pero nutritiva", "(Completa)", "“Ligero pero completo”", "Arveja que suma en cada comida.");

// PÁGINA 9: Identidad Visual
dl(8, brandWhite);
t("🎨 Visual", 8, 60, 60, 20, brandOrange);
t("IDENTIDAD VISUAL", 8, 60, 120, 50, brandDark);

var p8_1 = doc.pathItems.rectangle(doc.artboards[8].artboardRect[1] - 180, doc.artboards[8].artboardRect[0] + 60, 350, 250);
p8_1.fillColor = brandDark; p8_1.stroked=false;
t("🎯 Concepto visual", 8, 80, 220, 20, brandWhite);
t("👁️ Producto visible\n🎨 Colores fuertes\n📢 Mensaje claro", 8, 80, 260, 16, brandWhite);
t("👉 Nada de diseño recargado\n👉 Todo debe leerse rápido", 8, 80, 380, 16, brandYellow);

t("🔴 Sistema de Colores (Empaques)", 8, 450, 200, 20, brandDark);
var cArr = [cFrijol, cLenteja, cGarbanzo, cArveja];
var tArr = ["Frijol → Rojo profundo", "Lenteja → Verde oliva", "Garbanzo → Beige", "Arveja → Verde brillante"];
var yy = 240;
for(var j=0; j<4; j++) {
    var sr = doc.pathItems.rectangle(doc.artboards[8].artboardRect[1] - yy + 20, doc.artboards[8].artboardRect[0] + 450, 40, 40);
    sr.fillColor = cArr[j]; sr.stroked=false;
    t(tArr[j], 8, 510, yy, 16, brandDark);
    yy += 60;
}

// PÁGINA 10: Tipografía
dl(9, brandWhite);
t("🔤 Sistema Tipográfico", 9, 60, 60, 20, brandOrange);
t("TIPOGRAFÍA", 9, 60, 120, 50, brandDark);

var p9_1 = doc.pathItems.rectangle(doc.artboards[9].artboardRect[1] - 180, doc.artboards[9].artboardRect[0] + 60, 720, 200);
p9_1.fillColor = brandDark; p9_1.stroked=false;
t("🅰️ Principal", 9, 80, 220, 24, brandWhite);
t("POPPINS EXTRABOLD (Títulos)", 9, 80, 260, 14, brandOrange);
t("Aa Bb Cc Dd Ee Ff Gg 0123", 9, 80, 300, 25, brandWhite);
t("MONTSERRAT BOLD (Cuerpos / Apoyo)", 9, 80, 340, 14, brandOrange);
t("Aa Bb Cc Dd Ee Ff Gg 0123", 9, 80, 380, 25, brandWhite);

var p9_2 = doc.pathItems.rectangle(doc.artboards[9].artboardRect[1] - 420, doc.artboards[9].artboardRect[0] + 60, 220, 120);
p9_2.fillColor = brandOrange; p9_2.stroked=false;
t("🔡 Uso", 9, 80, 450, 16, brandDark);
t("Marca → grande", 9, 80, 500, 20, brandDark);

var p9_3 = doc.pathItems.rectangle(doc.artboards[9].artboardRect[1] - 420, doc.artboards[9].artboardRect[0] + 300, 220, 120);
p9_3.fillColor = cGray; p9_3.stroked=false;
t("Slogan → visible", 9, 320, 490, 20, brandDark);

var p9_4 = doc.pathItems.rectangle(doc.artboards[9].artboardRect[1] - 420, doc.artboards[9].artboardRect[0] + 550, 220, 120);
p9_4.fillColor = cGray; p9_4.stroked=false;
t("Producto → claro", 9, 570, 490, 20, brandDark);

// PÁGINA 11: Uso del Logo
dl(10, brandDark);
t("🧾 Branding", 10, 60, 60, 20, brandOrange);
t("USO DEL LOGO", 10, 60, 120, 50, brandWhite);
tWrap("REGLA DE FONDO: El logo está diseñado con letras blancas. SIEMPRE debe\n" +
      "implementarse sobre el fondo oscuro corporativo u otro color oscuro aprobado\n" +
      "para mantener la visibilidad de la palabra \"EL MERO\".", 10, 60, 160, 700, 16, brandWhite);

var p10_1 = doc.pathItems.rectangle(doc.artboards[10].artboardRect[1] - 250, doc.artboards[10].artboardRect[0] + 60, 340, 300);
p10_1.fillColor = rgb(50, 45, 42); p10_1.stroked=true; p10_1.strokeColor=brandYellow; p10_1.strokeWidth=3;
t("✔️ Correcto", 10, 160, 480, 24, brandYellow);
insertarLogo(10, 120, 280, 200, 100);

var p10_2 = doc.pathItems.rectangle(doc.artboards[10].artboardRect[1] - 250, doc.artboards[10].artboardRect[0] + 440, 340, 300);
p10_2.fillColor = brandWhite; p10_2.stroked=true; p10_2.strokeColor=rgb(255,0,0); p10_2.strokeWidth=3;
t("❌ Incorrecto", 10, 530, 320, 24, rgb(255,0,0));
t("✖ Usar en fondo blanco\n✖ Separar slogan\n✖ Cambiar colores", 10, 480, 380, 16, rgb(255,0,0));

// PÁGINA 12: Empaque
dl(11, brandWhite);
var bgEmpaque = doc.pathItems.rectangle(doc.artboards[11].artboardRect[1], doc.artboards[11].artboardRect[0] + 420, 421.89, h);
bgEmpaque.fillColor = brandDark; bgEmpaque.stroked=false;

t("📦 Visual Merchandising", 11, 60, 60, 20, brandOrange);
t("DISEÑO DE EMPAQUE", 11, 60, 120, 40, brandDark);

t("🧠 Principios", 11, 60, 200, 20, brandDark);
t("👁️ Producto visible (ventana)\n🎨 Color por categoría\n🎯 Mensaje directo", 11, 60, 240, 16, brandDark);

t("🧩 Elementos", 11, 60, 340, 20, brandDark);
t("Marca   |   Slogan   |   Tipo de grano", 11, 60, 380, 16, brandDark);

var p11_1 = doc.pathItems.rectangle(doc.artboards[11].artboardRect[1] - 440, doc.artboards[11].artboardRect[0] + 60, 320, 120);
p11_1.fillColor = brandDark; p11_1.stroked=false;
t("Sellos a incluir:", 11, 80, 470, 14, brandWhite);
t("👉 Rinde más\n👉 Alto en proteína\n👉 El que sí llena", 11, 80, 500, 16, brandYellow);

t("[ INSERTA AQUÍ MOCKUPS ]", 11, 480, 300, 20, brandWhite);

// PÁGINA 13: Mensajes Clave
dl(12, brandDark);
t("🗣️ Comunicación", 12, 330, 100, 20, brandYellow);
t("MENSAJES CLAVE", 12, 230, 160, 50, brandWhite);

var p12_1 = doc.pathItems.rectangle(doc.artboards[12].artboardRect[1] - 220, doc.artboards[12].artboardRect[0] + 120, 600, 160);
p12_1.fillColor = brandWhite; p12_1.stroked=false;
t("👉 EL MERO GRANO – Bueno de verdad", 12, 160, 300, 24, brandDark);
insertarLogo(12, 300, 420, 200, 120);

// Zoom final a portada
doc.activeView.zoom = 1;

alert("¡Manual de Marca 'EL MERO GRANO' importado con éxito!\nPor favor revisa todas las mesas de trabajo y ajusta las tipografías principales (Poppins / Montserrat) usando el panel de texto si es necesario.");
