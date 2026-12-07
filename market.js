
const STORAGE_KEY = "playverse_market_listings_v1";

const initialListings = [
  {
    id: "item-1",
    name: "Dragon Sword",
    category: "Weapon",
    icon: "⚔️",
    seller: "Player A",
    price: 500000,
    stock: 3,
    description: "Pedang legendaris dengan kekuatan naga.",
    createdAt: 1
  },
  {
    id: "item-2",
    name: "Dragon Sword",
    category: "Weapon",
    icon: "⚔️",
    seller: "Player B",
    price: 150000,
    stock: 5,
    description: "Pedang naga dengan harga spesial.",
    createdAt: 2
  },
  {
    id: "item-3",
    name: "Iron Armor",
    category: "Armor",
    icon: "🛡️",
    seller: "Player C",
    price: 250000,
    stock: 4,
    description: "Armor besi untuk perlindungan karakter.",
    createdAt: 3
  },
  {
    id: "item-4",
    name: "Shadow Armor",
    category: "Armor",
    icon: "🥋",
    seller: "Player D",
    price: 450000,
    stock: 2,
    description: "Armor dengan desain bayangan misterius.",
    createdAt: 4
  },
  {
    id: "item-5",
    name: "Power Ring",
    category: "Accessory",
    icon: "💍",
    seller: "Player E",
    price: 120000,
    stock: 7,
    description: "Cincin untuk meningkatkan kekuatan.",
    createdAt: 5
  },
  {
    id: "item-6",
    name: "Magic Crystal",
    category: "Material",
    icon: "💎",
    seller: "Player F",
    price: 75000,
    stock: 10,
    description: "Material untuk upgrade perlengkapan.",
    createdAt: 6
  }
];

const categoryIcons = {
  Weapon: "⚔️",
  Armor: "🛡️",
  Accessory: "💎",
  Material: "📦"
};

let listings = loadListings();
let selectedCategory = "Semua";
let searchQuery = "";
let sortMode = "newest";
let toastTimer;

// DOM
const itemGrid = document.getElementById("itemGrid");
const priceGrid = document.getElementById("priceGrid");
const emptyState = document.getElementById("emptyState");
const marketSearch = document.getElementById("marketSearch");
const sortSelect = document.getElementById("sortSelect");
const sellModal = document.getElementById("sellModal");
const buyModal = document.getElementById("buyModal");
const sellForm = document.getElementById("sellForm");
const buyForm = document.getElementById("buyForm");

// STORAGE
function loadListings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed.filter(item =>
          item &&
          typeof item.id === "string" &&
          typeof item.name === "string" &&
          typeof item.category === "string" &&
          Number.isFinite(Number(item.price)) &&
          Number.isFinite(Number(item.stock)) &&
          Number(item.price) > 0 &&
          Number(item.stock) >= 0
        );
      }
    }
  } catch (error) {
    console.warn("Data market tidak dapat dibaca:", error);
  }

  return initialListings.map(item => ({ ...item }));
}

function saveListings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  } catch (error) {
    showToast("Gagal menyimpan data di browser.");
  }
}

// FORMAT RUPIAH
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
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

// NORMALISASI NAMA ITEM
function normalizeName(name) {
  return String(name).trim().toLowerCase().replace(/\s+/g, " ");
}

// KELOMPOK PASAR BERDASARKAN ITEM DAN KATEGORI
function getMarketKey(item) {
  return `${item.category.toLowerCase()}::${normalizeName(item.name)}`;
}

function getActiveListings() {
  return listings.filter(item => Number(item.stock) > 0);
}

// MENGHITUNG HARGA PASAR
function calculateMarketPrice(item) {
  const matchingItems = getActiveListings().filter(other =>
    getMarketKey(other) === getMarketKey(item)
  );

  if (matchingItems.length === 0) {
    return null;
  }

  const total = matchingItems.reduce(
    (sum, other) => sum + Number(other.price),
    0
  );

  return Math.round(total / matchingItems.length);
}

// MENGHITUNG HARGA PASAR SEBELUM DAN SESUDAH LISTING
function getPreviousMarketPrice(item) {
  const matchingItems = getActiveListings().filter(other =>
    getMarketKey(other) === getMarketKey(item) &&
    other.id !== item.id
  );

  if (matchingItems.length === 0) return null;

  const total = matchingItems.reduce(
    (sum, other) => sum + Number(other.price),
    0
  );

  return Math.round(total / matchingItems.length);
}

// TOAST
function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// OVERVIEW
function renderOverview() {
  const active = getActiveListings();

  const totalStock = active.reduce(
    (sum, item) => sum + Number(item.stock),
    0
  );

  const uniqueItems = new Set(
    active.map(item => getMarketKey(item))
  );

  document.getElementById("totalListings").textContent =
    active.length.toLocaleString("id-ID");

  document.getElementById("totalStock").textContent =
    totalStock.toLocaleString("id-ID");

  document.getElementById("totalTypes").textContent =
    uniqueItems.size.toLocaleString("id-ID");
}

