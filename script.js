const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");
const soundToggle = document.getElementById("soundToggle");
const ambienceAudio = document.getElementById("ambienceAudio");
const langToggle = document.getElementById("langToggle");
const reveals = document.querySelectorAll(".reveal");
const cards = document.querySelectorAll(".food-card");
const hero = document.querySelector(".hero");
const i18nNodes = document.querySelectorAll("[data-i18n]");

const WHATSAPP_NUMBER = "971501234567";
const ENQUIRY_EMAIL = "goldentrianglerestaurant.uae@example.com";
const LANGUAGE_STORAGE_KEY = "golden_triangle_lang";
let currentLang = "en";

const copy = {
  en: {
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.about": "About",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",
    "hero.eyebrow": "Abu Dhabi | Alsala Rd, Um Laylah",
    "hero.title": "Authentic Taste on the Highway",
    "hero.subtitle": "Fresh Milk Tea, Indian Snacks, Mix Grilled Chicken - crafted fast, served hot, and made for travelers and families.",
    "cta.callNow": "Call Now",
    "cta.viewMenu": "View Menu",
    "menu.title": "Signature Items",
    "menu.sub": "Cinematic flavor in every bite and sip.",
    "prices.title": "Popular Menu & Prices",
    "item.tea": "Fresh Milk Chai",
    "item.samosa": "Chicken Samosa",
    "item.grill": "Mix Grilled Chicken",
    "item.biryani": "Chicken Biryani",
    "item.paratha": "Paratha Roll",
    "item.combo": "Highway Combo Meal",
    "reviews.title": "Guest Reviews",
    "reviews.sub": "Trusted by local diners and highway travelers.",
    "strip.title": "Stop By or Call Now for Fresh Food Anytime",
    "strip.cta": "Call for Orders",
    "ambience.title": "Restaurant Ambience",
    "ambience.sub": "Optional background atmosphere for an immersive feel.",
    "popular.title": "Popular Times",
    "popular.sub": "Usually busiest in the evening and late night.",
    "contact.title": "Contact & Visit",
    "contact.phoneLabel": "Phone:",
    "contact.addressLabel": "Address:",
    "contact.address": "Alsala Rd, Um Laylah, Abu Dhabi",
    "contact.timeLabel": "Timings:",
    "contact.time": "Open daily till 1 AM",
    "contact.map": "Open in Maps",
    "form.title": "Reserve / Enquire",
    "form.name": "Name",
    "form.phone": "Phone Number",
    "form.message": "Message",
    "form.submit": "Reserve / Enquire",
    "form.hint": "After submit, we will open WhatsApp and your email draft for quick confirmation."
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.menu": "المنيو",
    "nav.about": "من نحن",
    "nav.reviews": "التقييمات",
    "nav.contact": "اتصل بنا",
    "hero.eyebrow": "أبوظبي | طريق الصلا، أم ليلاح",
    "hero.title": "الطعم الأصيل على الطريق السريع",
    "hero.subtitle": "شاي حليب طازج، سناكات هندية، ودجاج مشوي مشكل - تحضير سريع وطعم فاخر للمسافرين والعائلات.",
    "cta.callNow": "اتصل الآن",
    "cta.viewMenu": "عرض المنيو",
    "menu.title": "الأطباق المميزة",
    "menu.sub": "نكهة سينمائية في كل رشفة ولقمة.",
    "prices.title": "المنيو والأسعار",
    "item.tea": "شاي حليب طازج",
    "item.samosa": "سمبوسة دجاج",
    "item.grill": "دجاج مشوي مشكل",
    "item.biryani": "برياني دجاج",
    "item.paratha": "باراثا رول",
    "item.combo": "وجبة الطريق السريع",
    "reviews.title": "آراء الضيوف",
    "reviews.sub": "موثوق من سكان المنطقة والمسافرين.",
    "strip.title": "تفضل بالزيارة أو اتصل الآن لطعام طازج في أي وقت",
    "strip.cta": "اتصل للطلبات",
    "ambience.title": "أجواء المطعم",
    "ambience.sub": "خيار صوتي اختياري لأجواء أكثر واقعية.",
    "popular.title": "الأوقات الأكثر ازدحاما",
    "popular.sub": "الذروة غالبا مساء وحتى وقت متأخر.",
    "contact.title": "التواصل والزيارة",
    "contact.phoneLabel": "الهاتف:",
    "contact.addressLabel": "العنوان:",
    "contact.address": "طريق الصلا، أم ليلاح، أبوظبي",
    "contact.timeLabel": "الدوام:",
    "contact.time": "مفتوح يوميا حتى 1 صباحا",
    "contact.map": "افتح في الخرائط",
    "form.title": "حجز / استفسار",
    "form.name": "الاسم",
    "form.phone": "رقم الهاتف",
    "form.message": "الرسالة",
    "form.submit": "حجز / استفسار",
    "form.hint": "بعد الإرسال سنفتح واتساب ومسودة بريد إلكتروني للتأكيد السريع."
  }
};

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

