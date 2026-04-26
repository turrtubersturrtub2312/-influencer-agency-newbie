// --- INITIAL DATA ---
let defaultData = {
    money: 0,
    followers: 0,
    multiplier: 1,
    talents: [
        { id: 0, name: "TikTok Dancer", cost: 50, power: 1, count: 0 },
        { id: 1, name: "Pro Gamer", cost: 250, power: 10, count: 0 },
        { id: 2, name: "Tech Reviewer", cost: 1000, power: 50, count: 0 }
    ]
};

let gameData = JSON.parse(JSON.stringify(defaultData));

// --- 1. AUTO SAVE & LOAD ---
function saveGame() {
    localStorage.setItem("influencerTycoonSave", JSON.stringify(gameData));
}

function loadGame() {
    let saved = localStorage.getItem("influencerTycoonSave");
    if (saved) {
        gameData = JSON.parse(saved);
        renderShop();
        updateUI();
    }
}

// --- 2. GAME LOGIC ---
function manualClick() {
    gameData.followers += (1 * gameData.multiplier);
    updateUI();
}

function sellFollowers() {
    if (gameData.followers >= 5) {
        let profit = Math.floor(gameData.followers / 5) * gameData.multiplier;
        gameData.money += profit;
        gameData.followers = 0;
        updateUI();
    }
}

function buyTalent(id) {
    let t = gameData.talents[id];
    if (gameData.money >= t.cost) {
        gameData.money -= t.cost;
        t.count++;
        t.cost = Math.floor(t.cost * 1.5);
        renderShop();
        updateUI();
    }
}

// --- 3. RANDOM EVENTS ---
function triggerRandomEvent() {
    const eventBox = document.getElementById('event-box');
    let chance = Math.random();

    if (chance > 0.85) { // 15% chance viral
        gameData.followers += 500;
        showEvent("VIRAL! Video masuk FYP (+500 Follower)", "event-viral");
    } else if (chance < 0.05) { // 5% chance kena cancel
        gameData.followers = Math.floor(gameData.followers * 0.8);
        showEvent("CANCELLED! Anda tersalah cakap (-20% Follower)", "event-cancel");
    }
}

function showEvent(msg, className) {
    const box = document.getElementById('event-box');
    box.innerText = msg;
    box.className = className;
    setTimeout(() => { box.className = "event-hidden"; }, 4000);
}

// --- 4. PRESTIGE SYSTEM ---
function doPrestige() {
    if (gameData.followers >= 10000) {
        gameData.multiplier += 1;
        gameData.money = 0;
        gameData.followers = 0;
        gameData.talents = JSON.parse(JSON.stringify(defaultData.talents)); // Reset talents
        renderShop();
        updateUI();
        alert("Tahniah! Agency anda kini lebih berpengaruh!");
    }
}

// --- 5. VISUAL UPDATES (TIER) ---
function updateVisuals() {
    let body = document.getElementById('game-body');
    let card = document.getElementById('main-card');
    let tier = document.getElementById('tier-name');

    if (gameData.money > 5000) {
        card.className = "container tier-gold";
        tier.innerText = "Gold Agency";
    } else if (gameData.multiplier > 1) {
        card.className = "container tier-pro";
        tier.innerText = "Elite Agency";
    }
    
    // Papar butang prestige jika cukup syarat
    document.getElementById('prestige-div').style.display = (gameData.followers >= 10000) ? "block" : "none";
}

// --- UI RENDERING ---
function renderShop() {
    const shop = document.getElementById('shop');
    shop.innerHTML = "";
    gameData.talents.forEach(t => {
        shop.innerHTML += `
            <div class="shop-item">
                <div><strong>${t.name}</strong> (x${t.count})<br><small>Kos: RM${t.cost}</small></div>
                <button onclick="buyTalent(${t.id})" ${gameData.money < t.cost ? 'disabled' : ''}>Upah</button>
            </div>`;
    });
}

function updateUI() {
    document.getElementById('money').innerText = gameData.money;
    document.getElementById('followers').innerText = gameData.followers;
    document.getElementById('multiplier').innerText = gameData.multiplier;
    updateVisuals();
    renderShop();
}

function resetGame() {
    if(confirm("Padam semua progress?")) {
        gameData = JSON.parse(JSON.stringify(defaultData));
        saveGame();
        location.reload();
    }
}

// --- ENGINE ---
setInterval(() => {
    let autoGain = 0;
    gameData.talents.forEach(t => { autoGain += (t.count * t.power); });
    gameData.followers += (autoGain * gameData.multiplier);
    updateUI();
}, 1000);

setInterval(triggerRandomEvent, 10000); // Check event setiap 10 saat
setInterval(saveGame, 15000); // Auto-save setiap 15 saat

window.onload = loadGame;