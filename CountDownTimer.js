let startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {
    let timeInput = document.getElementById("timeInput");
    let timeRemaining = parseInt(timeInput.value);

    let timerDisplay = document.getElementById("timerDisplay");
    timerDisplay.textContent = `${timeRemaining} seconds remaining`;

    let timeId = setInterval(() => {
        timeRemaining--;
        if (timeRemaining <= 0) {
            clearInterval(timeId);
            timerDisplay.textContent = "Time's up!";
        } else {
            timerDisplay.textContent = `${timeRemaining} seconds remaining`;
        }
    }, 1000);
});
