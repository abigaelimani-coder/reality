let money = 0;
const balance = document.getElementById("balance");
const startBtn = document.getElementById("startBtn");
const realityCheck = document.getElementById("realityCheck");

startBtn.addEventListener("click", () => {
    startBtn.disabled = true;
    startBtn.textContent = "Manifesting wealth...";

    const timer = setInterval(() => {
        money += 25000;
        balance.textContent = money.toLocaleString();

        if (money >= 1000000) {
            clearInterval(timer);
            balance.textContent = "0"; // Resets their fake wealth back to zero
            startBtn.textContent = "Simulation Over";
            
            realityCheck.textContent = "REALITY CHECK: Money doesn't fall from the sky while you sit around. Go build a real skill or get a job!";
            realityCheck.classList.remove("hidden");
        }
    }, 60);
});
