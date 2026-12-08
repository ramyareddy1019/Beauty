const WHATSAPP_NUMBER = "919876543210";

const SERVICES = [
  { id: "haircut", name: "Haircut", price: 799, icon: "✂", blurb: "Precision cut & finish" },
  { id: "facial", name: "Facial", price: 1499, icon: "❀", blurb: "Glow-restoring facial" },
  { id: "bridal", name: "Bridal Makeup", price: 12999, icon: "✧", blurb: "Full bridal glam" },
  { id: "mehandi", name: "Mehandi", price: 999, icon: "✤", blurb: "Traditional & modern" },
  { id: "nails", name: "Nail Art", price: 899, icon: "✿", blurb: "Luxe manicure art" },
];

const TIMES = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM",
];

const rupee = (n) => `₹${n.toLocaleString("en-IN")}`;

function renderServices() {
  const grid = document.getElementById("serviceGrid");
  const select = document.getElementById("service");
  grid.innerHTML = SERVICES.map(
    (s) => `
      <article class="service-card">
        <div class="service-icon">${s.icon}</div>
        <h3>${s.name}</h3>
        <p>${s.blurb}</p>
        <span class="price">${rupee(s.price)}</span>
      </article>`
  ).join("");
  SERVICES.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.name;
    opt.textContent = `${s.name} — ${rupee(s.price)}`;
    select.appendChild(opt);
  });
}

function fillTimes() {
  const time = document.getElementById("time");
  TIMES.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    time.appendChild(opt);
  });
}

function setMinDate() {
  const date = document.getElementById("date");
  const today = new Date();
  const iso = today.toISOString().split("T")[0];
  date.min = iso;
}

function whatsappUrl(text) {
  const msg = encodeURIComponent(text || "Hi Glow Beauty Parlour, I would like to book an appointment.");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4200);
}

function isValidPhone(value) {
  return /^[6-9]\d{9}$/.test(value.replace(/\s+/g, ""));
}

document.getElementById("navToggle").addEventListener("click", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
    document.getElementById("navToggle").setAttribute("aria-expanded", "false");
  });
});

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const error = document.getElementById("formError");
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !phone || !service || !date || !time) {
    error.hidden = false;
    error.textContent = "Please fill in every field to reserve your chair.";
    return;
  }
  if (!isValidPhone(phone)) {
    error.hidden = false;
    error.textContent = "Enter a valid 10-digit Indian mobile number.";
    return;
  }
  error.hidden = true;

  const booking = { name, phone, service, date, time, createdAt: new Date().toISOString() };
  const existing = JSON.parse(localStorage.getItem("glowBookings") || "[]");
  existing.push(booking);
  localStorage.setItem("glowBookings", JSON.stringify(existing));

  const prettyDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const message = `Hello Glow Beauty Parlour! I would like to book:\n• Name: ${name}\n• Phone: ${phone}\n• Service: ${service}\n• Date: ${prettyDate}\n• Time: ${time}`;

  showToast("Booking saved. Opening WhatsApp so you can confirm with us.");
  event.target.reset();
  setMinDate();
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
});

document.getElementById("whatsappBtn").href = whatsappUrl();
document.getElementById("year").textContent = new Date().getFullYear();

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.querySelectorAll(".gallery-grid img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
  });
});
document.getElementById("lightboxClose").addEventListener("click", () => {
  lightbox.hidden = true;
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.hidden = true;
});

renderServices();
fillTimes();
setMinDate();
