
const games = {
  ml: {
    name: "Mobile Legends",
    product: "Diamonds",
    cover: "ml-cover",
    zone: true,
    packages: [
      { amount: "86 Diamonds", bonus: "Paket kecil", price: 20000 },
      { amount: "172 Diamonds", bonus: "Paket populer", price: 39000 },
      { amount: "257 Diamonds", bonus: "Paket hemat", price: 58000 },
      { amount: "344 Diamonds", bonus: "Paket pilihan", price: 77000 },
      { amount: "706 Diamonds", bonus: "Bonus menarik", price: 155000 },
      { amount: "1412 Diamonds", bonus: "Paket besar", price: 305000 }
    ]
  },

  pubg: {
    name: "PUBG Mobile",
    product: "Unknown Cash (UC)",
    cover: "pubg-cover",
    zone: false,
    packages: [
      { amount: "60 UC", bonus: "Paket kecil", price: 15000 },
      { amount: "325 UC", bonus: "Paket populer", price: 75000 },
      { amount: "660 UC", bonus: "Paket hemat", price: 149000 },
      { amount: "1800 UC", bonus: "Paket pilihan", price: 375000 },
      { amount: "3850 UC", bonus: "Bonus menarik", price: 749000 },
      { amount: "8100 UC", bonus: "Paket besar", price: 1499000 }
    ]
  },

  ff: {
    name: "Free Fire",
    product: "Diamonds",
    cover: "ff-cover",
    zone: false,
    packages: [
      { amount: "70 Diamonds", bonus: "Paket kecil", price: 10000 },
      { amount: "140 Diamonds", bonus: "Paket populer", price: 20000 },
      { amount: "355 Diamonds", bonus: "Paket hemat", price: 49000 },
      { amount: "720 Diamonds", bonus: "Paket pilihan", price: 99000 },
      { amount: "1450 Diamonds", bonus: "Bonus menarik", price: 195000 },
      { amount: "2180 Diamonds", bonus: "Paket besar", price: 290000 }
    ]
  },

  genshin: {
    name: "Genshin Impact",
    product: "Genesis Crystals",
    cover: "genshin-cover",
    zone: false,
    packages: [
      { amount: "60 Crystals", bonus: "Paket kecil", price: 16000 },
      { amount: "300 Crystals", bonus: "Paket populer", price: 79000 },
      { amount: "980 Crystals", bonus: "Paket hemat", price: 249000 },
      { amount: "1980 Crystals", bonus: "Paket pilihan", price: 479000 },
      { amount: "3280 Crystals", bonus: "Bonus menarik", price: 799000 },
      { amount: "6480 Crystals", bonus: "Paket besar", price: 1599000 }
    ]
  },

  valorant: {
    name: "Valorant",
    product: "Valorant Points",
    cover: "valo-cover",
    zone: false,
    packages: [
      { amount: "125 VP", bonus: "Paket kecil", price: 15000 },
      { amount: "420 VP", bonus: "Paket populer", price: 49000 },
      { amount: "700 VP", bonus: "Paket hemat", price: 79000 },
      { amount: "1375 VP", bonus: "Paket pilihan", price: 149000 },
      { amount: "2400 VP", bonus: "Bonus menarik", price: 249000 },
      { amount: "4000 VP", bonus: "Paket besar", price: 399000 }
    ]
  }
};

const COIN_KEY = "playverseCoins";
const HISTORY_KEY = "playverseTopupHistory";

let selectedGame = "ml";
let selectedPackage = null;

const $ = id => document.getElementById(id);

const formatRupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

function getBalance() {
  return Number(localStorage.getItem(COIN_KEY) || 0);
}

function updateBalance() {
  $("walletBalance").textContent = formatRupiah(getBalance());
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2500);
}

function renderPackages() {
  const game = games[selectedGame];

  $("packageGrid").innerHTML = game.packages.map((item, index) => `
    <button class="package-card ${selectedPackage === index ? "selected" : ""}"
      data-index="${index}" type="button">
      <span class="package-amount">${item.amount}</span>
      <span class="package-bonus">${item.bonus}</span>
      <span class="package-price">${formatRupiah(item.price)}</span>
    </button>
  `).join("");

  document.querySelectorAll(".package-card").forEach(card => {
    card.addEventListener("click", () => {
      selectedPackage = Number(card.dataset.index);
      renderPackages();
      updateSummary();
    });
  });
}

function selectGame(gameId) {
  if (!games[gameId]) return;

  selectedGame = gameId;
  selectedPackage = null;

  document.querySelectorAll(".game-card").forEach(card => {
    card.classList.toggle("selected", card.dataset.game === gameId);
  });

  const game = games[gameId];

  $("summaryGame").textContent = game.name;
  $("summaryProduct").textContent = game.product;
  $("summaryCover").textContent = gameId.toUpperCase();
  $("summaryCover").className = `mini-game-cover ${game.cover}`;

  $("zoneField").style.display = game.zone ? "block" : "none";
  $("userIdLabel").textContent = "User ID";

  $("userId").value = "";
  $("zoneId").value = "";

  if (gameId === "ml") {
    $("userId").placeholder = "Contoh: 12345678";
    $("zoneId").placeholder = "Contoh: 1234";
    $("accountHint").textContent = "Masukkan User ID dan Zone ID Mobile Legends.";
  } else if (gameId === "pubg") {
    $("userId").placeholder = "Masukkan Character ID";
    $("accountHint").textContent = "Masukkan Character ID PUBG Mobile.";
  } else if (gameId === "ff") {
    $("userId").placeholder = "Masukkan Player ID";
    $("accountHint").textContent = "Masukkan Player ID Free Fire.";
  } else if (gameId === "genshin") {
    $("userId").placeholder = "Masukkan UID";
    $("accountHint").textContent = "Masukkan UID dan pastikan server akun sesuai.";
  } else {
    $("userId").placeholder = "Masukkan Riot ID";
    $("accountHint").textContent = "Masukkan Riot ID sesuai ketentuan layanan top up.";
  }

  renderPackages();
  updateSummary();
}

