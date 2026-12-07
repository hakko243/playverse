
const COIN_KEY = "playverseCoins";
const XP_KEY = "playverseXP";
const GAMES_KEY = "playverseGamesPlayed";
const INVENTORY_KEY = "playverseGachaInventory";
const HISTORY_KEY = "playverseGachaHistory";
const PROFILE_KEY = "playverseProfile";
const SETTINGS_KEY = "playverseProfileSettings";

const toast = document.getElementById("toast");

const defaultProfile = {
  name: "Player One",
  username: "playerone",
  email: "",
  avatar: "U",
  playerId: "PV-000001",
  joined: new Date().toISOString()
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function getProfile() {
  return {
    ...defaultProfile,
    ...readStorage(PROFILE_KEY, {})
  };
}

function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function getCoins() {
  return Math.max(0, Number(localStorage.getItem(COIN_KEY)) || 0);
}

function getXP() {
  return Math.max(0, Number(localStorage.getItem(XP_KEY)) || 350);
}

function getGames() {
  return Math.max(0, Number(localStorage.getItem(GAMES_KEY)) || 0);
}

function formatNumber(value) {
  return Number(value).toLocaleString("id-ID");
}

function updateWallet() {
  const coins = formatNumber(getCoins());

  document.getElementById("headerCoins").textContent = coins;
  document.getElementById("profileCoins").textContent = coins;
}

function renderProfile() {
  const profile = getProfile();

  document.getElementById("profileName").textContent = profile.name;
  document.getElementById("profileUsername").textContent = "@" + profile.username;
  document.getElementById("profileAvatar").textContent =
    (profile.avatar || profile.name.charAt(0)).slice(0, 2).toUpperCase();

  document.getElementById("playerId").textContent =
    "ID: " + profile.playerId;

  document.getElementById("detailName").textContent = profile.name;
  document.getElementById("detailUsername").textContent = "@" + profile.username;
  document.getElementById("detailEmail").textContent =
    profile.email || "Not added";

  const joined = new Date(profile.joined);

  document.getElementById("joinedDate").textContent =
    Number.isNaN(joined.getTime())
      ? "December 2026"
      : joined.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric"
        });
}

function renderStats() {
  const xp = getXP();
  const level = Math.floor(xp / 500) + 1;
  const currentLevelXP = xp % 500;
  const percentage = (currentLevelXP / 500) * 100;

  document.getElementById("profileXP").textContent = formatNumber(xp);
  document.getElementById("profileLevel").textContent = `LV. ${String(level).padStart(2, "0")}`;
  document.getElementById("profileGames").textContent = formatNumber(getGames());

  document.getElementById("levelBadge").textContent =
    `LV. ${String(level).padStart(2, "0")}`;

  document.getElementById("currentLevelLabel").textContent =
    `Level ${level}`;

  document.getElementById("nextLevelLabel").textContent =
    `LV. ${String(level + 1).padStart(2, "0")}`;

  document.getElementById("xpFill").style.width = `${percentage}%`;

  document.getElementById("xpCurrent").textContent =
    `${formatNumber(currentLevelXP)} / 500 XP`;

  document.getElementById("xpTarget").textContent =
    `${formatNumber((level * 500))} XP total`;
}

// INVENTORY
function getInventoryItems() {
  const inventory = readStorage(INVENTORY_KEY, []);

  if (!Array.isArray(inventory)) return [];

  return inventory.map(item => {
    if (typeof item === "string") {
      return {
        name: item,
        rarity: "Common",
        icon: "🎁",
        quantity: 1
      };
    }

    return {
      name: item.name || item.title || item.itemName || item.id || "Unknown Item",
      rarity: item.rarity || item.tier || "Common",
      icon: item.icon || item.emoji || "🎁",
      quantity: Number(item.quantity || item.amount || 1)
    };
  });
}

