// Set to September 1, 2026 (you can change the day '01' to your exact day!)
const startDate = new Date("September 1, 2026 00:00:00").getTime();

function updateRelationshipTimer() {
    const now = new Date().getTime();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    const timerElement = document.getElementById("live-timer");
    if (timerElement) {
        timerElement.innerHTML = `${days} Days, ${hours} Hrs, ${minutes} Mins, ${seconds} Secs ❤️`;
    }
}

setInterval(updateRelationshipTimer, 1000);
updateRelationshipTimer();
