import confetti from 'canvas-confetti';

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Efecto Máquina de Escribir ---
    const textElement = document.getElementById('intro-text');
    const nextBtn = document.getElementById('btn-next');
    const introMessage = "Hoy es un día muy especial...\n\nHace mucho tiempo nacio un pequeño ser querido y hoy cumple años. Quizas no hay regalo fisico por ahora pero la tecnologia nos ayuda a preparar pequeñas cosas para grandes personas. ✨";

    let i = 0;
    function typeWriter() {
        if (i < introMessage.length) {
            if (introMessage.charAt(i) === '\n') {
                textElement.innerHTML += '<br>';
                i++;
                setTimeout(typeWriter, 500);
            } else {
                textElement.innerHTML += introMessage.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        } else {
            nextBtn.classList.add('show');
        }
    }
    setTimeout(typeWriter, 500);

    // --- 2. Secuencia de la Pantalla 2 ---
    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');
    const lightGlow = document.getElementById('light-glow');
    const cakeWrapper = document.getElementById('cake-wrapper');
    const birthdayText = document.getElementById('birthday-text');
    const bgMusic = document.getElementById('bg-music');

    const confettiBtn = document.getElementById('confetti-btn');
    const btnToLetter = document.getElementById('btn-to-letter');
    const screen3 = document.getElementById('screen-3');
    const letterContainer = document.getElementById('letter-container');
    const letterContent = document.getElementById('letter-content');
    const letterButtons = document.getElementById('letter-buttons');
    const btnRestart = document.getElementById('btn-restart');

    nextBtn.addEventListener('click', () => {
        // --- REPRODUCIR MÚSICA AL HACER CLIC ---
        bgMusic.volume = 0.5;
        bgMusic.play()
            .then(() => console.log("¡Música reproduciéndose!"))
            .catch(error => console.log("El navegador bloqueó el audio:", error));
        // --------------------------------------

        screen1.classList.remove('active');

        setTimeout(() => {
            screen2.classList.add('active');
            setTimeout(() => { lightGlow.classList.add('active'); }, 1500);
            setTimeout(() => { cakeWrapper.classList.add('active'); }, 3500);
            setTimeout(() => { birthdayText.classList.add('active'); }, 5500);
        }, 1000);
    });

    // --- 3. El Confeti ---
    confettiBtn.addEventListener('click', () => {
        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#d8b4fe', '#9333ea', '#fff', '#ffb347']
        });
        confettiBtn.textContent = '¡Felicidades! 🎈';
        confettiBtn.disabled = true;

        btnToLetter.style.display = 'block';
        setTimeout(() => {
            btnToLetter.classList.add('show');
        }, 100);

        setTimeout(() => {
            confettiBtn.textContent = '¡Sorpresa!';
            confettiBtn.disabled = false;
        }, 3000);
    });

    // --- 4. Pasar a la Carta ---
    btnToLetter.addEventListener('click', () => {
        screen2.classList.remove('active');

        setTimeout(() => {
            screen3.classList.add('active');
            setTimeout(() => {
                letterContainer.classList.add('active');
                // Mostramos la carta directamente
                letterContent.style.display = 'block';
                letterButtons.style.display = 'flex';

                // ¡AQUÍ ESTÁ LA MAGIA! Hacemos visibles ambos botones
                btnRestart.classList.add('show');
                btnBackToCake.classList.add('show');
            }, 500);
        }, 1000);
    });

    // --- 5. Reiniciar ---
    btnRestart.addEventListener('click', () => {
        bgMusic.pause();
        bgMusic.currentTime = 0;
        window.location.reload();
    });

    // --- 6. Botón para volver al pastel ---
    const btnBackToCake = document.getElementById('btn-back-to-cake');

    btnBackToCake.addEventListener('click', () => {
        letterContent.classList.add('closing');

        setTimeout(() => {
            screen3.classList.remove('active');
            letterContainer.classList.remove('active');
            letterContent.style.display = 'none';
            letterContent.classList.remove('closing');

            letterButtons.style.display = 'none';
            // Quitamos el 'show' para que se oculten de nuevo
            btnBackToCake.classList.remove('show');
            btnRestart.classList.remove('show');

            setTimeout(() => {
                screen2.classList.add('active');
                confettiBtn.disabled = false;
                confettiBtn.textContent = '¡Sorpresa!';
                btnToLetter.style.display = 'none';
                btnToLetter.classList.remove('show');
            }, 500);
        }, 800);
    });

    // --- 7. Efecto "Cortar Pastel" ---
    const screen4 = document.getElementById('screen-4');
    const cutCakeContainer = document.getElementById('cut-cake-container');
    const btnWholeCake = document.getElementById('btn-whole-cake');

    const sliceSvg = document.getElementById('slice-svg');
    const screen5 = document.getElementById('screen-5');
    const photoContainer = document.getElementById('photo-container');
    const btnRestartFinal = document.getElementById('btn-restart-final');

    // Hacemos que el pastel entero sea clickeable
    cakeWrapper.style.cursor = 'pointer';
    cakeWrapper.title = "¡Haz clic para cortar un trozo!";

    // 1. IR DE LA PANTALLA 2 (PASTEL) A LA PANTALLA 4 (TROZO)
    cakeWrapper.addEventListener('click', () => {
        screen2.classList.remove('active');

        setTimeout(() => {
            screen4.classList.add('active');
            setTimeout(() => {
                cutCakeContainer.classList.add('active');
                btnWholeCake.classList.add('show');
            }, 100);
        }, 500);
    });

    btnRestartFinal.addEventListener('click', () => {
        // 1. Detenemos la música
        bgMusic.pause();
        bgMusic.currentTime = 0;

        // 2. Recargamos la página de la forma más segura para móviles
        window.location.href = window.location.href;
    });

    // 2. FUNCIÓN PARA IR A LA FOTO FINAL (Con animación y corazones)
    function showFinalPhoto() {
        // Animación del trozo: se encoge y gira (como si se lo comieran)
        sliceSvg.style.transition = 'all 0.6s ease';
        sliceSvg.style.transform = 'scale(0) rotate(90deg)';
        sliceSvg.style.opacity = '0';

        setTimeout(() => {
            screen4.classList.remove('active');
            cutCakeContainer.classList.remove('active');
            btnWholeCake.classList.remove('show');

            setTimeout(() => {
                screen5.classList.add('active');
                setTimeout(() => {
                    photoContainer.classList.add('active');
                    btnRestartFinal.classList.add('show');

                    // ¡INICIAMOS LA LLUVIA DE CORAZONES!
                    startHeartRain();
                }, 100);
            }, 500);
        }, 600); // Espera a que termine la animación de encogerse
    }

    // 3. PASAR A LA FOTO DANDO CLIC EN EL TROZO
    sliceSvg.addEventListener('click', showFinalPhoto);

    // 4. PASAR A LA FOTO DANDO CLIC EN EL BOTÓN
    btnWholeCake.addEventListener('click', showFinalPhoto);


    // --- NUEVA FUNCIÓN: Lluvia de corazones ---
    let heartInterval; // Guardamos el intervalo para poder detenerlo si reinicia

    function startHeartRain() {
        const heartsContainer = document.getElementById('hearts-container');

        // Creamos un corazón nuevo cada 300 milisegundos
        heartInterval = setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '💜'; // Puedes cambiarlo por 🩷 o ❤️
            heart.style.left = Math.random() * 100 + 'vw'; // Posición horizontal aleatoria
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's'; // Velocidad aleatoria
            heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem'; // Tamaño aleatorio

            heartsContainer.appendChild(heart);

            // Eliminamos el corazón del HTML cuando termine su animación
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, 300);
    }

    // --- 9. Pausar música al salir de la página ---
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Si la página se oculta (cambia de pestaña, bloquea el celular), pausamos
            bgMusic.pause();
        } else {
            // Si regresa a la página, reanudamos si ya había empezado
            if (bgMusic.currentTime > 0) {
                bgMusic.play().catch(e => console.log("Audio bloqueado al regresar:", e));
            }
        }
    });
});