function renderInventory() {
  const items = getInventoryItems();

  const grid = document.getElementById("inventoryGrid");
  const empty = document.getElementById("emptyInventory");

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  document.getElementById("inventoryCount").textContent =
    formatNumber(totalItems);

  empty.hidden = items.length > 0;

  grid.innerHTML = items.slice(0, 12).map(item => `
    <article class="inventory-item">
      <div class="item-art ${item.rarity}">${item.icon}</div>
      <strong title="${escapeHTML(item.name)}">${escapeHTML(item.name)}</strong>
      <span class="item-rarity">${escapeHTML(item.rarity)} · x${item.quantity}</span>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// ACTIVITY HISTORY
function renderActivity() {
  const history = readStorage(HISTORY_KEY, []);
  const list = document.getElementById("activityList");
  const empty = document.getElementById("emptyActivity");

  if (!Array.isArray(history) || history.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;

  list.innerHTML = history.slice(0, 6).map(item => {
    const name = item.name || item.itemName || item.title || "Gacha Item";
    const rarity = item.rarity || item.tier || "Common";
    const dateValue = item.date || item.timestamp || item.createdAt;
    const date = dateValue ? new Date(dateValue) : null;

    const dateText = date && !Number.isNaN(date.getTime())
      ? date.toLocaleString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric"
        })
      : "Gacha activity";

    return `
      <div class="activity-item">
        <div class="activity-icon">🎁</div>
        <div class="activity-info">
          <strong>Obtained ${escapeHTML(name)}</strong>
          <small>${escapeHTML(rarity)} · ${escapeHTML(dateText)}</small>
        </div>
        <span class="activity-reward">GACHA</span>
      </div>
    `;
  }).join("");
}

// EDIT PROFILE
const editModal = document.getElementById("editModal");

function openEditModal() {
  const profile = getProfile();

  document.getElementById("editName").value = profile.name;
  document.getElementById("editUsername").value = profile.username;
  document.getElementById("editEmail").value = profile.email;
  document.getElementById("editAvatar").value = profile.avatar;

  editModal.classList.add("show");
  editModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeEditModal() {
  editModal.classList.remove("show");
  editModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("openEdit").addEventListener("click", openEditModal);
document.getElementById("closeEdit").addEventListener("click", closeEditModal);

editModal.addEventListener("click", event => {
  if (event.target.dataset.close === "true") {
    closeEditModal();
  }
});

document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();

  const profile = getProfile();

  profile.name = document.getElementById("editName").value.trim();
  profile.username = document.getElementById("editUsername").value
    .trim()
    .replace(/^@/, "")
    .replace(/\s+/g, "")
    .toLowerCase();

  profile.email = document.getElementById("editEmail").value.trim();

  profile.avatar = document.getElementById("editAvatar").value
    .trim()
    .slice(0, 2)
    .toUpperCase() || profile.name.charAt(0).toUpperCase();

  if (!profile.name || !profile.username) {
    showToast("Nama dan username wajib diisi.");
    return;
  }

  saveProfile(profile);
  renderProfile();
  closeEditModal();
  showToast("Profil berhasil diperbarui!");
});

// SHARE PROFILE
document.getElementById("shareProfile").addEventListener("click", async () => {
  const profile = getProfile();

  const shareText =
    `Profil PLAYVERSE\n${profile.name} (@${profile.username})\nPlayer ID: ${profile.playerId}`;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "PLAYVERSE Profile",
        text: shareText
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      showToast("Informasi profil berhasil disalin!");
    } else {
      showToast("Fitur berbagi tidak tersedia di browser ini.");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      showToast("Tidak dapat membagikan profil.");
    }
  }
});

// SETTINGS
const defaultSettings = {
  notifications: true,
  sound: true
};

function getSettings() {
  return {
    ...defaultSettings,
    ...readStorage(SETTINGS_KEY, {})
  };
}

function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function renderSettings() {
  const settings = getSettings();

  document.getElementById("notificationValue").textContent =
    settings.notifications ? "ON" : "OFF";

  document.getElementById("soundValue").textContent =
    settings.sound ? "ON" : "OFF";
}

document.getElementById("notificationSetting").addEventListener("click", () => {
  const settings = getSettings();
  settings.notifications = !settings.notifications;

  saveSettings(settings);
  renderSettings();

  showToast(
    settings.notifications
      ? "Notifikasi diaktifkan."
      : "Notifikasi dimatikan."
  );
});

document.getElementById("soundSetting").addEventListener("click", () => {
  const settings = getSettings();
  settings.sound = !settings.sound;

  saveSettings(settings);
  renderSettings();

  showToast(
    settings.sound
      ? "Sound effects diaktifkan."
      : "Sound effects dimatikan."
  );
});

// LOGOUT DEMO
document.getElementById("logoutButton").addEventListener("click", () => {
  showToast("Belum ada sistem login yang terhubung.");
});

// INITIALIZATION
function initializeProfile() {
  if (!localStorage.getItem(PROFILE_KEY)) {
    saveProfile(defaultProfile);
  }

  updateWallet();
  renderProfile();
  renderStats();
  renderInventory();
  renderActivity();
  renderSettings();
}

initializeProfile();
