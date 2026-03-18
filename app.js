import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBXwte-HLRoZmX_e5bXMOyovaWIQrZmPtw",
  authDomain: "portfolio-83584.firebaseapp.com",
  projectId: "portfolio-83584",
  storageBucket: "portfolio-83584.firebasestorage.app",
  messagingSenderId: "981623426001",
  appId: "1:981623426001:web:a00d4bbe88532d3c3a2ef0",
  measurementId: "G-EW6SCFW3Y0"
};

let db;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  console.log("✅ Firebase connected");
} catch (err) {
  console.warn("⚠️ Firebase init failed — messages will fallback to mailto.", err);
}

//  PROGRESS BAR
const progressBar = document.getElementById("progress-bar");
window.addEventListener("scroll", () => {
  const pct =
    (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = pct + "%";
});

//  SCROLL REVEAL (IntersectionObserver)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

function initReveal() {
  document.querySelectorAll(".reveal, .reveal-left, .reveal-right")
    .forEach((el) => revealObserver.observe(el));
}
initReveal();

//  TYPING ANIMATION
const typedWords = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Youtuber",
  "Java Developer",
  "ML Enthusiast",
  "AI Enthusiast"
];
let wordIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById("typed-text");

function typeLoop() {
  if (!typedEl) return;
  const current = typedWords[wordIdx];
  if (!isDeleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % typedWords.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 55 : 95);
}
typeLoop();

//  THEME TOGGLE
let isDark = true;
const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {
  isDark = !isDark;
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  themeBtn.innerHTML = isDark
    ? '<i class="fas fa-moon"></i>'
    : '<i class="fas fa-sun"></i>';
});

//  HAMBURGER / MOBILE NAV
const hamburger  = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => mobileMenu.classList.toggle("open"));

window.closeMobile = function () {
  mobileMenu.classList.remove("open");
};

//  SCROLL TO TOP
const scrollTopBtn = document.getElementById("scroll-top");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
});
scrollTopBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

//  HERO DOT GRID (generate dots)
const dotGrid = document.getElementById("dot-grid");
if (dotGrid) {
  for (let i = 0; i < 20; i++) {
    const s = document.createElement("span");
    dotGrid.appendChild(s);
  }
}

//  WORD CLOUD  (matching image style + float anim)
const techData = [
  { name: "Java",           size: 4.8,  color: "var(--wc2)", rot: -3  },
  { name: "Python",         size: 3.4,  color: "var(--wc1)", rot:  4  },
  { name: "Spring Boot",    size: 3.0,  color: "var(--wc3)", rot: -5  },
  { name: "HTML",           size: 2.4,  color: "var(--wc4)", rot:  2  },
  { name: "CSS",            size: 2.2,  color: "var(--wc5)", rot: -8  },
  { name: "JavaScript",     size: 2.8,  color: "var(--wc6)", rot:  6  },
  { name: "React",          size: 2.6,  color: "var(--wc7)", rot: -4  },
  { name: "MySQL",          size: 2.5,  color: "var(--wc8)", rot:  3  },
  { name: "Spring",         size: 2.0,  color: "var(--wc9)", rot: -6  },
  { name: "Git",            size: 1.8,  color: "var(--wc4)", rot:  5  },
  { name: "GitHub",         size: 2.1,  color: "var(--wc2)", rot: -2  },
  { name: "VS Code",        size: 1.7,  color: "var(--wc7)", rot:  7  },
  { name: "JSP",            size: 1.9,  color: "var(--wc3)", rot: -5  },
  { name: "Servlet",        size: 1.8,  color: "var(--wc5)", rot:  4  },
  { name: "ML",             size: 2.4,  color: "var(--wc1)", rot: -3  },
  { name: "OOP",            size: 1.9,  color: "var(--wc6)", rot:  6  },
  { name: "DSA",            size: 2.2,  color: "var(--wc8)", rot: -7  },
  { name: "REST API",       size: 2.0,  color: "var(--wc2)", rot:  3  },
  { name: "IntelliJ",       size: 1.5,  color: "var(--wc9)", rot: -4  },
  { name: "Eclipse",        size: 1.5,  color: "var(--wc4)", rot:  5  },
];

// Shuffle for natural-looking placement
const shuffled = techData.sort(() => Math.random() - 0.5);

const wcContainer = document.getElementById("wordcloud");
if (wcContainer) {
  shuffled.forEach((t, i) => {
    const span = document.createElement("span");
    span.className = "wc-word reveal";
    span.textContent = t.name;
    span.style.cssText = [
      `font-size: ${t.size}rem`,
      `color: ${t.color}`,
      `--rot: ${t.rot}deg`,
      `--dur: ${3 + (i % 4)}s`,
      `--delay: ${(i * 0.25) % 3.5}s`,
      `transition-delay: ${i * 0.045}s`,
    ].join(";");

    // Jitter vertical position slightly for organic blob shape
    const yNudge = (Math.random() - 0.5) * 30;
    span.style.marginTop = yNudge + "px";

    wcContainer.appendChild(span);
  });

  // Re-observe new .reveal elements (word cloud items)
  setTimeout(() => {
    wcContainer.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  }, 50);
}

