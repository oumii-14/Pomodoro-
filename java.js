let timer;
let timeLeft = 25 * 60; // par défaut 25 minutes
let isRunning = false;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const workInput = document.getElementById("work-time");

// Mettre à jour l'affichage du timer
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
}

// Bouton Démarrer
startBtn.addEventListener("click", () => {
    if (!isRunning) {
        timeLeft = parseInt(workInput.value) * 60;
        updateDisplay();
        timerDisplay.classList.remove("blink"); // retirer animation précédente
        timer = setInterval(tick, 1000);
        isRunning = true;
    }
});

// Bouton Pause
pauseBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
});

// Bouton Reset
resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
    timeLeft = parseInt(workInput.value) * 60;
    updateDisplay();
    timerDisplay.classList.remove("blink"); // enlever animation si active
});

// Affichage initial
updateDisplay();
