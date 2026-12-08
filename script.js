
// ===============================
// ADVOCATS MA'LUMOTLARI
// ===============================

const lawyers = [
  {
    name: "Azizbek Karimov",
    type: "Jinoyat ishlari",
    experience: 15,
    level: "pro",
    price: "2 500 000 so‘mdan",
    time: "09:00 – 17:00",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
  },
  {
    name: "Diyorbek Xasanov",
    type: "Fuqarolik ishlari",
    experience: 12,
    level: "standard",
    price: "500 000 so‘mdan",
    time: "09:00 – 16:00",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600"
  },
  {
    name: "Shahzodbek Aliyev",
    type: "Oilaviy huquq",
    experience: 11,
    level: "standard",
    price: "350 000 so‘mdan",
    time: "10:00 – 17:00",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
  },
  {
    name: "Jasurbek Rahimov",
    type: "Biznes huquqi",
    experience: 18,
    level: "pro",
    price: "3 000 000 so‘mdan",
    time: "09:00 – 18:00",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
  },
  {
    name: "Bekzod Tursunov",
    type: "Mehnat huquqi",
    experience: 13,
    level: "standard",
    price: "400 000 so‘mdan",
    time: "09:00 – 17:00",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600"
  },
  {
    name: "Akmaljon Qodirov",
    type: "Yo‘l-transport ishlari",
    experience: 16,
    level: "pro",
    price: "2 000 000 so‘mdan",
    time: "10:00 – 18:00",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600"
  },
  {
    name: "Sardorbek Usmonov",
    type: "Ma'muriy ishlar",
    experience: 12,
    level: "standard",
    price: "450 000 so‘mdan",
    time: "09:00 – 16:00",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
  },
  {
    name: "Muhammadali Ergashev",
    type: "Shartnoma huquqi",
    experience: 20,
    level: "pro",
    price: "2 800 000 so‘mdan",
    time: "09:00 – 18:00",
    image: "https://images.unsplash.com/photo-1513327434-9f0b3c3d9a3b?w=600"
  },
  {
    name: "Odilbek Mamatov",
    type: "Bank va moliya",
    experience: 14,
    level: "standard",
    price: "600 000 so‘mdan",
    time: "10:00 – 17:00",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600"
  },
  {
    name: "Farruxbek Ismoilov",
    type: "Immigratsiya huquqi",
    experience: 17,
    level: "pro",
    price: "2 200 000 so‘mdan",
    time: "09:00 – 17:00",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=600"
  }
];

// ===============================
// ADVOCATLARNI CHIQARISH
// ===============================

const lawyerGrid = document.getElementById("lawyerGrid");

function renderLawyers(list) {
  lawyerGrid.innerHTML = "";

  if (list.length === 0) {
    lawyerGrid.innerHTML = `
      <p style="grid-column:1/-1;text-align:center;padding:40px">
        Advokat topilmadi. Boshqa qidiruvni sinab ko‘ring.
      </p>
    `;
    return;
  }

  list.forEach((lawyer) => {
    const isPro = lawyer.level === "pro";

    const card = document.createElement("article");
    card.className = "lawyer-card";

    card.innerHTML = `
      <div class="lawyer-image">
        <img src="${lawyer.image}"
             alt="${lawyer.name}"
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600'">

        <span class="lawyer-tag">
          ${isPro ? "♛ PRO+ ADVOKAT" : "★ PROFESSIONAL"}
        </span>
      </div>

      <div class="lawyer-info">
        <h3>${lawyer.name}</h3>

        <div class="lawyer-specialty">
          ${lawyer.type}
        </div>

        <div class="lawyer-experience">
          ✓ ${lawyer.experience} yillik tajriba
        </div>

        <div class="lawyer-meta">
          <span>🕒 ${lawyer.time}</span>
          <span>⚖ ${isPro ? "Pro+" : "Professional"}</span>
        </div>

        <div class="lawyer-price">
          ${lawyer.price}
        </div>

        <button class="choose-btn">
          Advokatni tanlash →
        </button>
      </div>
    `;

    card.querySelector(".choose-btn").addEventListener("click", () => {
      openBooking(lawyer.name, lawyer.type);
    });

    lawyerGrid.appendChild(card);
  });
}

