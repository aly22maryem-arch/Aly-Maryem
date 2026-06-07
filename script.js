const intro = document.getElementById("intro");
const website = document.getElementById("website");
const langToggle = document.getElementById("langToggle");
const muteBtn = document.getElementById("muteBtn");
const bgMusic = document.getElementById("bgMusic");
const guestForm = document.getElementById("guestForm");
const guestName = document.getElementById("guestName");
const guestMessage = document.getElementById("guestMessage");
const guestStatus = document.getElementById("guestStatus");

// اللغة الافتراضية
let currentLang = "en";

// --- 1. كود الترجمة وتبديل اللغة ---
if (langToggle) {
  langToggle.addEventListener("click", () => {
    // تبديل المتغير بين en و ar
    currentLang = currentLang === "en" ? "ar" : "en";

    // تغيير نص زر التبديل نفسه
    langToggle.textContent = currentLang === "en" ? "عربي" : "English";

    // تغيير اتجاه الصفحة ولغتها في الـ HTML
    if (currentLang === "ar") {
      document.documentElement.dir = "rtl";
      document.documentElement.lang = "ar";
    } else {
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    }

    // ترجمة العناصر العادية التي تحتوي على data-en و data-ar
    const translatableElements = document.querySelectorAll("[data-en][data-ar]");
    translatableElements.forEach(elem => {
      elem.textContent = elem.getAttribute(`data-${currentLang}`);
    });

    // ترجمة الـ Placeholders داخل الفورم
    const translatableInputs = document.querySelectorAll("[data-en-placeholder][data-ar-placeholder]");
    translatableInputs.forEach(input => {
      input.setAttribute("placeholder", input.getAttribute(`data-${currentLang}-placeholder`));
    });

    // تفريغ رسالة حالة الإرسال القديمة عند تحويل اللغة منعاً للّخبطة
    if (guestStatus) guestStatus.textContent = "";
  });
}

// --- العداد التنازلي لفرح علي ومريم ---
const weddingDate = new Date("July 22, 2026 19:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;
  const days = diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
  const hours = diff > 0 ? Math.floor((diff / (1000 * 60 * 60)) % 24) : 0;
  const minutes = diff > 0 ? Math.floor((diff / (1000 * 60)) % 60) : 0;
  const seconds = diff > 0 ? Math.floor((diff / 1000) % 60) : 0;

  if (document.getElementById("days")) document.getElementById("days").textContent = days.toString().padStart(2, "0");
  if (document.getElementById("hours")) document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
  if (document.getElementById("minutes")) document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
  if (document.getElementById("seconds")) document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// --- فتح الدعوة والموسيقى ---
const openBtn = document.getElementById("openBtn");
if (openBtn) {
  openBtn.addEventListener("click", async () => {
    intro.classList.add("hide");
    if (bgMusic) {
      bgMusic.loop = true;
      bgMusic.volume = 0.35;
      try { await bgMusic.play(); } catch (e) { console.log("Autoplay blocked"); }
    }
    setTimeout(() => {
      intro.style.display = "none";
      website.classList.add("show");
      document.body.classList.add("opened");
    }, 1000);
  });
}

if (muteBtn && bgMusic) {
  muteBtn.addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    muteBtn.textContent = bgMusic.muted ? "🔇" : "🔊";
  });
}

// --- إرسال الرسائل عبر EmailJS بشكل مضمون ---
if (guestForm && guestName && guestMessage) {
  guestForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = guestName.value.trim();
    const message = guestMessage.value.trim();

    if (!name || !message) {
      if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Please fill all fields." : "برجاء ملء الحقول.";
      return; 
    }

    if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Sending..." : "جاري الإرسال...";

    // صياغة الوقت الحالي
    const currentTimeFormatted = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    // إرسال البيانات بنفس صيغة كود مالك القديم
    emailjs.send("service_16buwfv", "template_xvog3zq", {
      name: name,
      time: currentTimeFormatted,
      message: message
    })
    .then(() => {
      guestForm.reset();
      if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Saved ❤️" : "تم الحفظ بنجاح ❤️";
    })
    .catch((err) => {
      console.error("EmailJS Error:", err);
      if (guestStatus) guestStatus.textContent = currentLang === "en" ? "Failed to send." : "عذراً، فشل الإرسال.";
    });
  });
}

// --- تأثير الورد والبتلات ---
const flowerTypes = ['🥀', '🥀', '🥀', '🥀'];
function createFlower() {
  const starsContainer = document.querySelector('.stars');
  if (!starsContainer) return;

  const flower = document.createElement('div');
  flower.className = 'leaf';
  flower.textContent = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
  flower.style.left = Math.random() * 100 + 'vw';

  const size = Math.random() * 12 + 14; 
  flower.style.fontSize = size + 'px';

  const duration = Math.random() * 10 + 15;
  flower.style.animationDuration = duration + 's';
  flower.style.opacity = Math.random() * 0.3 + 0.2;

  starsContainer.appendChild(flower);
  setTimeout(() => { flower.remove(); }, duration * 1000);
}
setInterval(createFlower, 800);