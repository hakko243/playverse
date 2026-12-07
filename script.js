
document.addEventListener("DOMContentLoaded", () => {

  const toast = document.getElementById("toast");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  let toastTimer;

  // =========================
  // SISTEM NOTIFIKASI TOAST
  // =========================
  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // =========================
  // NAVIGASI BAWAH
  // =========================
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navItems.forEach((nav) => {
        nav.classList.remove("active");
      });

      item.classList.add("active");

      const page = item.dataset.page;

      const pageNames = {
        home: "Home",
        drama: "Drama",
        playverse: "Playverse",
        market: "Market",
        profile: "Profile"
      };

      showToast(`Menu ${pageNames[page] || page} dipilih.`);
    });
  });

  // =========================
  // QUICK ACTIONS
  // =========================
  document.querySelectorAll(".action[data-page]").forEach((button) => {
    button.addEventListener("click", () => {

      const page = button.dataset.page;

      const pageNames = {
        auction: "Auction",
        market: "Item Market",
        gacha: "Gacha",
        topup: "Top Up",
        reward: "Daily Reward",
        story: "Interactive Story"
      };

      showToast(
        `${pageNames[page] || page} akan segera tersedia.`
      );
    });
  });

  // =========================
  // WALLET BUTTONS
  // =========================
  document.querySelectorAll("[data-wallet-action]").forEach((button) => {

    button.addEventListener("click", () => {

      const action = button.dataset.walletAction;

      if (action === "topup") {
        showToast("Fitur Top Up Saldo akan segera tersedia.");
      }

      if (action === "history") {
        showToast("Riwayat transaksi akan segera tersedia.");
      }

    });

  });

  // =========================
  // SEE ALL BUTTON
  // =========================
  document.querySelectorAll(".text-link[data-page]").forEach((button) => {

    button.addEventListener("click", () => {

      const page = button.dataset.page;

      if (page === "drama") {
        showToast("Menampilkan halaman semua drama.");
      } else {
        showToast(`Membuka halaman ${page}.`);
      }

    });

  });

  // =========================
  // CONTINUE WATCHING
  // =========================
  const continueButton = document.querySelector(
    '[data-action="continue"]'
  );

  if (continueButton) {

    continueButton.addEventListener("click", () => {
      showToast("Melanjutkan drama dari Episode 10.");
    });

  }

  // =========================
  // DRAMA CARD
  // =========================
  document.querySelectorAll(".drama-card[data-drama]").forEach((card) => {

    card.addEventListener("click", () => {

      const dramaTitle = card.dataset.drama;

      showToast(`Drama "${dramaTitle}" dipilih.`);

    });

  });

  // =========================
  // HELP BUTTON
  // =========================
  const helpButton = document.getElementById("helpButton");

  if (helpButton) {

    helpButton.addEventListener("click", () => {
      showToast("Pusat bantuan PLAYVERSE akan segera tersedia.");
    });

  }

  // =========================
  // PROFILE BUTTON
  // =========================
  const profileButton = document.querySelector(".profile-button");

  if (profileButton) {

    profileButton.addEventListener("click", () => {
      showToast("Menu profil akan segera tersedia.");
    });

  }

  // =========================
  // SEARCH SYSTEM
  // =========================
  function filterContent(keyword) {

    const query = keyword.trim().toLowerCase();

    const dramaCards = document.querySelectorAll(".drama-card");
    const actionButtons = document.querySelectorAll(".action");

    // Filter drama
    dramaCards.forEach((card) => {

      const title = card.dataset.drama || card.textContent;

      const isMatch = title.toLowerCase().includes(query);

      card.hidden = query !== "" && !isMatch;

    });

    // Filter menu
    actionButtons.forEach((button) => {

      const isMatch = button.textContent.toLowerCase().includes(query);

      button.hidden = query !== "" && !isMatch;

    });

  }

  if (searchInput) {

    searchInput.addEventListener("input", () => {
      filterContent(searchInput.value);
    });

  }

  // Mencegah halaman reload saat search
  if (searchForm) {

    searchForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const query = searchInput.value.trim();

      if (!query) {
        showToast("Masukkan kata kunci pencarian terlebih dahulu.");
        return;
      }

      filterContent(query);

      showToast(`Hasil pencarian untuk "${query}".`);

    });

  }

  // =========================
  // KEYBOARD ESCAPE
  // =========================
  if (searchInput) {

    searchInput.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {

        searchInput.value = "";

        filterContent("");

        searchInput.blur();

      }

    });

  }

});
