
const COIN_KEY = "playverseCoins";
const REWARD_KEY = "playverseDailyReward";

const rewards = [
  { day: 1, coins: 50 },
  { day: 2, coins: 75 },
  { day: 3, coins: 100 },
  { day: 4, coins: 125 },
  { day: 5, coins: 150 },
  { day: 6, coins: 200 },
  { day: 7, coins: 500 }
];

const $ = id => document.getElementById(id);

function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dayDifference(first, second) {
  const a = dateFromKey(first);
  const b = dateFromKey(second);
  return Math.round((b - a) / 86400000);
}

function getData() {
  try {
    return JSON.parse(localStorage.getItem(REWARD_KEY)) || {
      lastClaim: null,
      streak: 0,
      weekClaims: [],
      history: []
    };
  } catch {
    return {
      lastClaim: null,
      streak: 0,
      weekClaims: [],
      history: []
    };
  }
}

function saveData(data) {
  localStorage.setItem(REWARD_KEY, JSON.stringify(data));
}

function getCoins() {
  return Number(localStorage.getItem(COIN_KEY) || 0);
}

function updateWallet() {
  $("walletBalance").textContent =
    `${getCoins().toLocaleString("id-ID")} Coins`;
}

function formatDate(dateString) {
  return dateFromKey(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getCurrentDay(data) {
  return data.weekClaims.length + 1;
}

function canClaim(data) {
  return data.lastClaim !== todayKey();
}

function updateRewardCards(data) {
  const currentDay = getCurrentDay(data);
  const cards = document.querySelectorAll(".reward-day");

  cards.forEach((card, index) => {
    const day = index + 1;
    const status = card.querySelector(".day-status");

    card.classList.remove("available", "claimed");

    if (data.weekClaims.includes(day)) {
      card.classList.add("claimed");
      status.textContent = "✓ CLAIMED";
    } else if (day === currentDay && canClaim(data)) {
      card.classList.add("available");
      status.textContent = "AVAILABLE";
    } else {
      status.textContent = "LOCKED";
    }
  });
}

function updateInterface() {
  const data = getData();
  const claimed = data.weekClaims.length;
  const currentDay = getCurrentDay(data);
  const available = canClaim(data) && currentDay <= 7;

  $("streakNumber").textContent = data.streak;
  $("streakText").textContent = data.streak;
  $("claimedNumber").textContent = `${claimed}/7`;
  $("currentDate").textContent = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  $("progressText").textContent = `${claimed} / 7 Days`;
  $("progressFill").style.width = `${(claimed / 7) * 100}%`;

  updateRewardCards(data);

  if (available) {
    const reward = rewards[currentDay - 1];

    $("claimTitle").textContent = `Day ${currentDay} reward is ready!`;
    $("claimDescription").textContent =
      `Kamu bisa mendapatkan ${reward.coins} Coins hari ini.`;

    $("claimButton").disabled = false;
    $("claimButton").innerHTML = `Claim ${reward.coins} Coins <span>→</span>`;
  } else {
    $("claimTitle").textContent = "Reward sudah diklaim!";
    $("claimDescription").textContent =
      "Kembali lagi besok untuk mengambil hadiah berikutnya.";

    $("claimButton").disabled = true;
    $("claimButton").textContent = "Already Claimed ✓";
  }

  renderHistory(data);
  updateWallet();
}

function claimReward() {
  const data = getData();

  if (!canClaim(data)) {
    showToast("Kamu sudah klaim reward hari ini!");
    return;
  }

  const currentDay = getCurrentDay(data);

  if (currentDay > 7) {
    showToast("Reward mingguan sudah selesai!");
    return;
  }

  const today = todayKey();

  if (data.lastClaim) {
    const difference = dayDifference(data.lastClaim, today);

    if (difference > 1) {
      // Login terputus: mulai kembali dari hari pertama.
      data.streak = 0;
      data.weekClaims = [];
    }
  }

  const day = getCurrentDay(data);
  const reward = rewards[day - 1];

  if (!reward) return;

  const newCoins = getCoins() + reward.coins;

  localStorage.setItem(COIN_KEY, String(newCoins));

  data.streak += 1;
  data.lastClaim = today;
  data.weekClaims.push(day);

  data.history.unshift({
    day,
    coins: reward.coins,
    date: today
  });

  data.history = data.history.slice(0, 30);

  saveData(data);

  $("claimedAmount").textContent = `+${reward.coins} Coins`;
  $("rewardModal").classList.add("show");

  updateInterface();
}

function renderHistory(data) {
  if (!data.history.length) {
    $("historyList").innerHTML = `
      <div class="empty-history">
        <span>🎁</span>
        <p>Belum ada hadiah yang diklaim.</p>
      </div>
    `;
    return;
  }

  $("historyList").innerHTML = data.history.map(item => `
    <div class="history-item">
      <div class="history-left">
        <div class="history-icon">🪙</div>
        <div>
          <strong>Daily Reward — Day ${item.day}</strong>
          <small>${formatDate(item.date)}</small>
        </div>
      </div>
      <div class="history-amount">+${item.coins} Coins</div>
    </div>
  `).join("");
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2500);
}

$("claimButton").addEventListener("click", claimReward);

$("closeModal").addEventListener("click", () => {
  $("rewardModal").classList.remove("show");
});

$("doneButton").addEventListener("click", () => {
  $("rewardModal").classList.remove("show");
});

$("rewardModal").addEventListener("click", event => {
  if (event.target === $("rewardModal")) {
    $("rewardModal").classList.remove("show");
  }
});

updateInterface();
