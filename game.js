// Variables globales
let model;
let boardState = [0, 0, 0, 0, 0, 0, 0, 0, 0]; // 0 = vacío, -1 = Humano (X), 1 = IA (O)
let gameActive = false;

// Referencias al DOM
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');

// 1. Cargar el Modelo Inicial
async function init() {
    try {
        await tf.ready();
        // RECUERDA: Ajusta esta ruta si tu carpeta se llama distinto
        const modelPath = './model/ttt_model.json'; 
        model = await tf.loadLayersModel(modelPath);
        
        statusText.innerText = "¡Modelo cargado! Tu turno (X)";
        gameActive = true;
    } catch (error) {
        statusText.innerText = "Error al cargar la IA. Revisa la consola.";
        console.error("Error cargando el modelo:", error);
    }
}

// 2. Lógica de click del jugador humano
cells.forEach(cell => {
    cell.addEventListener('click', async (e) => {
        const index = e.target.getAttribute('data-index');
        
        // Si la casilla está ocupada o el juego no está activo, ignorar
        if (boardState[index] !== 0 || !gameActive) return;

        // Movimiento del Humano
        realizarMovimiento(index, -1, 'X');
        
        if (verificarGanador()) return;

        // Turno de la IA
        statusText.innerText = "La IA está pensando...";
        gameActive = false; // Bloqueamos el tablero mientras piensa
        
        // Pequeño timeout para que la UI se actualice antes de que la IA congele el hilo
        setTimeout(async () => {
            await turnoIA();
        }, 100);
    });
});

// 3. El cerebro de la IA
async function turnoIA() {
    tf.tidy(() => {
        // Convertimos el estado actual del tablero a un tensor de forma [1, 9]
        const inputTensor = tf.tensor([boardState]);
        
        // Obtenemos la predicción del modelo
        const prediccion = model.predict(inputTensor);
        const scores = prediccion.dataSync(); // Extraemos los valores del tensor a un array normal
        
        let mejorPuntaje = -Infinity;
        let mejorMovimiento = -1;

        // Buscamos la casilla vacía (0) con el puntaje más alto según la IA
        for (let i = 0; i < 9; i++) {
            if (boardState[i] === 0 && scores[i] > mejorPuntaje) {
                mejorPuntaje = scores[i];
                mejorMovimiento = i;
            }
        }

        // Si encontró un movimiento válido, lo ejecuta
        if (mejorMovimiento !== -1) {
            realizarMovimiento(mejorMovimiento, 1, 'O');
        }
    });

    if (!verificarGanador()) {
        statusText.innerText = "Tu turno (X)";
        gameActive = true;
    }
}

// Funciones Auxiliares
function realizarMovimiento(index, valor, simbolo) {
    boardState[index] = valor;
    cells[index].innerText = simbolo;
    cells[index].classList.add(simbolo.toLowerCase());
}

function verificarGanador() {
    const combinacionesGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columnas
        [0, 4, 8], [2, 4, 6]             // Diagonales
    ];

    // Verificar si alguien ganó
    for (let combo of combinacionesGanadoras) {
        const [a, b, c] = combo;
        if (boardState[a] !== 0 && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            gameActive = false;
            statusText.innerText = boardState[a] === -1 ? "¡Ganaste!": "Ha ganado la maquina";
            mostrarReinicio();
            return true;
        }
    }

    // Verificar si hay empate (no quedan ceros en el tablero)
    if (!boardState.includes(0)) {
        gameActive = false;
        statusText.innerText = "¡Empate!";
        mostrarReinicio();
        return true;
    }

    return false;
}

function mostrarReinicio() {
    restartBtn.style.display = 'block';
}

restartBtn.addEventListener('click', () => {
    boardState = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    cells.forEach(cell => {
        cell.innerText = '';
        cell.classList.remove('x', 'o');
    });
    restartBtn.style.display = 'none';
    statusText.innerText = "Tu turno (X)";
    gameActive = true;
});

// Arrancar el juego
init();