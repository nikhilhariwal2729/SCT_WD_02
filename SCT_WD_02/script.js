let time = 0;
let interval;
let isRunning = false;
let lapCount = 1;

const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const lapsList = document.getElementById('laps-list');

const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const lapBtn = document.getElementById('lap-btn');

function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const millis = milliseconds % 1000;
    return {
        minutes: mins < 10 ? '0' + mins : mins,
        seconds: secs < 10 ? '0' + secs : secs,
        milliseconds: Math.floor(millis / 10) < 10 ? '0' + Math.floor(millis / 10) : Math.floor(millis / 10)
    };
}

function updateDisplay() {
    const formattedTime = formatTime(time);
    minutesDisplay.textContent = formattedTime.minutes;
    secondsDisplay.textContent = formattedTime.seconds;
    millisecondsDisplay.textContent = formattedTime.milliseconds;
}

function start() {
    if (!isRunning) {
        isRunning = true;
        interval = setInterval(() => {
            time += 10;
            updateDisplay();
        }, 10);
    }
}

function pause() {
    if (isRunning) {
        isRunning = false;
        clearInterval(interval);
    }
}

function reset() {
    pause();
    time = 0;
    lapCount = 1;
    updateDisplay();
    lapsList.innerHTML = ''; // Clear lap list
}

function lap() {
    if (isRunning) {
        const formattedTime = formatTime(time);
        const lapItem = document.createElement('li');
        lapItem.textContent = `Lap ${lapCount++}: ${formattedTime.minutes}:${formattedTime.seconds}:${formattedTime.milliseconds}`;
        lapsList.appendChild(lapItem);
    }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);