//  PROJECTS — HORIZONTAL DRAG SCROLL (RTL)
const track = document.getElementById("projects-track");

if (track) {
  let isDown = false, startX = 0, scrollStart = 0;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollStart = track.scrollLeft;
  });
  document.addEventListener("mouseup", () => (isDown = false));
  track.addEventListener("mouseleave", () => (isDown = false));
  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.4;
    track.scrollLeft = scrollStart - walk;
  });

  // Touch
  let touchStartX = 0, touchScrollStart = 0;
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].pageX;
    touchScrollStart = track.scrollLeft;
  });
  track.addEventListener("touchmove", (e) => {
    const dx = touchStartX - e.touches[0].pageX;
    track.scrollLeft = touchScrollStart + dx;
  });
}

// Arrow buttons
const arrowLeft  = document.getElementById("arrow-left");
const arrowRight = document.getElementById("arrow-right");
const CARD_WIDTH = 316; // card 300 + gap 16

arrowLeft?.addEventListener("click", () => {
  track.scrollBy({ left: -CARD_WIDTH, behavior: "smooth" });
});
arrowRight?.addEventListener("click", () => {
  track.scrollBy({ left: CARD_WIDTH, behavior: "smooth" });
});

//  CONTACT FORM  →  FIREBASE FIRESTORE
const contactForm = document.getElementById("contact-form");
const sendBtn     = document.getElementById("send-btn");
const sendLoader  = document.getElementById("send-loader");
const sendText    = sendBtn?.querySelector(".btn-send-text");
const formStatus  = document.getElementById("form-status");

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name  = document.getElementById("f-name").value.trim();
  const email = document.getElementById("f-email").value.trim();
  const msg   = document.getElementById("f-msg").value.trim();

  if (!name || !email || !msg) {
    showStatus("error", "Please fill in all fields.");
    return;
  }

  // Button loading state
  setLoading(true);

  const payload = {
    name,
    email,
    message: msg,
    timestamp: serverTimestamp(),
    readAt: null,
  };

  try {
    if (db) {
      // ── Save to Firestore ──────────────────────
      await addDoc(collection(db, "messages"), payload);
      showStatus("success", "✅ Message saved! I'll get back to you soon.");
      contactForm.reset();
    } else {
      // ── Fallback: open mailto ──────────────────
      throw new Error("No Firestore connection");
    }
  } catch (err) {
    console.error("Firestore write failed:", err);
    // Graceful fallback — open mail client
    const mailtoLink = `mailto:mishradivyanshu0005@gmail.com`
      + `?subject=${encodeURIComponent("Portfolio Contact from " + name)}`
      + `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;
    window.open(mailtoLink, "_blank");
    showStatus("success", "📧 Opening your mail client as fallback — message sent!");
    contactForm.reset();
  } finally {
    setLoading(false);
  }
});

function setLoading(on) {
  sendBtn.disabled = on;
  sendLoader.classList.toggle("active", on);
  if (sendText) sendText.textContent = on ? "Sending..." : "Send Message";
}

function showStatus(type, message) {
  if (!formStatus) return;
  formStatus.className = `form-status ${type}`;
  formStatus.textContent = message;
  setTimeout(() => (formStatus.className = "form-status"), 5000);
}

//  ACTIVE NAV LINK  (highlight on scroll)
const sections = document.querySelectorAll("section[id]");
const navAs    = document.querySelectorAll(".nav-a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAs.forEach((a) => a.classList.remove("active"));
        const active = document.querySelector(`.nav-a[href="#${entry.target.id}"]`);
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach((s) => sectionObserver.observe(s));

// Style active nav link
const style = document.createElement("style");
style.textContent = `.nav-a.active { color: var(--accent) !important; }
.nav-a.active::after { width: 100% !important; }`;
document.head.appendChild(style);

//  SMOOTH ANCHOR OFFSET  (account for fixed nav)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById("navbar").offsetHeight + 12;
    window.scrollTo({ top: target.offsetTop - offset, behavior: "smooth" });
    closeMobile();
  });
});

console.log(
  "%cDivyanshu Mishra — Portfolio",
  "font-size:16px;font-weight:bold;color:#e74c3c"
);
console.log(
  "%cBuilt with ♥ using HTML, CSS & Firebase",
  "font-size:12px;color:#888"
);
