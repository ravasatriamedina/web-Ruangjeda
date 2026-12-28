const dailyReminders = [
  {
    title: "Hati juga perlu waktu untuk pulang.",
    text: "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.",
    source: "QS. Ar-Ra’d: 28"
  },
  {
    title: "Sesudah kesulitan, ada kemudahan.",
    text: "Maka sesungguhnya bersama kesulitan ada kemudahan.",
    source: "QS. Ash-Sharh: 5"
  },
  {
    title: "Allah tahu batas kuatmu.",
    text: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.",
    source: "QS. Al-Baqarah: 286"
  },
  {
    title: "Jangan lelah berharap.",
    text: "Janganlah kamu berputus asa dari rahmat Allah.",
    source: "QS. Az-Zumar: 53"
  },
  {
    title: "Kebaikan kecil tetap berarti.",
    text: "Senyummu kepada saudaramu adalah sedekah.",
    source: "HR. Tirmidzi"
  },
  {
    title: "Lembutlah kepada sesama.",
    text: "Barang siapa tidak menyayangi, maka ia tidak akan disayangi.",
    source: "HR. Bukhari dan Muslim"
  },
  {
    title: "Syukuri yang ada hari ini.",
    text: "Jika kamu bersyukur, niscaya Aku akan menambah nikmat kepadamu.",
    source: "QS. Ibrahim: 7"
  }
];

const readings = [
  {
    id: "sepiring-kurma",
    category: "Kisah",
    title: "Sepiring kurma untuk tetangga",
    time: "3 menit membaca",
    excerpt: "Tak banyak yang ia punya, tetapi selalu ada sedikit ruang untuk berbagi.",
    source: "Cerita reflektif — bukan riwayat sejarah",
    body: [
      "Sore itu, Mariam menghitung kurma di mangkuk kecilnya. Tinggal beberapa butir untuk berbuka. Dari jendela, ia melihat tetangganya baru pulang dengan wajah lelah.",
      "Ia membungkus separuh kurma itu dan mengetuk pintu sebelah. “Sedikit saja,” katanya. Tetangganya tersenyum, lalu membalas dengan semangkuk sup hangat. Tak ada yang merasa kehilangan; keduanya justru merasa ditemani.",
      "Kebaikan tak selalu menunggu kita punya banyak. Kadang, ia dimulai dari apa yang ada di tangan—dan hati yang bersedia membuka pintu."
    ]
  },
  {
    id: "niat-baik",
    category: "Hadis",
    title: "Mulai dari niat yang baik",
    time: "2 menit membaca",
    excerpt: "Sebelum langkah pertama, ada niat yang diam-diam menentukan arah.",
    source: "HR. Bukhari dan Muslim",
    body: [
      "Rasulullah ﷺ bersabda, “Sesungguhnya setiap amalan tergantung pada niatnya, dan setiap orang akan mendapatkan sesuai dengan apa yang ia niatkan.”",
      "Hadis ini mengingatkan kita bahwa pekerjaan sederhana pun bisa bernilai ketika diniatkan dengan tulus. Belajar, membantu keluarga, atau mencari nafkah—semuanya dapat menjadi jalan kebaikan.",
      "Sebelum memulai sesuatu hari ini, ambil jeda sejenak. Tanyakan pada diri sendiri: untuk kebaikan apa aku melangkah?"
    ]
  },
  {
    id: "hujan-dan-sabar",
    category: "Refleksi",
    title: "Seperti hujan yang ditunggu",
    time: "3 menit membaca",
    excerpt: "Tidak semua yang tertunda berarti tidak akan datang.",
    source: "Renungan",
    body: [
      "Ada benih yang lama berdiam di bawah tanah sebelum berani menyapa matahari. Dari atas, tanah tampak diam. Namun di dalamnya, kehidupan sedang bekerja.",
      "Begitu pula dengan doa dan usaha. Kita mungkin belum melihat hasilnya hari ini, tetapi bukan berarti langkah kita sia-sia. Ada waktu yang sedang disiapkan, dan ada diri yang sedang dikuatkan.",
      "Bersabarlah tanpa berhenti berikhtiar. Hujan pun datang pada waktunya."
    ]
  },
  {
    id: "memudahkan",
    category: "Hadis",
    title: "Jadilah jalan yang memudahkan",
    time: "2 menit membaca",
    excerpt: "Satu kalimat lembut bisa meringankan hari seseorang.",
    source: "HR. Bukhari dan Muslim",
    body: [
      "Rasulullah ﷺ bersabda, “Mudahkanlah dan jangan mempersulit, berilah kabar gembira dan jangan membuat orang lari.”",
      "Sering kali kita tak bisa menyelesaikan semua masalah orang lain. Tapi kita bisa memilih untuk tidak menambah bebannya: mendengarkan tanpa menghakimi, menjelaskan dengan sabar, atau memberi ruang untuk mencoba lagi.",
      "Hari ini, semoga kehadiran kita menjadi sedikit lebih mudah bagi orang-orang di sekitar."
    ]
  },
  {
    id: "pohon-zaitun",
    category: "Kisah",
    title: "Pohon kecil di halaman masjid",
    time: "3 menit membaca",
    excerpt: "Ia menanam sesuatu yang mungkin baru dinikmati orang lain.",
    source: "Cerita reflektif — bukan riwayat sejarah",
    body: [
      "Setiap Jumat, seorang anak menyiram bibit pohon di halaman masjid. Temannya bertanya, “Kenapa rajin sekali? Pohon ini besar pun masih lama.”",
      "Anak itu menjawab, “Supaya suatu hari nanti orang bisa berteduh.” Ia mungkin tidak tahu siapa yang kelak duduk di bawahnya. Ia hanya ingin menanam kebaikan yang tetap hidup setelah ia pulang.",
      "Tidak semua kebaikan harus segera kita saksikan hasilnya. Beberapa memang ditanam untuk masa depan."
    ]
  },
  {
    id: "jangan-putus-asa",
    category: "Refleksi",
    title: "Saat langkah terasa berat",
    time: "2 menit membaca",
    excerpt: "Kamu boleh beristirahat. Jangan mengira jeda adalah kegagalan.",
    source: "Renungan",
    body: [
      "Ada hari ketika hal kecil saja terasa berat. Jika hari ini seperti itu, izinkan dirimu bernapas lebih pelan. Beristirahat bukan berarti menyerah; kadang, itulah cara kita mengumpulkan tenaga untuk melanjutkan.",
      "Allah berfirman, “Janganlah kamu berputus asa dari rahmat Allah.” (QS. Az-Zumar: 53). Ayat ini bukan tuntutan untuk selalu kuat, melainkan pengingat bahwa pintu harapan tidak tertutup.",
      "Satu langkah kecil tetaplah sebuah langkah. Mulailah lagi saat kamu siap."
    ]
  }
];

