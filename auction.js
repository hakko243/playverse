
document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".auction-card");
  const modal = document.getElementById("bidModal");
  const closeModal = document.getElementById("closeModal");
  const confirmBid = document.getElementById("confirmBid");

  const modalItemName = document.getElementById("modalItemName");
  const modalCurrentBid = document.getElementById("modalCurrentBid");
  const bidAmount = document.getElementById("bidAmount");
  const minimumHint = document.getElementById("minimumHint");

  const bidHistory = document.getElementById("bidHistory");
  const liveCount = document.getElementById("liveCount");
  const toast = document.getElementById("toast");

  let selectedCard = null;
  let toastTimer;

  const currentUser = "You";

  function formatRupiah(value) {
    return "Rp " + Number(value).toLocaleString("id-ID");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  // =========================
  // COUNTDOWN SYSTEM
  // =========================

  cards.forEach(card => {
    card.remainingTime = Number(card.dataset.duration);
    card.ended = false;
  });

  function updateCountdown() {
    let activeAuctions = 0;

    cards.forEach(card => {

      if (card.ended) return;

      if (card.remainingTime <= 0) {
        card.remainingTime = 0;
        card.ended = true;

        card.querySelector(".countdown").textContent = "ENDED";

        const button = card.querySelector(".bid-button");
        button.textContent = "Auction Ended";
        button.disabled = true;

        button.style.background = "#e5e5e5";
        button.style.cursor = "not-allowed";

        showToast(
          "Lelang " +
          card.querySelector("h3").textContent +
          " telah berakhir."
        );

        return;
      }

      activeAuctions++;

      const hours = Math.floor(card.remainingTime / 3600);
      const minutes = Math.floor((card.remainingTime % 3600) / 60);
      const seconds = card.remainingTime % 60;

      const time =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

      card.querySelector(".countdown").textContent = time;

      card.remainingTime--;
    });

    liveCount.textContent = String(activeAuctions).padStart(2, "0");
  }

  updateCountdown();

  setInterval(updateCountdown, 1000);

  // =========================
  // OPEN BID MODAL
  // =========================

  cards.forEach(card => {

    const button = card.querySelector(".bid-button");

    button.addEventListener("click", () => {

      if (card.ended) return;

      selectedCard = card;

      const itemName = card.querySelector("h3").textContent;
      const currentPrice = Number(card.dataset.price);
      const minimumBid = Number(card.dataset.minimum);

      modalItemName.textContent = itemName;
      modalCurrentBid.textContent = formatRupiah(currentPrice);

      bidAmount.value = "";
      bidAmount.min = currentPrice + minimumBid;

      minimumHint.textContent =
        "Minimal penawaran: " +
        formatRupiah(currentPrice + minimumBid);

      modal.classList.add("show");
    });

  });

  // =========================
  // CLOSE MODAL
  // =========================

  closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
    selectedCard = null;
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
      selectedCard = null;
    }
  });

  // =========================
  // CONFIRM BID
  // =========================

  confirmBid.addEventListener("click", () => {

    if (!selectedCard) return;

    if (selectedCard.ended) {
      showToast("Lelang sudah berakhir.");
      return;
    }

    const currentPrice = Number(selectedCard.dataset.price);
    const minimumBid = Number(selectedCard.dataset.minimum);
    const newBid = Number(bidAmount.value);

    if (!Number.isFinite(newBid) || newBid <= 0) {
      showToast("Masukkan nominal penawaran yang valid.");
      return;
    }

    if (newBid < currentPrice + minimumBid) {
      showToast(
        "Penawaran minimal " +
        formatRupiah(currentPrice + minimumBid)
      );
      return;
    }

    // Update harga tertinggi
    selectedCard.dataset.price = newBid;

    selectedCard.querySelector(".current-bid").textContent =
      formatRupiah(newBid);

    selectedCard.querySelector(".highest-bidder").textContent =
      currentUser;

    // Tambahkan riwayat bid
    const row = document.createElement("tr");

    const itemCell = document.createElement("td");
    const bidderCell = document.createElement("td");
    const amountCell = document.createElement("td");
    const statusCell = document.createElement("td");

    itemCell.textContent =
      selectedCard.querySelector("h3").textContent;

    bidderCell.textContent = currentUser;
    amountCell.textContent = formatRupiah(newBid);

    const status = document.createElement("span");
    status.className = "status-active";
    status.textContent = "Highest Bid";

    statusCell.appendChild(status);

    row.append(
      itemCell,
      bidderCell,
      amountCell,
      statusCell
    );

    // Perbarui status bid sebelumnya untuk item yang sama
    Array.from(bidHistory.querySelectorAll("tr")).forEach(oldRow => {
      if (
        oldRow.cells[0]?.textContent === itemCell.textContent
      ) {
        const oldStatus = oldRow.cells[3]?.querySelector("span");

        if (oldStatus) {
          oldStatus.textContent = "Outbid";
          oldStatus.style.background = "#f1f1f1";
          oldStatus.style.color = "#777";
        }
      }
    });

    bidHistory.prepend(row);

    modal.classList.remove("show");
    selectedCard = null;

    showToast("Penawaran berhasil dimasukkan!");

  });

});
