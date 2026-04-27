// --- DATA PEMAIN ---
let gameData = {
    money: 0,
    multiplier: 1,
    ytSubs: 0,
    twSubs: 0,
    ytItems: [
        { id: 0, name: "Video Editor Pro", cost: 100, power: 2, count: 0 },
        { id: 1, name: "Content House", cost: 1500, power: 25, count: 0 }
    ],
    twItems: [
        { id: 0, name: "Top Tier PC", cost: 150, power: 3, count: 0 },
        { id: 1, name: "Stream Moderator", cost: 2000, power: 40, count: 0 }
    ]
};

// --- TABS LOGIC ---
function openTab(tabName) {
    let contents = document.querySelectorAll('.tab-content');
    let buttons = document.querySelectorAll('.tab-btn');
    
    contents.forEach(c => c.classList.remove('active'));
    buttons.forEach(b => b.classList.remove('active'));

    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// --- CORE ACTIONS ---
function recordVideo() {
    gameData.ytSubs += (5 * gameData.multiplier);
    updateUI();
}

function startStream() {
    gameData.twSubs += (5 * gameData.multiplier);
    updateUI();
}

function buyItem(type, id) {
    let items = (type === 'yt') ? gameData.ytItems : gameData.twItems;
    let item = items[id];

    if (gameData.money >= item.cost) {
        gameData.money -= item.cost;
        item.count++;
        item.cost = Math.floor(item.cost * 1.6);
        updateUI();
    }
}

// --- INCOME SYSTEM ---
setInterval(() => {
    // YouTube menjana AdSense (RM)
    let ytPower = gameData.ytItems.reduce((acc, i) => acc + (i.count * i.power), 0);
    gameData.ytSubs += (ytPower * gameData.multiplier);
    gameData.money += Math.floor(gameData.ytSubs / 100); // 100 subs = RM1 setiap saat

    // Twitch menjana Donations (RM)
    let twPower = gameData.twItems.reduce((acc, i) => acc + (i.count * i.power), 0);
    gameData.twSubs += (twPower * gameData.multiplier);
    gameData.money += Math.floor(gameData.twSubs / 50); // 50 followers = RM1 setiap saat (Twitch lebih lumayan)

    updateUI();
}, 1000);

// --- UI UPDATES ---
function updateUI() {
    document.getElementById('money').innerText = Math.floor(gameData.money);
    document.getElementById('multiplier').innerText = gameData.multiplier;
    document.getElementById('yt-subs').innerText = gameData.ytSubs;
    document.getElementById('tw-subs').innerText = gameData.twSubs;

    renderShop('yt', 'yt-shop');
    renderShop('tw', 'tw-shop');
}

function renderShop(type, containerId) {
    let items = (type === 'yt') ? gameData.ytItems : gameData.twItems;
    let container = document.getElementById(containerId);
    container.innerHTML = "";

    items.forEach((item, index) => {
        container.innerHTML += `
            <div class="shop-item ${type}-item">
                <div>
                    <strong>${item.name}</strong> (x${item.count})<br>
                    <small>Kos: RM${item.cost} | +${item.power} fans/s</small>
                </div>
                <button onclick="buyItem('${type}', ${index})" ${gameData.money < item.cost ? 'disabled' : ''}>Upah</button>
            </div>
        `;
    });
}

// --- SAVE SYSTEM ---
function saveGame() {
    localStorage.setItem("mogulSave", JSON.stringify(gameData));
}

function loadGame() {
    let saved = localStorage.getItem("mogulSave");
    if (saved) gameData = JSON.parse(saved);
    updateUI();
}

function resetGame() {
    if(confirm("Padam semua data?")) {
        localStorage.clear();
        location.reload();
    }
}

function doPrestige() {
    let totalFans = gameData.ytSubs + gameData.twSubs;
    if (totalFans >= 10000) {
        gameData.multiplier += 1;
        gameData.money = 0;
        gameData.ytSubs = 0;
        gameData.twSubs = 0;
        // Reset item counts
        gameData.ytItems.forEach(i => { i.count = 0; i.cost = 100; });
        gameData.twItems.forEach(i => { i.count = 0; i.cost = 150; });
        saveGame();
        alert("REBIRTH BERJAYA! Anda kini lebih viral!");
        updateUI();
    } else {
        alert("Perlu 10,000 jumlah peminat (YT + Twitch) untuk Rebirth!");
    }
}

window.onload = loadGame;
setInterval(saveGame, 30000); // Auto-save setiap 30 saat