// LIVE MARKET PRICE
function renderPrices() {
  const active = getActiveListings();

  const groups = new Map();

  active.forEach(item => {
    const key = getMarketKey(item);

    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key).push(item);
  });

  const marketGroups = [...groups.values()]
    .sort((a, b) => a[0].name.localeCompare(b[0].name))
    .slice(0, 6);

  priceGrid.innerHTML = marketGroups.map(group => {
    const first = group[0];

    const average = Math.round(
      group.reduce((sum, item) => sum + Number(item.price), 0) /
      group.length
    );

    const cheapest = Math.min(
      ...group.map(item => Number(item.price))
    );

    const highest = Math.max(
      ...group.map(item => Number(item.price))
    );

    const spread = highest - cheapest;

    return `
      <article class="price-card">
        <div class="price-card-top">
          <div class="price-item-icon">
            ${categoryIcons[first.category] || "📦"}
          </div>

          <div>
            <div class="price-item-name">
              ${escapeHTML(first.name)}
            </div>

            <div class="price-category">
              ${escapeHTML(first.category)} · ${group.length} penjual
            </div>
          </div>
        </div>

        <div class="price-value">
          ${formatRupiah(average)}
        </div>

        <div class="price-info">
          <span>Rata-rata harga</span>
          <span class="price-change">
            ${group.length > 1 ? `${spread > 0 ? "↕" : "—"} ${formatRupiah(spread)}` : "1 penjual"}
          </span>
        </div>

        <div class="price-info" style="margin-top:8px">
          <span>Harga terendah</span>
          <strong>${formatRupiah(cheapest)}</strong>
        </div>
      </article>
    `;
  }).join("");

  if (marketGroups.length === 0) {
    priceGrid.innerHTML = `
      <p>Belum ada harga pasar yang tersedia.</p>
    `;
  }
}