const setLanguage = (lang) => {
  const langPack = copy[lang];
  if (!langPack) return;
  currentLang = lang;
  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (key && langPack[key]) {
      node.textContent = langPack[key];
    }
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (langToggle) langToggle.textContent = lang === "ar" ? "EN" : "AR";
  if (soundToggle) {
    const isPlaying = soundToggle.getAttribute("aria-pressed") === "true";
    soundToggle.textContent = isPlaying
      ? (lang === "ar" ? "إيقاف الأجواء" : "Pause Ambience")
      : (lang === "ar" ? "تشغيل الأجواء" : "Play Ambience");
  }
};

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const nextLang = currentLang === "en" ? "ar" : "en";
    setLanguage(nextLang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch (_err) {
      // Ignore storage errors in private/restricted environments.
    }
  });
}

const detectInitialLanguage = () => {
  try {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (savedLang === "en" || savedLang === "ar") return savedLang;
  } catch (_err) {
    // Fall back to browser language detection.
  }

  const browserLang = (navigator.language || "").toLowerCase();
  return browserLang.startsWith("ar") ? "ar" : "en";
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => observer.observe(item));

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 18;
    const rotateX = -((y / rect.height) - 0.5) * 14;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  });
});

if (hero) {
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    hero.style.backgroundPositionY = `${scrollY * 0.2}px`;
  }, { passive: true });
}

if (leadForm && formMessage) {
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(leadForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !phone || !message) {
      formMessage.textContent = currentLang === "ar"
        ? "يرجى تعبئة جميع الحقول قبل الإرسال."
        : "Please complete all fields before submitting.";
      formMessage.style.color = "#ffb7b7";
      return;
    }

    const waMessage = encodeURIComponent(
      `Golden Triangle Enquiry\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    const emailSubject = encodeURIComponent("New Reservation / Enquiry");
    const emailBody = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nMessage: ${message}\n\nSource: Website lead form`
    );
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

    formMessage.textContent = currentLang === "ar"
      ? "تم استلام طلبك. تم فتح واتساب ومسودة البريد للتأكيد."
      : "Enquiry received. WhatsApp and email draft opened for confirmation.";
    formMessage.style.color = "#9df6bf";
    leadForm.reset();
  });
}

if (soundToggle && ambienceAudio) {
  soundToggle.addEventListener("click", async () => {
    try {
      if (ambienceAudio.paused) {
        await ambienceAudio.play();
        soundToggle.textContent = currentLang === "ar" ? "إيقاف الأجواء" : "Pause Ambience";
        soundToggle.setAttribute("aria-pressed", "true");
      } else {
        ambienceAudio.pause();
        soundToggle.textContent = currentLang === "ar" ? "تشغيل الأجواء" : "Play Ambience";
        soundToggle.setAttribute("aria-pressed", "false");
      }
    } catch (_err) {
      soundToggle.textContent = currentLang === "ar" ? "اضغط مرة أخرى للتشغيل" : "Tap Again to Play";
    }
  });
}

const canvas = document.getElementById("embersCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const embers = [];
  const emberCount = 42;

  const resize = () => {
    width = canvas.width = canvas.clientWidth;
    height = canvas.height = canvas.clientHeight;
  };

  const createEmber = () => ({
    x: Math.random() * width,
    y: height + Math.random() * 120,
    r: Math.random() * 2.5 + 0.6,
    vy: Math.random() * 0.7 + 0.25,
    vx: (Math.random() - 0.5) * 0.5,
    alpha: Math.random() * 0.6 + 0.2
  });

  const init = () => {
    embers.length = 0;
    for (let i = 0; i < emberCount; i += 1) embers.push(createEmber());
  };

  const render = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    embers.forEach((p, idx) => {
      p.y -= p.vy;
      p.x += p.vx;
      p.alpha -= 0.0015;
      if (p.y < -20 || p.alpha <= 0) embers[idx] = createEmber();

      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      glow.addColorStop(0, `rgba(255, 205, 120, ${p.alpha})`);
      glow.addColorStop(1, "rgba(255, 120, 30, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(render);
  };

  resize();
  init();
  render();
  window.addEventListener("resize", () => {
    resize();
    init();
  });
}

setLanguage(detectInitialLanguage());
