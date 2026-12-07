
// ========================================
// PLAYVERSE GACHA SYSTEM
// ========================================

const COIN_KEY = "playverseCoins";
const INVENTORY_KEY = "playverseGachaInventory";
const HISTORY_KEY = "playverseGachaHistory";
const PITY_KEY = "playverseGachaPity";

const SINGLE_COST = 100;
const TEN_COST = 900;
const PITY_LIMIT = 20;

// Saldo awal demo hanya digunakan jika belum ada saldo tersimpan.
if (localStorage.getItem(COIN_KEY) === null) {
  localStorage.setItem(COIN_KEY, "1000");
}

// ========================================
// REWARD DATABASE
// Total peluang = 100%
// ========================================

const rewards = [
  {
    id: "wooden-sword",
    name: "Wooden Sword",
    icon: "🗡️",
    rarity: "Common",
    rate: 30
  },
  {
    id: "small-potion",
    name: "Small Potion",
    icon: "🧪",
    rarity: "Common",
    rate: 30
  },
  {
    id: "iron-sword",
    name: "Iron Sword",
    icon: "⚔️",
    rarity: "Rare",
    rate: 13
  },
  {
    id: "silver-shield",
    name: "Silver Shield",
    icon: "🛡️",
    rarity: "Rare",
    rate: 12
  },
  {
    id: "magic-ring",
    name: "Magic Ring",
    icon: "💍",
    rarity: "Epic",
    rate: 5
  },
  {
    id: "dark-armor",
    name: "Dark Armor",
    icon: "🥋",
    rarity: "Epic",
    rate: 5
  },
  {
    id: "dragon-sword",
    name: "Dragon Sword",
    icon: "🐉",
    rarity: "Legendary",
    rate: 4
  },
  {
    id: "phoenix-blade",
    name: "Phoenix Blade",
    icon: "🔥",
    rarity: "Mythic",
    rate: 1
  }
];

// ========================================
// STATE
// ========================================

let inventory = loadData(INVENTORY_KEY, []);
let history = loadData(HISTORY_KEY, []);
let pityCount = Number(localStorage.getItem(PITY_KEY)) || 0;
let toastTimer;

// ========================================
// HELPERS
// ========================================

function loadData(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

function saveData() {
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory));
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  localStorage.setItem(PITY_KEY, String(pityCount));
}

function getCoins() {
  return Math.max(0, Number(localStorage.getItem(COIN_KEY)) || 0);
}

function setCoins(value) {
  localStorage.setItem(COIN_KEY, String(value));
  renderBalance();
}

