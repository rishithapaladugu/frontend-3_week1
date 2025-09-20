let activeTimers = document.getElementById("active-timers");
let startButton = document.getElementById("start");

//function for formatting time
function formatTimeElements(sec) {
    let h = Math.floor(sec / 3600);
    let m = Math.floor((sec % 3600) / 60);
    let s = sec % 60;

   
    const hoursSpan = document.createElement("span");
    hoursSpan.className = "hours";
    hoursSpan.textContent = String(h).padStart(2, "0");

    const minutesSpan = document.createElement("span");
    minutesSpan.className = "minutes";
    minutesSpan.textContent = String(m).padStart(2, "0");

    const secondsSpan = document.createElement("span");
    secondsSpan.className = "seconds";
    secondsSpan.textContent = String(s).padStart(2, "0");

    const separator1 = document.createElement("span");
    separator1.textContent = ":";

    const separator2 = document.createElement("span");
    separator2.textContent = ":";

    const container = document.createElement("div");
    container.className = "currentTimerContainer";
    container.append(hoursSpan, separator1, minutesSpan, separator2, secondsSpan);

    return container;
}

// Start button click event
startButton.addEventListener("click", () => {
    let h = parseInt(document.getElementById("hours").value) || 0;
    let m = parseInt(document.getElementById("minutes").value) || 0;
    let s = parseInt(document.getElementById("seconds").value) || 0;


    m += Math.floor(s / 60);
    s = s % 60;
    h += Math.floor(m / 60);
    m = m % 60;

    let total = h * 3600 + m * 60 + s;

    if (total <= 0) {
        alert("Please enter valid time");
        return;
    }

    createTimer(total);
});

// Function to create a timer
function createTimer(total) {
    const div = document.createElement("div");
    div.className = "timer";

    // Label for time left
    const label = document.createElement("span");
    label.className = "timer-label";
    label.textContent = "Time Left: ";

    const timerDisplay = document.createElement("span");
    timerDisplay.className = "timer-display";
    timerDisplay.appendChild(formatTimeElements(total));

    const stopButton = document.createElement("button");
    stopButton.className = "stopCurrentTimer";
    stopButton.textContent = "Delete";

    div.appendChild(label);
    div.appendChild(timerDisplay);
    div.appendChild(stopButton);
    activeTimers.appendChild(div);

    let remainedTime = total;
    let endSound;

    let interval = setInterval(() => {
        remainedTime--;

        if (remainedTime <= 0) {
            clearInterval(interval);
            div.classList.add("ended");
            timerDisplay.textContent = "Timer Is Up!";

            // Play alarm sound
            endSound = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
            endSound.loop = true;
            endSound.play();

            // Change the existing button to Stop Sound
            stopButton.textContent = "Stop Sound";
            stopButton.onclick = () => {
                endSound.pause();
                endSound.currentTime = 0;
                div.remove();
            };
        } else {
            timerDisplay.innerHTML = "";
            timerDisplay.appendChild(formatTimeElements(remainedTime));
        }
    }, 1000);

    // Stop button for timer before it ends
    stopButton.addEventListener("click", () => {
        clearInterval(interval);
        if (endSound) {
            endSound.pause();
            endSound.currentTime = 0;
        }
        div.remove();
    });
}
