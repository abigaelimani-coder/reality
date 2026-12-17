let money = 0;
let step = 0;
let timer;

const tree = document.getElementById("tree");
const balance = document.getElementById("balance");
const actionBtn = document.getElementById("actionBtn");
const realityCheck = document.getElementById("realityCheck");

actionBtn.addEventListener("click", () => {
    if (step === 0) {
        // Step 1: Plant the seed (slow money)
        step = 1;
        tree.textContent = "🌿";
        tree.style.transform = "scale(1.3)";
        actionBtn.textContent = "Upgrade: Water with 'Guru Hype' 💧";
        startMoneyFlow(10000);
        
    } else if (step === 1) {
        // Step 2: Tech tree upgrade (fast money)
        step = 2;
        tree.textContent = "🌳";
        tree.style.transform = "scale(1.8)";
        actionBtn.textContent = "Harvesting Easy Money... 💸";
        actionBtn.disabled = true;
        clearInterval(timer);
        startMoneyFlow(40000);
    }
});

function startMoneyFlow(speed) {
    timer = setInterval(() => {
        money += speed;
        balance.textContent = money.toLocaleString();

        // Reality check at 1 Million
        if (money >= 1000000) {
            clearInterval(timer);
            
            // Tree dies & balance crashes
            tree.textContent = "🥀";
            tree.style.transform = "scale(1.2)";
            balance.textContent = "0";
            balance.style.color = "#ff4d4d";
            actionBtn.textContent = "Tree Died";

            // Show the truth
            realityCheck.textContent = "REALITY CHECK: Money doesn't grow on trees while you sit around. Put in the real work or get a job!";
            realityCheck.classList.remove("hidden");
        }
    }, 80);
}