const storyGrid = document.querySelector("#story-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const savedToggle = document.querySelector("#saved-toggle");
const savedCount = document.querySelector("#saved-count");
const dialog = document.querySelector("#story-dialog");
const savedReadings = new Set(JSON.parse(localStorage.getItem("ruangjeda-saved") || "[]"));
let activeFilter = "Semua";
let showSavedOnly = false;

function renderDailyReminder() {
  const today = new Date();
  const startOfYear = Date.UTC(today.getFullYear(), 0, 1);
  const currentDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const dayOfYear = Math.floor((currentDay - startOfYear) / 86400000);
  const reminder = dailyReminders[dayOfYear % dailyReminders.length];

  document.querySelector("#daily-title").textContent = reminder.title;
  document.querySelector("#daily-text").textContent = `“${reminder.text}”`;
  document.querySelector("#daily-source").textContent = `— ${reminder.source}`;
}

function updateSavedCount() {
  savedCount.textContent = String(savedReadings.size);
}

function renderReadings() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const visibleReadings = readings.filter((reading) => {
    const matchesCategory = activeFilter === "Semua" || reading.category === activeFilter;
    const matchesQuery = `${reading.title} ${reading.excerpt} ${reading.category}`.toLocaleLowerCase("id").includes(query);
    const matchesSaved = !showSavedOnly || savedReadings.has(reading.id);
    return matchesCategory && matchesQuery && matchesSaved;
  });

  storyGrid.innerHTML = visibleReadings.map((reading) => {
    const isSaved = savedReadings.has(reading.id);
    return `
      <article class="story-card">
        <div class="card-topline">
          <span class="category-tag">${reading.category === "Kisah" ? "Cerita pendek" : reading.category === "Hadis" ? "Hadis & dalil" : "Renungan"}</span>
          <button class="bookmark-button${isSaved ? " is-saved" : ""}" type="button" data-save="${reading.id}" aria-label="${isSaved ? "Hapus dari" : "Simpan ke"} bacaan tersimpan" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
        </div>
        <p class="card-time">${reading.time}</p>
        <h3>${reading.title}</h3>
        <p>${reading.excerpt}</p>
        <button class="card-read" type="button" data-read="${reading.id}">Baca sebentar <span aria-hidden="true">↗</span></button>
      </article>
    `;
  }).join("");

  emptyState.hidden = visibleReadings.length > 0;
}

function openReading(readingId) {
  const reading = readings.find((item) => item.id === readingId);
  if (!reading) return;

  document.querySelector("#dialog-category").textContent = reading.category === "Kisah" ? "Cerita pendek" : reading.category === "Hadis" ? "Hadis & dalil" : "Renungan";
  document.querySelector("#dialog-title").textContent = reading.title;
  document.querySelector("#dialog-meta").textContent = reading.time;
  document.querySelector("#dialog-body").innerHTML = reading.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
  document.querySelector("#dialog-source").textContent = reading.source;
  dialog.showModal();
}

storyGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.read) {
    openReading(button.dataset.read);
  } else if (button.dataset.save) {
    const readingId = button.dataset.save;
    if (savedReadings.has(readingId)) savedReadings.delete(readingId);
    else savedReadings.add(readingId);
    localStorage.setItem("ruangjeda-saved", JSON.stringify([...savedReadings]));
    updateSavedCount();
    renderReadings();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderReadings();
  });
});

searchInput.addEventListener("input", renderReadings);
savedToggle.addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  savedToggle.setAttribute("aria-pressed", String(showSavedOnly));
  savedToggle.querySelector("span").textContent = showSavedOnly ? "♥" : "♡";
  renderReadings();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("is-open", !isOpen);
});
mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
  }
});

document.querySelector("#today-date").textContent = new Intl.DateTimeFormat("id-ID", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
}).format(new Date());
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
renderDailyReminder();
updateSavedCount();
renderReadings();
