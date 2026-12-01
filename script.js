document.addEventListener('DOMContentLoaded', () => {
    const letras = document.querySelectorAll('.letra');
    const herramientas = document.querySelectorAll('.herramienta');
    
    // Contenedores / Zonas donde se pueden soltar elementos
    const espacioPalabra = document.querySelector('.espacio-palabra');
    const paciente = document.querySelector('.paciente');
    const contenedorLetras = document.querySelector('.letras');

    let elementoArrastrado = null;

    // --- CONFIGURACIÓN DE ELEMENTOS ARRASTRABLES (LETRAS) ---
    letras.forEach(letra => {
        letra.setAttribute('draggable', 'true');

        letra.addEventListener('dragstart', (e) => {
            elementoArrastrado = letra;
            letra.classList.add('dragging');
            e.dataTransfer.setData('text/plain', letra.innerText);
            e.dataTransfer.effectAllowed = 'move';
        });

        letra.addEventListener('dragend', () => {
            letra.classList.remove('dragging');
            elementoArrastrado = null;
        });
    });

    // --- CONFIGURACIÓN DE HERRAMIENTAS (HERRAMIENTAS DE CUIDADO) ---
    herramientas.forEach(herramienta => {
        herramienta.setAttribute('draggable', 'true');

        herramienta.addEventListener('dragstart', (e) => {
            elementoArrastrado = herramienta;
            herramienta.classList.add('dragging');
            e.dataTransfer.setData('text/plain', 'herramienta');
            e.dataTransfer.effectAllowed = 'copyMove';
        });

        herramienta.addEventListener('dragend', () => {
            herramienta.classList.remove('dragging');
            elementoArrastrado = null;
        });
    });

    // --- CONFIGURACIÓN DE LAS ZONAS DONDE SOLTAR (DROP ZONES) ---
    const zonasDrop = [espacioPalabra, paciente, contenedorLetras];

    zonasDrop.forEach(zona => {
        if (!zona) return;

        // Permitir la acción de soltar (por defecto el navegador lo bloquea)
        zona.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            zona.classList.add('drag-over');
        });

        zona.addEventListener('dragleave', () => {
            zona.classList.remove('drag-over');
        });

        zona.addEventListener('drop', (e) => {
            e.preventDefault();
            zona.classList.remove('drag-over');

            if (elementoArrastrado) {
                // Si soltamos una letra en el espacio de la palabra o en la zona original
                if (elementoArrastrado.classList.contains('letra')) {
                    zona.appendChild(elementoArrastrado);
                } 
                // Si soltamos una herramienta en la zona del paciente
                else if (elementoArrastrado.classList.contains('herramienta') && zona === paciente) {
                    const nombreHerramienta = elementoArrastrado.querySelector('h3').innerText;
                    alert(`¡Usaste ${nombreHerramienta} en el paciente!`);
                }
            }
        });
    });
});