// ITEM LIST
function renderItems() {
  let filtered = getActiveListings().filter(item => {
    const matchesCategory =
      selectedCategory === "Semua" ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery) ||
      item.seller.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  if (sortMode === "lowest") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortMode === "highest") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortMode === "stock") {
    filtered.sort((a, b) => b.stock - a.stock);
  } else {
    filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  emptyState.hidden = filtered.length > 0;

  itemGrid.innerHTML = filtered.map(item => {
    const marketPrice = calculateMarketPrice(item);

    return `
      <article class="item-card">

        <div class="item-art">
          <span class="item-category-tag">
            ${escapeHTML(item.category)}
          </span>

          ${categoryIcons[item.category] || "📦"}
        </div>

        <div class="item-content">
          <h3>${escapeHTML(item.name)}</h3>

          <p class="item-description">
            ${escapeHTML(item.description || "Tidak ada deskripsi item.")}
          </p>

          <div class="seller-row">
            <span class="seller-avatar">
              ${escapeHTML(item.seller.charAt(0).toUpperCase())}
            </span>
            <span>Seller: ${escapeHTML(item.seller)}</span>
          </div>

          <div class="item-bottom">
            <div>
              <div class="item-price">
                ${formatRupiah(item.price)}
              </div>

              <div class="item-stock">
                Stok: ${item.stock} · Pasar: ${formatRupiah(marketPrice || item.price)}
              </div>
            </div>

            <button
              class="buy-button"
              data-buy-id="${escapeHTML(item.id)}"
            >
              Beli
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// LISTING MILIK USER
function renderMyListings() {
  const tbody = document.getElementById("myListings");

  const mine = listings.filter(item =>
    item.seller.toLowerCase() === "user"
  );

  if (mine.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center;padding:25px">
          Kamu belum memiliki listing.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = mine.map(item => `
    <tr>
      <td>
        <strong>${escapeHTML(item.name)}</strong>
        <br>
        <small>${escapeHTML(item.category)}</small>
      </td>

      <td>${formatRupiah(item.price)}</td>

      <td>${item.stock}</td>

      <td class="${item.stock > 0 ? "status-active" : "status-empty"}">
        ${item.stock > 0 ? "● Aktif" : "● Habis"}
      </td>
    </tr>
  `).join("");
}

// RENDER SEMUA
function renderAll() {
  renderOverview();
  renderPrices();
  renderItems();
  renderMyListings();
}

// MODAL JUAL ITEM
function openSellModal() {
  sellModal.classList.add("show");
}

function closeSellModal() {
  sellModal.classList.remove("show");
}

document.getElementById("openSellButton")
  .addEventListener("click", openSellModal);

document.getElementById("openSellButton2")
  .addEventListener("click", openSellModal);

document.getElementById("closeSellButton")
  .addEventListener("click", closeSellModal);

// INFO HARGA SAAT INPUT NAMA
document.getElementById("itemName").addEventListener("input", updatePriceHint);
document.getElementById("itemCategory").addEventListener("change", updatePriceHint);

function updatePriceHint() {
  const name = normalizeName(document.getElementById("itemName").value);
  const category = document.getElementById("itemCategory").value;
  const hint = document.getElementById("priceHint");

  if (!name) {
    hint.textContent = "Harga pasar akan dihitung setelah listing dibuat.";
    return;
  }

  const matching = getActiveListings().filter(item =>
    getMarketKey(item) === `${category.toLowerCase()}::${name}`
  );

  if (matching.length === 0) {
    hint.textContent =
      "Belum ada pesaing untuk item ini. Harga listing kamu akan menjadi acuan awal pasar.";
    return;
  }

  const average = Math.round(
    matching.reduce((sum, item) => sum + Number(item.price), 0) /
    matching.length
  );

  hint.textContent =
    `Harga pasar saat ini: ${formatRupiah(average)} dari ${matching.length} listing aktif.`;
}

// TAMBAH LISTING
sellForm.addEventListener("submit", event => {
  event.preventDefault();

  const seller = document.getElementById("sellerName").value.trim();
  const name = document.getElementById("itemName").value.trim();
  const category = document.getElementById("itemCategory").value;
  const price = Number(document.getElementById("itemPrice").value);
  const stock = Number(document.getElementById("itemStock").value);
  const description = document.getElementById("itemDescription").value.trim();

  if (!seller || !name || !Number.isSafeInteger(price) ||
      price <= 0 || !Number.isSafeInteger(stock) ||
      stock < 1 || stock > 9999) {
    showToast("Periksa kembali data item dan harga.");
    return;
  }

  const newItem = {
    id: "item-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
    name,
    category,
    icon: categoryIcons[category] || "📦",
    seller,
    price,
    stock,
    description: description || "Tidak ada deskripsi item.",
    createdAt: Date.now()
  };

  listings.unshift(newItem);

  saveListings();
  renderAll();
  closeSellModal();
  sellForm.reset();

  document.getElementById("sellerName").value = "User";

  showToast(`${name} berhasil dipublikasikan!`);

  updatePriceHint();
});

// MODAL BELI
function openBuyModal(id) {
  const item = listings.find(entry => entry.id === id);

  if (!item || item.stock <= 0) {
    showToast("Stok item sudah habis.");
    return;
  }

  document.getElementById("buyListingId").value = id;
  document.getElementById("buyQuantity").value = 1;
  document.getElementById("buyQuantity").max = item.stock;

  document.getElementById("buyDetails").innerHTML = `
    <div class="buy-detail-card">
      <strong>${escapeHTML(item.name)}</strong>
      <p>Kategori: ${escapeHTML(item.category)}</p>
      <p>Penjual: ${escapeHTML(item.seller)}</p>
      <p>Harga satuan: ${formatRupiah(item.price)}</p>
      <p>Stok tersedia: ${item.stock}</p>
    </div>
  `;

  updatePurchaseTotal();

  buyModal.classList.add("show");
}

function closeBuyModal() {
  buyModal.classList.remove("show");
}

document.getElementById("closeBuyButton")
  .addEventListener("click", closeBuyModal);

function updatePurchaseTotal() {
  const id = document.getElementById("buyListingId").value;
  const item = listings.find(entry => entry.id === id);

  if (!item) return;

  const quantity = Math.max(
    1,
    Number(document.getElementById("buyQuantity").value) || 1
  );

  document.getElementById("purchaseTotal").textContent =
    formatRupiah(item.price * quantity);
}

document.getElementById("buyQuantity")
  .addEventListener("input", updatePurchaseTotal);

// KLIK TOMBOL BELI
itemGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-buy-id]");

  if (!button) return;

  openBuyModal(button.dataset.buyId);
});

// KONFIRMASI PEMBELIAN
buyForm.addEventListener("submit", event => {
  event.preventDefault();

  const id = document.getElementById("buyListingId").value;
  const item = listings.find(entry => entry.id === id);
  const quantity = Number(document.getElementById("buyQuantity").value);

  if (!item || !Number.isSafeInteger(quantity) ||
      quantity < 1 || quantity > item.stock) {
    showToast("Jumlah pembelian tidak valid.");
    return;
  }

  // Simulasi: stok penjual dikurangi.
  item.stock -= quantity;

  saveListings();
  renderAll();
  closeBuyModal();

  showToast(
    `Berhasil membeli ${quantity} ${item.name}. Stok penjual diperbarui.`
  );
});

// FILTER KATEGORI
document.getElementById("categoryFilter")
  .addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    document.querySelectorAll(".filter-button").forEach(filter => {
      filter.classList.toggle("active", filter === button);
    });

    renderItems();
  });

// SEARCH
marketSearch.addEventListener("input", () => {
  searchQuery = marketSearch.value.trim().toLowerCase();
  renderItems();
});

// SORT
sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  renderItems();
});

// TUTUP MODAL KETIKA KLIK AREA LUAR
[sellModal, buyModal].forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

// TUTUP MODAL DENGAN ESCAPE
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeSellModal();
    closeBuyModal();
  }
});

// JALANKAN MARKET
renderAll();
