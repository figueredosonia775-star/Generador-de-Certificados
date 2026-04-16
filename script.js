document.addEventListener('DOMContentLoaded', () => {
    // 1. Selección de elementos del DOM
    const inputNombre = document.getElementById('input-nombre');
    const inputCurso = document.getElementById('input-curso');
    const inputFecha = document.getElementById('input-fecha');
    const btnDownload = document.getElementById('btn-download');

    // Variables para el certificado (incluyendo las requeridas por la consigna)
    const nombre = document.getElementById('nombre');
    const viewCurso = document.getElementById('view-curso');
    const viewFecha = document.getElementById('view-fecha');
    const certificado = document.getElementById('certificado');

    // 2. Lógica de actualización en tiempo real
    
    // CÓDIGO OBLIGATORIO (No modificar nombres de variables)
    inputNombre.addEventListener("input", () => {
        nombre.innerText = inputNombre.value;
    });

    // Lógica adicional para Curso y Fecha
    const actualizarCertificado = () => {
        viewCurso.innerText = inputCurso.value || "--";
        
        if (inputFecha.value) {
            const [year, month, day] = inputFecha.value.split('-');
            viewFecha.innerText = `${day}/${month}/${year}`;
        } else {
            viewFecha.innerText = "--/--/----";
        }
    };

    inputCurso.addEventListener('input', actualizarCertificado);
    inputFecha.addEventListener('input', actualizarCertificado);

    // 3. Generación del PDF con html2pdf.js
    btnDownload.addEventListener('click', () => {
        const opciones = {
            margin:       0,
            filename:     `Certificado_${inputNombre.value || 'Estudiante'}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, logging: false, useCORS: true, scrollY: 0, scrollX: 0 },
            jsPDF:        { unit: 'px', format: [800, 600], orientation: 'landscape' },
            pagebreak:    { mode: 'avoid-all' }
        };

        // Se captura SOLO el div con id "certificado"
        html2pdf().set(opciones).from(certificado).save().then(() => {
            console.log("PDF generado correctamente");
        }).catch(err => {
            console.error("Error al generar PDF:", err);
        });
    });
});