renderLawyers(lawyers);

// ===============================
// QIDIRUV VA FILTRLASH
// ===============================

const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const levelFilter = document.getElementById("levelFilter");

function filterLawyers() {
  const search = searchInput.value.toLowerCase();
  const type = typeFilter.value;
  const level = levelFilter.value;

  const filtered = lawyers.filter(lawyer => {
    const matchesSearch =
      lawyer.name.toLowerCase().includes(search) ||
      lawyer.type.toLowerCase().includes(search);

    const matchesType =
      type === "all" || lawyer.type === type;

    const matchesLevel =
      level === "all" || lawyer.level === level;

    return matchesSearch && matchesType && matchesLevel;
  });

  renderLawyers(filtered);
}

searchInput.addEventListener("input", filterLawyers);
typeFilter.addEventListener("change", filterLawyers);
levelFilter.addEventListener("change", filterLawyers);

// ===============================
// CAROUSEL
// ===============================

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;
let carouselTimer;

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Slayd ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
    restartCarousel();
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

function startCarousel() {
  carouselTimer = setInterval(nextSlide, 5000);
}

function restartCarousel() {
  clearInterval(carouselTimer);
  startCarousel();
}

document.getElementById("next").addEventListener("click", () => {
  nextSlide();
  restartCarousel();
});

document.getElementById("prev").addEventListener("click", () => {
  previousSlide();
  restartCarousel();
});

showSlide(0);
startCarousel();

// ===============================
// TUN / KUN REJIMI
// ===============================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.textContent = isDark ? "☀" : "☾";

  localStorage.setItem("andijonTheme", isDark ? "dark" : "light");
});

const savedTheme = localStorage.getItem("andijonTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}

// ===============================
// MOBIL NAVBAR
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// ===============================
// BUYURTMA VA ADVOKAT TANLASH
// ===============================

const modal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");

function openBooking(lawyer, service) {
  document.getElementById("selectedLawyer").value =
    lawyer || "Advokat tanlanmagan";

  document.getElementById("selectedService").value = service;

  document.getElementById("formMessage").textContent = "";

  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeBooking() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeBooking);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeBooking();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeBooking();
  }
});

// ===============================
// SANA CHEGARASI
// ===============================

const meetingDate = document.getElementById("meetingDate");

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

meetingDate.min = localToday;

// ===============================
// MUROJAAT FORMASI
// ===============================

document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const date = meetingDate.value;
  const time = document.getElementById("meetingTime").value;
  const lawyer = document.getElementById("selectedLawyer").value;
  const service = document.getElementById("selectedService").value;
  const message = document.getElementById("clientMessage").value.trim();

  if (!name || !phone || !date || !time) {
    alert("Iltimos, barcha majburiy maydonlarni to‘ldiring!");
    return;
  }

  if (!/^\+?[0-9\s()-]{9,20}$/.test(phone)) {
    alert("Telefon raqamini to‘g‘ri kiriting!");
    return;
  }

  const booking = {
    name,
    phone,
    date,
    time,
    lawyer,
    service,
    message
  };

  // Hozircha murojaat shu brauzerda saqlanadi.
  const bookings = JSON.parse(
    localStorage.getItem("andijonBookings") || "[]"
  );

  bookings.push(booking);

  localStorage.setItem(
    "andijonBookings",
    JSON.stringify(bookings)
  );

  document.getElementById("formMessage").textContent =
    "✓ Murojaatingiz ushbu qurilmada saqlandi. Haqiqiy bron tasdiqlanishi uchun administrator bilan bog‘lanish kerak.";

  this.reset();

  document.getElementById("selectedLawyer").value = lawyer;
  document.getElementById("selectedService").value = service;
  meetingDate.min = localToday;
});
