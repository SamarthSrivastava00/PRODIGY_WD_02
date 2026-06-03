/**
 * Professional Stopwatch Application
 * Handles the logic for timing, laps, UI updates, and keyboard events.
 */

// --- DOM Elements ---
const elMin = document.getElementById('min');
const elSec = document.getElementById('sec');
const elMs = document.getElementById('ms');
const btnStartStop = document.getElementById('btn-start-stop');
const btnLapReset = document.getElementById('btn-lap-reset');
const lapsList = document.getElementById('laps-list');

// --- State Variables ---
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let laps = []; // Array to store lap times
let lastLapTime = 0;

// --- Core Stopwatch Logic ---

/**
 * Formats time in milliseconds to MM:SS.ms string or object
 */
function formatTime(timeInMs) {
    const totalMs = Math.floor(timeInMs / 10); // get centiseconds for display
    const ms = totalMs % 100;
    const totalSeconds = Math.floor(timeInMs / 1000);
    const sec = totalSeconds % 60;
    const min = Math.floor(totalSeconds / 60);

    const pad = (num, size = 2) => num.toString().padStart(size, '0');

    return {
        min: pad(min),
        sec: pad(sec),
        ms: pad(ms)
    };
}

/**
 * Updates the main display timer
 */
function updateDisplay() {
    const time = formatTime(elapsedTime);
    elMin.textContent = time.min;
    elSec.textContent = time.sec;
    elMs.textContent = time.ms;
}

/**
 * Main timer loop using requestAnimationFrame for accuracy
 */
function timerLoop(currentTime) {
    if (!startTime) {
        startTime = currentTime - elapsedTime;
    }
    elapsedTime = currentTime - startTime;
    updateDisplay();
    
    if (isRunning) {
        timerInterval = requestAnimationFrame(timerLoop);
    }
}

// --- Action Handlers ---

function toggleStartStop() {
    if (isRunning) {
        // Pause
        isRunning = false;
        cancelAnimationFrame(timerInterval);
        startTime = 0; // Reset startTime to recalculate smoothly on resume
        
        // Update UI
        btnStartStop.textContent = 'Resume';
        btnStartStop.classList.remove('stop');
        btnLapReset.textContent = 'Reset';
    } else {
        // Start / Resume
        isRunning = true;
        timerInterval = requestAnimationFrame(timerLoop);
        
        // Update UI
        btnStartStop.textContent = 'Stop';
        btnStartStop.classList.add('stop');
        btnLapReset.textContent = 'Lap';
        btnLapReset.disabled = false;
    }
}

function handleLapReset() {
    if (isRunning) {
        // Record Lap
        recordLap();
    } else {
        // Reset
        resetStopwatch();
    }
}

function recordLap() {
    const currentTotalTime = elapsedTime;
    const lapTime = currentTotalTime - lastLapTime;
    lastLapTime = currentTotalTime;
    
    const lapData = {
        lapNumber: laps.length + 1,
        lapTime: lapTime,
        totalTime: currentTotalTime
    };
    
    laps.unshift(lapData); // Add to beginning for reverse chronological display
    renderLaps();
}

function resetStopwatch() {
    isRunning = false;
    cancelAnimationFrame(timerInterval);
    elapsedTime = 0;
    startTime = 0;
    laps = [];
    lastLapTime = 0;
    
    updateDisplay();
    renderLaps();
    
    // Reset UI
    btnStartStop.textContent = 'Start';
    btnStartStop.classList.remove('stop');
    btnLapReset.textContent = 'Lap';
    btnLapReset.disabled = true; // Disable lap button when reset
}

// --- UI Rendering for Laps ---

function renderLaps() {
    lapsList.innerHTML = '';
    
    if (laps.length === 0) return;

    // Find fastest and slowest laps if more than 1 lap exists
    let fastestLapIndex = -1;
    let slowestLapIndex = -1;
    
    if (laps.length > 1) {
        let minTime = Infinity;
        let maxTime = -Infinity;
        
        laps.forEach((lap, index) => {
            if (lap.lapTime < minTime) {
                minTime = lap.lapTime;
                fastestLapIndex = index;
            }
            if (lap.lapTime > maxTime) {
                maxTime = lap.lapTime;
                slowestLapIndex = index;
            }
        });
    }

    laps.forEach((lap, index) => {
        const li = document.createElement('li');
        li.className = 'lap-item';
        
        if (index === fastestLapIndex) li.classList.add('fastest');
        if (index === slowestLapIndex) li.classList.add('slowest');

        const fLapTime = formatTime(lap.lapTime);
        const fTotalTime = formatTime(lap.totalTime);

        li.innerHTML = `
            <span>${lap.lapNumber.toString().padStart(2, '0')}</span>
            <span>${fLapTime.min}:${fLapTime.sec}.${fLapTime.ms}</span>
            <span>${fTotalTime.min}:${fTotalTime.sec}.${fTotalTime.ms}</span>
        `;
        
        lapsList.appendChild(li);
    });
}

// --- Event Listeners ---

btnStartStop.addEventListener('click', toggleStartStop);
btnLapReset.addEventListener('click', handleLapReset);

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Prevent default scrolling for spacebar
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        toggleStartStop();
    }
    else if (e.code === 'Enter') {
        if (isRunning) recordLap();
    }
    else if (e.code === 'Backspace') {
        if (!isRunning && elapsedTime > 0) resetStopwatch();
    }
});

// Initialize state
resetStopwatch();
