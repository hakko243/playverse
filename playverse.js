
const COIN_KEY = "playverseCoins";
const MISSION_KEY = "playverseDailyMissions";
const XP_KEY = "playverseXP";
const GAMES_KEY = "playverseGamesPlayed";

const featuredGames = [
  { name: "Legends of Realm", category: "RPG", icon: "⚔", color: "linear-gradient(135deg,#526d3e,#26382d)" },
  { name: "Neon Rush", category: "Action", icon: "🏎", color: "linear-gradient(135deg,#913d82,#30264c)" },
  { name: "Kingdom Tactics", category: "Strategy", icon: "♜", color: "linear-gradient(135deg,#9b763d,#3b3024)" },
  { name: "Pixel Adventure", category: "Casual", icon: "👾", color: "linear-gradient(135deg,#347c87,#26364a)" },
  { name: "Shadow Hunter", category: "Action", icon: "🏹", color: "linear-gradient(135deg,#6b485e,#27283b)" },
  { name: "Mystic Garden", category: "Casual", icon: "🌿", color: "linear-gradient(135deg,#4d875b,#273c31)" },
  { name: "Dragon Legacy", category: "RPG", icon: "🐉", color: "linear-gradient(135deg,#a34e36,#392b31)" },
  { name: "Empire Builder", category: "Strategy", icon: "🏰", color: "linear-gradient(135deg,#a1844b,#38372c)" }
];

const missions = [
  {
    id: "play",
    icon: "🎮",
    title: "Mainkan satu game",
    description: "Mulai permainan apa pun di Playverse.",
    reward: 50
  },
  {
    id: "drama",
    icon: "🎬",
    title: "Jelajahi halaman Drama",
    description: "Temukan cerita favoritmu.",
    reward: 50
  },
  {
    id: "market",
    icon: "🛒",
    title: "Kunjungi Item Market",
    description: "Lihat item yang tersedia di market.",
    reward: 75
  },
  {
    id: "gacha",
    icon: "🎁",
    title: "Kunjungi Gacha",
    description: "Jelajahi hadiah dan item eksklusif.",
    reward: 75
  }
];

const toast = document.getElementById("toast");

function getCoins() {
  const value = localStorage.getItem(COIN_KEY);
  return value === null ? 0 : Math.max(0, Number(value) || 0);
}

function setCoins(amount) {
  localStorage.setItem(COIN_KEY, String(Math.max(0, amount)));
  updateWalletDisplay();
}

function updateWalletDisplay() {
  const coins = getCoins();

  document.getElementById("headerCoins").textContent =
    coins.toLocaleString("id-ID");

  document.getElementById("overviewCoins").textContent =
    coins.toLocaleString("id-ID");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getMissionState() {
  try {
    const saved = JSON.parse(localStorage.getItem(MISSION_KEY));

    if (saved && saved.date === getToday()) {
      return saved;
    }
  } catch (error) {
    console.warn("Data misi tidak dapat dibaca.");
  }

  const freshState = {
    date: getToday(),
    completed: []
  };

  localStorage.setItem(MISSION_KEY, JSON.stringify(freshState));
  return freshState;
}

function saveMissionState(state) {
  localStorage.setItem(MISSION_KEY, JSON.stringify(state));
}

function getXP() {
  return Number(localStorage.getItem(XP_KEY)) || 350;
}

function getGamesPlayed() {
  return Number(localStorage.getItem(GAMES_KEY)) || 12;
}

function updatePlayerStats() {
  const xp = getXP();
  const level = Math.floor(xp / 500) + 1;

  document.getElementById("totalXP").textContent =
    xp.toLocaleString("id-ID");

  document.getElementById("playerLevel").textContent =
    String(level).padStart(2, "0");

  document.getElementById("gamesPlayed").textContent =
    getGamesPlayed().toLocaleString("id-ID");
}

function renderMissions() {
  const state = getMissionState();
  const missionList = document.getElementById("missionList");

  missionList.innerHTML = missions.map(mission => {
    const isCompleted = state.completed.includes(mission.id);

    return `
      <div class="mission-item">
        <div class="mission-icon">${mission.icon}</div>

        <div class="mission-info">
          <strong>${mission.title}</strong>
          <p>${mission.description}</p>
          <span class="mission-reward">+${mission.reward} Coins</span>
        </div>

        <button
          class="claim-button"
          data-mission="${mission.id}"
          ${isCompleted ? "disabled" : ""}
        >
          ${isCompleted ? "✓ Selesai" : "Selesaikan"}
        </button>
      </div>
    `;
  }).join("");

  const completedCount = state.completed.length;
  const percentage = (completedCount / missions.length) * 100;

  document.getElementById("missionProgress").style.width =
    `${percentage}%`;

  document.getElementById("missionProgressText").textContent =
    `${completedCount} / ${missions.length} Completed`;

  missionList.querySelectorAll("[data-mission]").forEach(button => {
    button.addEventListener("click", () => {
      completeMission(button.dataset.mission);
    });
  });
}

function completeMission(missionId) {
  const mission = missions.find(item => item.id === missionId);
  if (!mission) return;

  const state = getMissionState();

  if (state.completed.includes(missionId)) {
    showToast("Misi ini sudah diselesaikan.");
    return;
  }

  state.completed.push(missionId);
  saveMissionState(state);

  setCoins(getCoins() + mission.reward);

  const newXP = getXP() + 50;
  localStorage.setItem(XP_KEY, String(newXP));

  updatePlayerStats();
  renderMissions();

  showToast(`Misi selesai! +${mission.reward} Coins dan +50 XP`);
}

function renderLibrary(filter = "All", keyword = "") {
  const grid = document.getElementById("libraryGrid");
  const empty = document.getElementById("gameEmpty");

  const normalizedKeyword = keyword.trim().toLowerCase();

  const filteredGames = featuredGames.filter(game => {
    const matchCategory =
      filter === "All" || game.category === filter;

    const matchKeyword =
      game.name.toLowerCase().includes(normalizedKeyword) ||
      game.category.toLowerCase().includes(normalizedKeyword);

    return matchCategory && matchKeyword;
  });

  empty.hidden = filteredGames.length > 0;

  grid.innerHTML = filteredGames.map(game => `
    <article class="library-card">
      <div class="library-art" style="background:${game.color}">
        ${game.icon}
      </div>

      <h3>${game.name}</h3>
      <p>${game.category} · PLAYVERSE</p>

      <button data-library-game="${game.name}">
        Play Game ↗
      </button>
    </article>
  `).join("");

  grid.querySelectorAll("[data-library-game]").forEach(button => {
    button.addEventListener("click", () => {
      playGame(button.dataset.libraryGame);
    });
  });
}

function playGame(gameName) {
  const currentGames = getGamesPlayed();
  localStorage.setItem(GAMES_KEY, String(currentGames + 1));

  updatePlayerStats();

  showToast(`${gameName} dipilih! Game ini belum terhubung ke permainan asli.`);
}

document.querySelectorAll("[data-game]").forEach(button => {
  button.addEventListener("click", () => {
    playGame(button.dataset.game);
  });
});

document.getElementById("libraryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  document.querySelectorAll(".library-filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderLibrary(
    button.dataset.filter,
    document.getElementById("gameSearch").value
  );
});

document.getElementById("gameSearch").addEventListener("input", event => {
  const activeFilter =
    document.querySelector(".library-filter.active")?.dataset.filter || "All";

  renderLibrary(activeFilter, event.target.value);
});

updateWalletDisplay();
updatePlayerStats();
renderMissions();
renderLibrary();
