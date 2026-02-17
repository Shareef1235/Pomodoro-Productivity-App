const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const progressCircle = document.getElementById('progress-bar');
const modeButtons = document.querySelectorAll('.mode-switcher button');

let timer;
let timeLeft = 25 * 60;
let totalTime = 25 * 60;
let isRunning = false;

// SVG Progress Setup
const radius = progressCircle.r.baseVal.value;
const circumference = 2 * Math.PI * radius;
progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
progressCircle.style.strokeDashoffset = 0;

function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
}

function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    minutesEl.textContent = mins.toString().padStart(2, '0');
    secondsEl.textContent = secs.toString().padStart(2, '0');
    
    const percent = ((totalTime - timeLeft) / totalTime) * 100;
    setProgress(percent);
}

function toggleTimer() {
    if (isRunning) {
        clearInterval(timer);
        startBtn.innerHTML = '<i class="ph ph-play-fill"></i>';
    } else {
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timer);
                alert("Time's up!");
            }
        }, 1000);
        startBtn.innerHTML = '<i class="ph ph-pause-fill"></i>';
    }
    isRunning = !isRunning;
}

// Mode Switching
modeButtons.forEach(btn => {
    btn.onclick = () => {
        modeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mins = parseInt(btn.dataset.time);
        totalTime = mins * 60;
        timeLeft = totalTime;
        clearInterval(timer);
        isRunning = false;
        startBtn.innerHTML = '<i class="ph ph-play-fill"></i>';
        updateDisplay();
    };
});

startBtn.onclick = toggleTimer;
document.getElementById('reset-btn').onclick = () => {
    timeLeft = totalTime;
    updateDisplay();
};

updateDisplay();