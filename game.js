// --- 1. Configuración Inicial ---

// Obtener el "lienzo" (canvas) del HTML
const canvas = document.getElementById('gameCanvas');
// Obtener el "contexto" 2D, que es la herramienta para dibujar
const ctx = canvas.getContext('2d');

// --- 2. Variables del Juego ---
const gravedad = 0.5; // Fuerza que empuja al jugador hacia abajo

// --- 3. El Jugador (Nuestro Personaje) ---
// Usamos un objeto para guardar todas sus propiedades
let jugador = {
    x: 100,         // Posición inicial en X (horizontal)
    y: 500,         // Posición inicial en Y (vertical)
    ancho: 50,
    alto: 50,
    color: 'red',   // Color (mientras no tenemos gráficos)
    velocidadX: 0,  // Velocidad horizontal
    velocidadY: 0,  // Velocidad vertical
    estaEnElSuelo: false // Variable para saber si puede saltar
};

// --- 4. El "Game Loop" (El motor del juego) ---

// Esta función se llama repetidamente, muchas veces por segundo.
// Es la que actualiza y dibuja todo.
function gameLoop() {
    // A. Actualizar Lógica (Física y movimiento)
    actualizarJugador();

    // B. Borrar y Dibujar (Renderizar)
    borrarLienzo();
    dibujarJugador();

    // Le dice al navegador que vuelva a llamar a gameLoop()
    // en cuanto pueda. ¡Esto crea la animación!
    requestAnimationFrame(gameLoop);
}

// --- 5. Funciones de Ayuda ---

function actualizarJugador() {
    // Aplicar gravedad
    if (!jugador.estaEnElSuelo) {
        jugador.velocidadY += gravedad;
    }

    // Actualizar posición basada en la velocidad
    jugador.x += jugador.velocidadX;
    jugador.y += jugador.velocidadY;

    // Simulación simple del "suelo"
    // Si el jugador llega al fondo del canvas (altura 600)
    let suelo = 550; // Posición Y del suelo (600 - alto del jugador 50)
    if (jugador.y > suelo) {
        jugador.y = suelo;          // Lo coloca sobre el suelo
        jugador.velocidadY = 0;   // Detiene su caída
        jugador.estaEnElSuelo = true;
    }
}

function borrarLienzo() {
    // Dibuja un rectángulo negro sobre todo el lienzo para borrar
    // el fotograma anterior.
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function dibujarJugador() {
    // Dibuja al jugador como un simple cuadrado rojo
    ctx.fillStyle = jugador.color;
    ctx.fillRect(jugador.x, jugador.y, jugador.ancho, jugador.alto);
}

// --- 6. Controles (Escuchar las teclas) ---

// Agregamos un "oyente" para cuando se presiona una tecla
document.addEventListener('keydown', function(evento) {
    if (evento.key === 'ArrowRight') {
        jugador.velocidadX = 5; // Mover a la derecha
    } else if (evento.key === 'ArrowLeft') {
        jugador.velocidadX = -5; // Mover a la izquierda
    } else if (evento.key === 'ArrowUp' && jugador.estaEnElSuelo) {
        // Solo saltar si está en el suelo
        jugador.velocidadY = -12; // Impulso hacia arriba
        jugador.estaEnElSuelo = false;
    }
});

// Oyente para cuando se SUELTA una tecla (para detener el movimiento)
document.addEventListener('keyup', function(evento) {
    if (evento.key === 'ArrowRight' || evento.key === 'ArrowLeft') {
        jugador.velocidadX = 0; // Detener movimiento horizontal
    }
});


// --- 7. Iniciar el Juego ---
// Llamamos a la función gameLoop() por primera vez para que todo empiece.
gameLoop();