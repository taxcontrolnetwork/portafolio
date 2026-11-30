/**
 * ARCHIVO DE SCRIPT: app.js
 * Demostración práctica de selectores del DOM
 */

// Función auxiliar para imprimir mensajes en nuestra consola visual de la página
function logToConsole(message) {
    const consoleBox = document.getElementById('console-output');
    consoleBox.append(document.createElement('br'));
    consoleBox.append(document.createTextNode(`> ${message}`));
    consoleBox.scrollTop = consoleBox.scrollHeight;
}

// ==========================================
// 1. getElementById
// ==========================================
const btnId = document.getElementById('btn-id');
btnId.addEventListener('click', () => {
    // Seleccionamos el título principal por su ID único
    const titleElement = document.getElementById('main-title');

    // Modificamos sus propiedades visuales y texto
    titleElement.textContent = "¡INNOVACOMP Tech (Modificado por ID)!";
    titleElement.style.color = "#9d00ff";

    logToConsole("getElementById ejecutado: Se seleccionó #main-title y se cambió su color y texto.");
});


// ==========================================
// 2. getElementsByClassName
// ==========================================
const btnClass = document.getElementById('btn-class');
btnClass.addEventListener('click', () => {
    // Retorna una HTMLCollection de todos los elementos con la clase .tech-card
    const techCards = document.getElementsByClassName('tech-card');

    logToConsole(`getElementsByClassName encontrado: ${techCards.length} elementos con la clase 'tech-card'.`);

    // Iteramos sobre la colección viva convirtiéndola o usando un bucle tradicional
    for (let i = 0; i < techCards.length; i++) {
        techCards[i].style.borderColor = "#00f3ff";
        techCards[i].style.backgroundColor = "rgba(0, 243, 255, 0.05)";
    }
});


// ==========================================
// 3. getElementsByTagName
// ==========================================
const btnTag = document.getElementById('btn-tag');
btnTag.addEventListener('click', () => {
    // Selecciona todas las etiquetas <p> del documento
    const paragraphs = document.getElementsByTagName('p');

    logToConsole(`getElementsByTagName ejecutado: Se encontraron ${paragraphs.length} etiquetas <p> en el DOM.`);

    // Cambiamos el color del texto de la primera etiqueta <p> encontrada
    if(paragraphs.length > 0) {
        paragraphs[0].style.color = "#00f3ff";
    }
});


// ==========================================
// 4. getElementsByName
// ==========================================
const btnName = document.getElementById('btn-name');
btnName.addEventListener('click', () => {
    // Selecciona elementos basándose en el atributo name="..."
    const inputsByNa = document.getElementsByName('developer');

    if (inputsByNa.length > 0) {
        const inputValue = inputsByNa[0].value;
        logToConsole(`getElementsByName ejecutado: El valor del input con name='developer' es: "${inputValue}"`);
        inputsByNa[0].style.border = "2px solid #9d00ff";
    } else {
        logToConsole("No se encontraron elementos con ese atributo name.");
    }
});


// ==========================================
// 5. querySelector y querySelectorAll (La variante moderna)
// ==========================================
const btnQuery = document.getElementById('btn-query');
btnQuery.addEventListener('click', () => {
    // querySelectorAll permite usar selectores CSS complejos (.panel h2)
    const panelHeadings = document.querySelectorAll('.panel h2');

    logToConsole(`querySelectorAll ejecutado: Se hallaron ${panelHeadings.length} subtítulos dentro de los paneles.`);

    // NodeList permite usar .forEach directamente sin bucles for tradicionales
    panelHeadings.forEach((heading, index) => {
        heading.style.textDecoration = "underline";
        logToConsole(`-> Subtítulo ${index + 1}: ${heading.textContent}`);
    });
});