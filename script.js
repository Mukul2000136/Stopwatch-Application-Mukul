let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("my-w");
const startStopBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("laps");

function timeToString(time) {
    let hrs = Math.floor(time / 3600000);
    let mins = Math.floor((time % 3600000) / 60000);
    let secs = Math.floor((time % 60000) / 1000);

    return (
        (hrs < 10 ? "0" + hrs : hrs) +
        ":" +
        (mins < 10 ? "0" + mins : mins) +
        ":" +
        (secs < 10 ? "0" + secs : secs)
    );
}

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        display.textContent = timeToString(elapsedTime);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

startStopBtn.addEventListener("click", () => {
    if (!running) {
        startTimer();
        startStopBtn.textContent = "Pause";
        running = true;
    } else {
        stopTimer();
        startStopBtn.textContent = "Start";
        running = false;
    }
});

resetBtn.addEventListener("click", () => {
    stopTimer();
    display.textContent = "00:00:00";
    elapsedTime = 0;
    startStopBtn.textContent = "Start";
    lapsList.innerHTML = "";
    running = false;
});

lapBtn.addEventListener("click", () => {
    if (running) {
        const lapItem = document.createElement("li");
        lapItem.textContent = timeToString(elapsedTime);
        lapsList.appendChild(lapItem);
    }
});