function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function formatTime(value) {
  return new Date(value).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ========================================
// BALANCE
// ========================================

function renderBalance() {
  document.getElementById("coinBalance").textContent =
    formatNumber(getCoins());
}

// ========================================
// REWARD DISPLAY
// ========================================

function renderFeaturedRewards() {
  const grid = document.getElementById("rewardGrid");

  grid.innerHTML = rewards
    .slice()
    .sort((a, b) => {
      const order = {
        Mythic: 1,
        Legendary: 2,
        Epic: 3,
        Rare: 4,
        Common: 5
      };

      return order[a.rarity] - order[b.rarity];
    })
    .map(item => `
      <article class="reward-card">
        <div class="reward-art">${item.icon}</div>
        <div class="reward-info">
          <strong>${escapeHTML(item.name)}</strong>
          <small class="rarity-${item.rarity.toLowerCase()}">
            ${item.rarity.toUpperCase()}
          </small>
        </div>
      </article>
    `).join("");
}

// ========================================
// DROP SYSTEM
// ========================================

function randomReward() {
  // Setiap 20 pull tanpa Epic+ menjamin Epic atau lebih tinggi.
  if (pityCount >= PITY_LIMIT - 1) {
    const guaranteed = rewards.filter(item =>
      ["Epic", "Legendary", "Mythic"].includes(item.rarity)
    );

    return weightedRandom(guaranteed);
  }

  return weightedRandom(rewards);
}

function weightedRandom(pool) {
  const totalRate = pool.reduce((sum, item) => sum + item.rate, 0);

  let random = Math.random() * totalRate;

  for (const item of pool) {
    random -= item.rate;

    if (random < 0) {
      return item;
    }
  }

  return pool[pool.length - 1];
}

function updatePity(reward) {
  if (["Epic", "Legendary", "Mythic"].includes(reward.rarity)) {
    pityCount = 0;
  } else {
    pityCount++;
  }
}

// ========================================
// SUMMON
// ========================================

function summon(quantity) {
  const cost = quantity === 10 ? TEN_COST : SINGLE_COST;
  const balance = getCoins();

  if (balance < cost) {
    showToast("Saldo PLAYVERSE Coin tidak mencukupi!");
    return;
  }

  // Potong saldo sebelum hadiah diberikan.
  setCoins(balance - cost);

  const results = [];

  for (let i = 0; i < quantity; i++) {
    const reward = randomReward();

    updatePity(reward);

    results.push({
      ...reward,
      obtainedAt: Date.now() + i
    });

    addToInventory(reward);

    history.unshift({
      ...reward,
      obtainedAt: Date.now() + i
    });
  }

  history = history.slice(0, 50);

  saveData();
  renderAll();

  showResults(results);

  showToast(
    quantity === 10
      ? "10 hadiah berhasil dibuka!"
      : "Hadiah berhasil dibuka!"
  );
}

// ========================================
// INVENTORY
// ========================================

function addToInventory(reward) {
  const existing = inventory.find(item => item.id === reward.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    inventory.push({
      id: reward.id,
      name: reward.name,
      icon: reward.icon,
      rarity: reward.rarity,
      quantity: 1
    });
  }
}

function renderInventory() {
  const grid = document.getElementById("inventoryGrid");

  const totalItems = inventory.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  document.getElementById("inventoryCount").textContent =
    `${totalItems} Items`;

  if (inventory.length === 0) {
    grid.innerHTML = `
      <div class="empty-inventory">
        <span>🎒</span>
        <strong>Inventory masih kosong</strong>
        <p>Mulai summon untuk mendapatkan item pertamamu.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = inventory.map(item => `
    <article class="inventory-card">
      <div class="inventory-art">${item.icon}</div>

      <div class="inventory-info">
        <strong>${escapeHTML(item.name)}</strong>

        <small class="rarity-${item.rarity.toLowerCase()}">
          ${item.rarity.toUpperCase()}
        </small>

        <small>Jumlah: ${item.quantity}</small>
      </div>
    </article>
  `).join("");
}

// ========================================
// HISTORY
// ========================================

function renderHistory() {
  const table = document.getElementById("historyTable");

  if (history.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="3" class="empty-history">
          Belum ada riwayat summon.
        </td>
      </tr>
    `;
    return;
  }

  table.innerHTML = history.slice(0, 15).map(item => `
    <tr>
      <td>
        ${item.icon}
        <strong>${escapeHTML(item.name)}</strong>
      </td>

      <td>
        <span class="rarity-${item.rarity.toLowerCase()}">
          ${item.rarity}
        </span>
      </td>

      <td>${formatTime(item.obtainedAt)}</td>
    </tr>
  `).join("");
}

// ========================================
// PITY
// ========================================

function renderPity() {
  document.getElementById("pityCount").textContent =
    `${pityCount}/${PITY_LIMIT}`;
}

// ========================================
// RESULT MODAL
// ========================================

function showResults(results) {
  const overlay = document.getElementById("resultOverlay");
  const grid = document.getElementById("resultGrid");

  document.getElementById("resultTitle").textContent =
    results.length === 10 ? "10 Summon Rewards!" : "Your Reward!";

  grid.innerHTML = results.map(item => `
    <article class="result-item ${item.rarity.toLowerCase()}">
      <div class="result-art">${item.icon}</div>
      <strong>${escapeHTML(item.name)}</strong>
      <small>${item.rarity.toUpperCase()}</small>
    </article>
  `).join("");

  overlay.classList.add("show");
}

function closeResults() {
  document.getElementById("resultOverlay").classList.remove("show");
}

// ========================================
// RENDER ALL
// ========================================

function renderAll() {
  renderBalance();
  renderFeaturedRewards();
  renderInventory();
  renderHistory();
  renderPity();
}

// ========================================
// EVENT LISTENERS
// ========================================

document.getElementById("singlePull").addEventListener("click", () => {
  summon(1);
});

document.getElementById("tenPull").addEventListener("click", () => {
  summon(10);
});

document.getElementById("closeResult").addEventListener("click", closeResults);
document.getElementById("resultConfirm").addEventListener("click", closeResults);

document.getElementById("resultOverlay").addEventListener("click", event => {
  if (event.target.id === "resultOverlay") {
    closeResults();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeResults();
  }
});

// Sinkronkan tampilan saldo jika berubah dari tab lain.
window.addEventListener("storage", event => {
  if (event.key === COIN_KEY) {
    renderBalance();
  }
});

// ========================================
// INITIALIZE
// ========================================

renderAll();