function getPaymentName() {
  const selected = document.querySelector('input[name="payment"]:checked');
  const names = {
    wallet: "Saldo PLAYVERSE",
    qris: "QRIS",
    ewallet: "E-Wallet",
    bank: "Transfer Bank"
  };

  return names[selected?.value] || "Saldo PLAYVERSE";
}

function updateSummary() {
  const game = games[selectedGame];
  const item = selectedPackage === null
    ? null
    : game.packages[selectedPackage];

  const userId = $("userId").value.trim();
  const zoneId = $("zoneId").value.trim();

  $("summaryId").textContent = userId
    ? (game.zone && zoneId ? `${userId} (${zoneId})` : userId)
    : "-";

  $("summaryPackage").textContent = item ? item.amount : "Belum dipilih";
  $("summaryPayment").textContent = getPaymentName();
  $("summaryPrice").textContent = item ? formatRupiah(item.price) : "Rp 0";
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistory(data) {
  const history = getHistory();
  history.unshift(data);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
}

function renderHistory() {
  const history = getHistory();

  if (!history.length) {
    $("transactionList").innerHTML =
      '<div class="empty-history">Belum ada transaksi top up.</div>';
    return;
  }

  $("transactionList").innerHTML = history.map(item => `
    <div class="transaction-item">
      <div>
        <strong>${item.game} — ${item.amount}</strong>
        <small>${item.date} · ${item.payment}</small>
      </div>
      <div class="transaction-price">
        ${formatRupiah(item.price)}
        <div class="transaction-status">${item.status}</div>
      </div>
    </div>
  `).join("");
}

function openResult(success, title, message, detail) {
  $("resultIcon").textContent = success ? "✓" : "!";
  $("resultTitle").textContent = title;
  $("resultMessage").textContent = message;
  $("resultDetail").textContent = detail;
  $("resultModal").classList.add("show");
}

function checkout() {
  const game = games[selectedGame];
  const item = selectedPackage === null
    ? null
    : game.packages[selectedPackage];

  const userId = $("userId").value.trim();
  const zoneId = $("zoneId").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;

  if (!userId) {
    showToast("Masukkan ID akun game terlebih dahulu.");
    $("userId").focus();
    return;
  }

  if (game.zone && !zoneId) {
    showToast("Masukkan Zone ID terlebih dahulu.");
    $("zoneId").focus();
    return;
  }

  if (!item) {
    showToast("Pilih nominal top up terlebih dahulu.");
    return;
  }

  if (payment === "wallet" && getBalance() < item.price) {
    openResult(
      false,
      "Saldo Tidak Cukup",
      "Saldo PLAYVERSE kamu belum mencukupi.",
      `Saldo saat ini: ${formatRupiah(getBalance())}\nTotal pesanan: ${formatRupiah(item.price)}\n\nSilakan isi saldo terlebih dahulu.`
    );
    return;
  }

  if (payment !== "wallet") {
    openResult(
      false,
      "Pembayaran Belum Terhubung",
      "Metode pembayaran ini masih berupa tampilan demo.",
      `Metode: ${getPaymentName()}\nTotal: ${formatRupiah(item.price)}\n\nHubungkan payment gateway untuk menerima pembayaran sungguhan.`
    );
    return;
  }

  const newBalance = getBalance() - item.price;
  localStorage.setItem(COIN_KEY, String(newBalance));

  const transaction = {
    game: game.name,
    amount: item.amount,
    price: item.price,
    payment: getPaymentName(),
    date: new Date().toLocaleString("id-ID"),
    status: "Berhasil (Demo)"
  };

  saveHistory(transaction);
  updateBalance();
  renderHistory();

  openResult(
    true,
    "Pesanan Berhasil!",
    "Simulasi pembayaran berhasil dilakukan.",
    `Game: ${game.name}\nPlayer ID: ${userId}\n${game.zone ? "Zone ID: " + zoneId + "\n" : ""}Nominal: ${item.amount}\nPembayaran: ${getPaymentName()}\nTotal: ${formatRupiah(item.price)}\n\nSaldo tersisa: ${formatRupiah(newBalance)}`
  );
}

document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => selectGame(card.dataset.game));
});

document.querySelectorAll('input[name="payment"]').forEach(input => {
  input.addEventListener("change", updateSummary);
});

$("userId").addEventListener("input", updateSummary);
$("zoneId").addEventListener("input", updateSummary);
$("checkoutButton").addEventListener("click", checkout);

$("closeModal").addEventListener("click", () => {
  $("resultModal").classList.remove("show");
});

$("doneButton").addEventListener("click", () => {
  $("resultModal").classList.remove("show");
});

$("resultModal").addEventListener("click", event => {
  if (event.target === $("resultModal")) {
    $("resultModal").classList.remove("show");
  }
});

$("gameSearch").addEventListener("input", event => {
  const keyword = event.target.value.toLowerCase();

  document.querySelectorAll(".game-card").forEach(card => {
    const name = card.querySelector("strong").textContent.toLowerCase();
    card.style.display = name.includes(keyword) ? "" : "none";
  });
});

selectGame("ml");
updateBalance();
renderHistory();
