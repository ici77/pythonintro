document.addEventListener('DOMContentLoaded', () => {

    // Funcionalidad de acordeón para los módulos
    const moduloTitles = document.querySelectorAll('.modulo-title');

    moduloTitles.forEach(title => {
        title.addEventListener('click', () => {
            const content = title.nextElementSibling;
            
            title.classList.toggle('active');

            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                content.style.display = 'block';
            }
        });
    });

    // Funcionalidad para mostrar/ocultar soluciones de ejercicios
    const solucionButtons = document.querySelectorAll('.solucion-btn');

    solucionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const solucionDiv = button.nextElementSibling;
            if (solucionDiv.style.display === 'block') {
                solucionDiv.style.display = 'none';
                button.textContent = 'Ver Solución';
            } else {
                solucionDiv.style.display = 'block';
                button.textContent = 'Ocultar Solución';
            }
        });
    });

    // Lógica para el ejercicio interactivo (Módulo 6)
    const checkAnswerBtn = document.getElementById('check-answer-btn');
    const userAnswerInput = document.getElementById('user-guess');
    const feedbackText = document.getElementById('feedback');
    
    checkAnswerBtn.addEventListener('click', () => {
        const userAnswer = userAnswerInput.value.trim().toLowerCase();
        const correctAnswer = "adivinaste!";

        if (userAnswer === correctAnswer) {
            feedbackText.textContent = "¡Correcto! La respuesta es 'Adivinaste!'";
            feedbackText.style.color = 'var(--green-success)';
        } else {
            feedbackText.textContent = "Incorrecto. Intenta de nuevo.";
            feedbackText.style.color = 'var(--red-error)';
        }
    });

});