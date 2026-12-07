
const dramas = [
  {
    id: 1,
    title: "DARI PETANI JADI SUAMI SANG PERMAISURI",
    genre: ["Romance", "Comedy"],
    rating: "9.8",
    episodes: 24,
    tag: "ORIGINAL",
    poster: "petani.jpeg",
    synopsis: "mengisahkan sang dokter sejarah yang terlempar ke dunia kuno sebagai petani biasa"
  },
  {
    id: 2,
    title: "kembali nya sang pewaris",
    genre: ["Thriller", "Mystery"],
    rating: "9.7",
    episodes: 20,
    tag: "MYSTERY",
    poster: "kembalinya sang pewaris.jpg",
    synopsis: "kembali nya sang pewaris"
  },
  {
    id: 3,
    title: "istriku tiga takdirku gila",
    genre: ["Romance", "Action"],
    rating: "9.6",
    episodes: 30,
    tag: "POPULAR",
    poster: "dracin(1).jpeg",
    synopsis: "seorang pria modern terlempar ke masa lalu dan dipaksa menikahi 3 perempuan dari latar belakang yang berbeda."
  },
  {
    id: 4,
    title: "satu dewa perang tujuh ratu",
    genre: ["Romance", "Action"],
    rating: "9.5",
    episodes: 28,
    tag: "TRENDING",
    poster: "satu raja.webp",
    synopsis: "raja dunia bawah bernama lin wuya yang kembali menyelidiki tragedi pembantaian keluarganya."
  },
  {
    id: 5,
    title: "supermarket kiamat",
    genre: ["Comedy", "Romance"],
    rating: "9.4",
    episodes: 22,
    tag: "COMEDY",
    poster: "1.jpeg",
    synopsis: "Zhang Xiao yang terlempar ke dunia akhir zaman penuh kelaparan dan mendapatkan kekuatan sistem supermarket."
  },
  {
    id: 6,
    title: "mata keberuntungan",
    genre: ["Action", "Fantasy"],
    rating: "9.8",
    episodes: 36,
    tag: "TOP RATED",
    poster: "2.jpeg",
    synopsis: "Seorang pemuda yang memergoki pacar nya berselingkuh dalam insiden tersebut ia terluka oleh pecahan giok dan mendapatkan kekuatan dapat melihat keaslian dan menilai harga barang antik."
  }
];

const dramaGrid = document.getElementById("dramaGrid");
const searchInput = document.getElementById("searchInput");
const filterList = document.getElementById("filterList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("dramaModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalSynopsis = document.getElementById("modalSynopsis");
const episodeList = document.getElementById("episodeList");
const episodeCount = document.getElementById("episodeCount");

const toast = document.getElementById("toast");

let activeFilter = "All";
let selectedDrama = null;

function renderDramas() {
  const keyword = searchInput.value.toLowerCase().trim();

  const filtered = dramas.filter(drama => {
    const matchesGenre =
      activeFilter === "All" ||
      drama.genre.includes(activeFilter);

    const matchesSearch =
      drama.title.toLowerCase().includes(keyword) ||
      drama.genre.join(" ").toLowerCase().includes(keyword);

    return matchesGenre && matchesSearch;
  });

  dramaGrid.innerHTML = "";

  filtered.forEach(drama => {
    const card = document.createElement("article");
    card.className = "drama-card";

    card.innerHTML = `
      <div class="drama-poster">
        <img
          src="${drama.poster}"
          alt="Poster ${drama.title}"
          loading="lazy"
        >
        <span class="poster-tag">${drama.tag}</span>
        <span class="poster-rating">★ ${drama.rating}</span>
      </div>

      <div class="drama-info">
        <h3>${drama.title}</h3>
        <p>${drama.genre.join(" · ")}</p>
        <p class="drama-episodes">${drama.episodes} Episode</p>
      </div>
    `;

    card.addEventListener("click", () => openDrama(drama));
    dramaGrid.appendChild(card);
  });

  resultCount.textContent = `${filtered.length} Drama`;
  emptyState.hidden = filtered.length !== 0;
}

function openDrama(drama) {
  selectedDrama = drama;

  modalPoster.src = drama.poster;
  modalPoster.alt = `Poster ${drama.title}`;
  modalTitle.textContent = drama.title;
  modalSynopsis.textContent = drama.synopsis;

  modalMeta.innerHTML = `
    <span>★ ${drama.rating}</span>
    <span>${drama.genre.join(" · ")}</span>
    <span>${drama.episodes} Episode</span>
  `;

  episodeList.innerHTML = "";

  for (let i = 1; i <= drama.episodes; i++) {
    const button = document.createElement("button");
    button.className = "episode-btn";
    button.textContent = `Episode ${i}`;

    button.addEventListener("click", () => {
      showToast(`Episode ${i} dipilih`);
    });

    episodeList.appendChild(button);
  }

  episodeCount.textContent = `Total ${drama.episodes} episode tersedia`;

  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeDrama() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// FILTER GENRE
filterList.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    filterList.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    activeFilter = button.dataset.filter;

    renderDramas();
  });
});

// SEARCH
searchInput.addEventListener("input", renderDramas);

// MODAL
document.getElementById("closeModal").addEventListener("click", closeDrama);

modal.addEventListener("click", event => {
  if (event.target === modal) closeDrama();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeDrama();
});

// HERO BUTTONS
document.getElementById("heroWatch").addEventListener("click", () => {
  openDrama(dramas[0]);
});

document.getElementById("heroDetail").addEventListener("click", () => {
  openDrama(dramas[0]);
});

// CONTINUE WATCHING
const continueSection = document.getElementById("continueSection");
const continueCard = document.getElementById("continueCard");

const continueDrama = dramas[0];

continueCard.innerHTML = `
  <img
    class="continue-poster"
    src="petani.jpeg"
    alt="Poster CEO yang Menyamar Menjadi Sopir"
  >

  <div class="continue-details">
    <span class="eyebrow">CONTINUE WATCHING</span>
    <h3>${continueDrama.title}</h3>
    <p>Episode 10 · 70% completed</p>

    <div class="progress-track">
      <span></span>
    </div>

    <button class="primary-btn" id="continueButton">
      ▶ Continue
    </button>
  </div>
`;

continueSection.hidden = false;

document.getElementById("continueButton").addEventListener("click", () => {
  openDrama(continueDrama);
});

// INITIAL RENDER
renderDramas();
