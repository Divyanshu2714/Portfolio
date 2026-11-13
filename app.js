const formSubmitEmail = "mishradivyanshu0005@gmail.com";

async function sendContactEmail({ name, email, message }) {
  const response = await fetch(`https://formsubmit.co/ajax/${formSubmitEmail}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `Portfolio Contact from ${name}`,
      _template: "table",
      _captcha: "false",
    }),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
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

//  INTERACTIVE TECHNOLOGY ICON CLOUD
const technologyIcons = [
  // { name: "TypeScript", slug: "typescript", color: "3178c6" },
  { name: "JavaScript", slug: "javascript", color: "f7df1e" },
  { name: "Java", slug: "openjdk", color: "ed8b00" },
  { name: "Python", slug: "python", color: "3776ab" },
  { name: "React", slug: "react", color: "61dafb" },
  // { name: "Flutter", slug: "flutter", color: "02569b" },
  { name: "Android", slug: "android", color: "3ddc84" },
  { name: "HTML5", slug: "html5", color: "e34f26" },
  { name: "CSS3", slug: "css", color: "1572b6" },
  // { name: "Node.js", slug: "nodedotjs", color: "5fa04e" },
  // { name: "Express", slug: "express", color: "ffffff" },
  // { name: "Next.js", slug: "nextdotjs", color: "ffffff" },
  // { name: "Prisma", slug: "prisma", color: "2d3748" },
  // { name: "AWS", fallbackIcon: "fab fa-aws" },
  { name: "PostgreSQL", slug: "postgresql", color: "4169e1" },
  { name: "Firebase", slug: "firebase", color: "dd2c00" },
  // { name: "NGINX", slug: "nginx", color: "009639" },
  { name: "Vercel", slug: "vercel", color: "ffffff" },
  // { name: "Jest", slug: "jest", color: "c21325" },
  // { name: "Cypress", slug: "cypress", color: "69d3a7" },
  { name: "Docker", slug: "docker", color: "2496ed" },
  { name: "Git", slug: "git", color: "f05032" },
  // { name: "Jira", slug: "jira", color: "0052cc" },
  { name: "GitHub", slug: "github", color: "ffffff" },
  { name: "GitLab", slug: "gitlab", color: "fc6d26" },
  { name: "VS Code", slug: "vscode", color: "007acc" },
  { name: "Android Studio", slug: "androidstudio", color: "3ddc84" },
  // { name: "SonarQube", fallbackIcon: "fas fa-shield-alt" },
  // { name: "Figma", slug: "figma", color: "f24e1e" },
  { name: "Spring Boot", slug: "springboot", color: "6db33f" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06b6d4" },
  { name: "Bootstrap", slug: "bootstrap", color: "7952b3" },
  { name: "Material UI", slug: "mui", color: "007fff" },
  {name: "TensorFlow", slug: "tensorflow", color: "ff6f00"},
  {name: "Keras", slug: "keras", color: "d00000"},
  {name: "PyTorch", slug: "pytorch", color: "ee4c2c"},
  {name: "OpenCV", slug: "opencv", color: "5c3ee8"},
  {name: "Pandas", slug: "pandas", color: "150458"},
  {name: "NumPy", slug: "numpy", color: "013243"},
  {name: "Matplotlib", slug: "matplotlib", color: "11557c"},
  {name: "Seaborn", slug: "seaborn", color: "1a5276"},
  {name: "Scikit-learn", slug: "scikitlearn", color: "f7931e"},
  {name: "Django", slug: "django", color: "092e20"},
  {name: "HTML", slug: "html5", color: "e34f26"},
  {name: "CSS", slug: "css3", color: "1572b6"},
  
];

const iconCloud = document.getElementById("icon-cloud");
const iconCloudStatus = document.getElementById("icon-cloud-status");

if (iconCloud && iconCloudStatus) {
  const iconNodes = technologyIcons.map((technology) => {
    const item = document.createElement("span");
    item.className = "icon-cloud-item";
    item.setAttribute("role", "img");
    item.setAttribute("aria-label", technology.name);
    item.title = technology.name;

    const useFallbackIcon = () => {
      item.classList.add("icon-cloud-item-fallback");
      const fallbackIcon = document.createElement("i");
      fallbackIcon.className = technology.fallbackIcon || "fas fa-code";
      fallbackIcon.setAttribute("aria-hidden", "true");
      item.replaceChildren(fallbackIcon);
    };

    if (technology.slug) {
      const image = document.createElement("img");
      image.src = `https://cdn.simpleicons.org/${technology.slug}/${technology.color}`;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", useFallbackIcon, { once: true });
      item.appendChild(image);
    } else {
      useFallbackIcon();
    }

    iconCloud.appendChild(item);
    return item;
  });
  iconCloudStatus.remove();

  let rotationX = -0.18;
  let rotationY = 0;
  let dragPointer = null;
  let previousPointer = null;
  let velocityX = 0;
  let velocityY = 0;
  let lastFrame = 0;
  let frameId = 0;

  const positionIcons = () => {
    const bounds = iconCloud.getBoundingClientRect();
    const radius = Math.min(bounds.width * 0.43, bounds.height * 0.43);
    const count = iconNodes.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    iconNodes.forEach((item, index) => {
      const y = 1 - (index / (count - 1)) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const angle = goldenAngle * index;
      const originalX = Math.cos(angle) * ringRadius;
      const originalZ = Math.sin(angle) * ringRadius;
      const rotatedX = originalX * Math.cos(rotationY) + originalZ * Math.sin(rotationY);
      const rotatedZ = originalZ * Math.cos(rotationY) - originalX * Math.sin(rotationY);
      const rotatedY = y * Math.cos(rotationX) - rotatedZ * Math.sin(rotationX);
      const depth = y * Math.sin(rotationX) + rotatedZ * Math.cos(rotationX);
      const scale = 0.72 + (depth + 1) * 0.2;

      item.style.transform =
        `translate3d(${rotatedX * radius}px, ${rotatedY * radius}px, 0) scale(${scale})`;
      item.style.zIndex = String(Math.round((depth + 1) * 100));
      item.style.opacity = String(0.55 + (depth + 1) * 0.225);
    });
  };

  const animateCloud = (time) => {
    if (time - lastFrame > 32) {
      if (dragPointer === null) {
        rotationY += velocityY || 0.0025;
        rotationX += velocityX;
        velocityX *= 0.96;
        velocityY *= 0.96;
      }
      positionIcons();
      lastFrame = time;
    }
    frameId = window.requestAnimationFrame(animateCloud);
  };

  iconCloud.addEventListener("pointerdown", (event) => {
    dragPointer = event.pointerId;
    previousPointer = { x: event.clientX, y: event.clientY };
    iconCloud.setPointerCapture(event.pointerId);
    iconCloud.classList.add("is-dragging");
  });

  iconCloud.addEventListener("pointermove", (event) => {
    if (dragPointer !== event.pointerId || !previousPointer) return;
    const deltaX = event.clientX - previousPointer.x;
    const deltaY = event.clientY - previousPointer.y;
    velocityY = deltaX * 0.006;
    velocityX = deltaY * 0.006;
    rotationY += velocityY;
    rotationX += velocityX;
    previousPointer = { x: event.clientX, y: event.clientY };
    positionIcons();
  });

  const finishDrag = (event) => {
    if (dragPointer !== event.pointerId) return;
    dragPointer = null;
    previousPointer = null;
    iconCloud.classList.remove("is-dragging");
  };

  iconCloud.addEventListener("pointerup", finishDrag);
  iconCloud.addEventListener("pointercancel", finishDrag);
  window.addEventListener("resize", positionIcons);
  positionIcons();
  frameId = window.requestAnimationFrame(animateCloud);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.cancelAnimationFrame(frameId);
    positionIcons();
  }
}

//  PROJECTS — HORIZONTAL CARD NAVIGATION
const track = document.getElementById("projects-track");
const arrowLeft = document.getElementById("arrow-left");
const arrowRight = document.getElementById("arrow-right");

let projectOffset = 0;

const getProjectStep = () => {
  const firstCard = track?.querySelector(".project-card");
  if (!firstCard) return 320;
  const gap = parseFloat(getComputedStyle(track).gap || "0");
  return firstCard.getBoundingClientRect().width + gap;
};

const updateProjectTrack = () => {
  if (!track) return;
  const wrapper = track.parentElement;
  const maxOffset = Math.max(0, track.scrollWidth - wrapper.clientWidth + 24);
  projectOffset = Math.min(0, Math.max(-maxOffset, projectOffset));
  track.style.transition = "transform 0.35s ease";
  track.style.transform = `translateX(${projectOffset}px)`;
};

const moveProjectTrack = (direction) => {
  if (!track) return;
  const step = getProjectStep();
  projectOffset += direction * step;
  updateProjectTrack();
};

if (track) {
  track.style.width = "max-content";
  track.style.minWidth = "max-content";
  track.style.transform = "translateX(0px)";

  let isDown = false, startX = 0, dragStartOffset = 0;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX;
    dragStartOffset = projectOffset;
    track.style.cursor = "grabbing";
  });

  document.addEventListener("mouseup", () => {
    isDown = false;
    track.style.cursor = "grab";
  });

  track.addEventListener("mouseleave", () => {
    isDown = false;
    track.style.cursor = "grab";
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const dx = e.pageX - startX;
    projectOffset = dragStartOffset + dx;
    updateProjectTrack();
  });

  let touchStartX = 0, touchStartOffset = 0;
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].pageX;
    touchStartOffset = projectOffset;
  }, { passive: true });

  track.addEventListener("touchmove", (e) => {
    const dx = e.touches[0].pageX - touchStartX;
    projectOffset = touchStartOffset + dx * 1.2;
    updateProjectTrack();
  }, { passive: true });
}

if (arrowLeft) arrowLeft.onclick = () => moveProjectTrack(1);
if (arrowRight) arrowRight.onclick = () => moveProjectTrack(-1);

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

  setLoading(true);

  try {
    await sendContactEmail({ name, email, message: msg });
    showStatus("success", "✅ Your message has been sent successfully.");
    contactForm.reset();
  } catch (err) {
    console.error("FormSubmit failed:", err);

    const mailtoLink = `mailto:${formSubmitEmail}`
      + `?subject=${encodeURIComponent("Portfolio Contact from " + name)}`
      + `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;

    window.location.href = mailtoLink;
    showStatus("success", "📧 Your mail app opened. Please send the message there if needed.");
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

// ---------------------------------------------------------------------------------------------------------
(function() {
            const TAIL_LENGTH = 5;           // Number of trail particles (higher = longer tail)
            const PARTICLE_BASE_SIZE = 12;     // Maximum particle size at head (px)
            const PARTICLE_MIN_SIZE = 4;       // Minimum particle size at tail tip (px)
            const TRAIL_SMOOTHING = 0.38;      // How smoothly tail follows (0-1, lower = stretchier)
            const COLOR_MODE = 'dynamic';      // 'dynamic' = rainbow, 'static' = purple theme
            const HUE_SPEED = 0.6;             // Speed of rainbow color shift
            
            const canvas = document.getElementById('tailCursorCanvas');
            let ctx = canvas.getContext('2d');
            
            let mouseX = window.innerWidth / 2;
            let mouseY = window.innerHeight / 2;
            let tailPositions = [];
            let smoothHeadX = mouseX;
            let smoothHeadY = mouseY;
            let isMouseInside = true;
            let hueShift = 0;
            let animationId = null;
            
            function initTail(x, y) {
                tailPositions = [];
                for (let i = 0; i < TAIL_LENGTH; i++) {
                    tailPositions.push({ x: x, y: y });
                }
                smoothHeadX = x;
                smoothHeadY = y;
            }
            
            // Resize canvas to fill window
            function resizeCanvas() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                if (tailPositions.length === TAIL_LENGTH) {
                    for (let i = 0; i < TAIL_LENGTH; i++) {
                        tailPositions[i].x = mouseX;
                        tailPositions[i].y = mouseY;
                    }
                } else {
                    initTail(mouseX, mouseY);
                }
                drawTrail();
            }
            
            // HSL to RGB conversion (hue: 0-1, saturation: 0-1, lightness: 0-1)
            function hslToRgb(h, s, l) {
                let r, g, b;
                if (s === 0) {
                    r = g = b = l;
                } else {
                    const hue2rgb = (p, q, t) => {
                        if (t < 0) t += 1;
                        if (t > 1) t -= 1;
                        if (t < 1/6) return p + (q - p) * 6 * t;
                        if (t < 1/2) return q;
                        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                        return p;
                    };
                    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                    const p = 2 * l - q;
                    r = hue2rgb(p, q, h + 1/3);
                    g = hue2rgb(p, q, h);
                    b = hue2rgb(p, q, h - 1/3);
                }
                return { r: Math.floor(r * 255), g: Math.floor(g * 255), b: Math.floor(b * 255) };
            }
            
            // Get color for a specific tail particle
            function getTrailColor(index, totalSegments) {
                const progress = index / totalSegments; // 0 = head, 1 = tail tip
                const baseAlpha = 0.85 * (1 - progress * 0.7);
                
                let r, g, b, alpha;
                
                if (COLOR_MODE === 'dynamic') {
                    const hue = (hueShift + index * 4) % 360;
                    const rgb = hslToRgb(hue / 360, 0.85, 0.65 + (1 - progress) * 0.25);
                    r = rgb.r;
                    g = rgb.g;
                    b = rgb.b;
                    alpha = baseAlpha * (0.6 + (1 - progress) * 0.5);
                } else {
                    // Static purple/blue theme
                    const intensity = 1 - progress * 0.4;
                    r = 160 + 40 * (1 - progress);
                    g = 120 + 30 * (1 - progress);
                    b = 240 - 20 * progress;
                    alpha = baseAlpha * 0.9;
                }
                
                return { r, g, b, a: Math.min(alpha, 0.95) };
            }
            
            // Update tail positions with smooth following behavior
            function updateTail() {
                if (!isMouseInside) return;
                
                // Smooth cursor movement (reduces jitter)
                const headLerp = 0.42;
                smoothHeadX = smoothHeadX + (mouseX - smoothHeadX) * headLerp;
                smoothHeadY = smoothHeadY + (mouseY - smoothHeadY) * headLerp;
                
                let currentHead = { x: smoothHeadX, y: smoothHeadY };
                
                if (tailPositions.length === 0) {
                    initTail(currentHead.x, currentHead.y);
                    return;
                }
                
                // Create new tail array with smooth following
                let newTail = [{ x: currentHead.x, y: currentHead.y }];
                for (let i = 0; i < TAIL_LENGTH - 1; i++) {
                    const prevPoint = newTail[i];
                    const oldPoint = tailPositions[i];
                    if (oldPoint) {
                        let nextX = oldPoint.x + (prevPoint.x - oldPoint.x) * TRAIL_SMOOTHING;
                        let nextY = oldPoint.y + (prevPoint.y - oldPoint.y) * TRAIL_SMOOTHING;
                        newTail.push({ x: nextX, y: nextY });
                    } else {
                        newTail.push({ x: prevPoint.x, y: prevPoint.y });
                    }
                }
                
                while (newTail.length < TAIL_LENGTH) {
                    newTail.push({ ...newTail[newTail.length - 1] });
                }
                tailPositions = newTail.slice(0, TAIL_LENGTH);
            }
            
            // Draw the trail on canvas
            function drawTrail() {
                if (!ctx) return;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                if (tailPositions.length < 2) return;
                
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                
                // Draw connecting lines between particles (creates ribbon effect)
                for (let i = 0; i < tailPositions.length - 1; i++) {
                    const p1 = tailPositions[i];
                    const p2 = tailPositions[i + 1];
                    if (!p1 || !p2) continue;
                    
                    const t = i / tailPositions.length;
                    const opacity = 0.45 * (1 - t * 0.8);
                    let color;
                    
                    if (COLOR_MODE === 'dynamic') {
                        const hue = (hueShift + i * 3) % 360;
                        const rgb = hslToRgb(hue / 360, 0.8, 0.65);
                        color = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
                    } else {
                        color = `rgba(180, 140, 250, ${opacity * 0.9})`;
                    }
                    
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 3;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
                
                // Draw each particle (from head to tail)
                for (let i = 0; i < tailPositions.length; i++) {
                    const point = tailPositions[i];
                    const progress = i / tailPositions.length;
                    const size = PARTICLE_BASE_SIZE * (1 - progress * 0.85) + PARTICLE_MIN_SIZE;
                    const radius = Math.max(size * 0.6, PARTICLE_MIN_SIZE);
                    
                    const { r, g, b, a } = getTrailColor(i, tailPositions.length);
                    
                    // Radial gradient for depth
                    const grad = ctx.createRadialGradient(
                        point.x - radius * 0.2, point.y - radius * 0.2, radius * 0.2,
                        point.x, point.y, radius
                    );
                    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a + 0.2})`);
                    grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${a})`);
                    grad.addColorStop(1, `rgba(${r * 0.6}, ${g * 0.5}, ${b * 0.8}, ${a * 0.4})`);
                    
                    ctx.beginPath();
                    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                    ctx.fillStyle = grad;
                    ctx.fill();
                    
                    // Inner sparkle
                    ctx.beginPath();
                    ctx.arc(point.x - 1, point.y - 1, radius * 0.3, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 245, 210, ${a * 0.7})`;
                    ctx.fill();
                }
                
                // Bright core at cursor head
                if (tailPositions.length > 0) {
                    const head = tailPositions[0];
                    ctx.beginPath();
                    ctx.arc(head.x, head.y, PARTICLE_BASE_SIZE * 0.35, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 245, 200, 0.85)`;
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(head.x, head.y, PARTICLE_BASE_SIZE * 0.18, 0, Math.PI * 2);
                    ctx.fillStyle = `white`;
                    ctx.fill();
                }
                
                ctx.restore();
            }
            
            // ==================== EVENT HANDLERS ====================
            function onMouseMove(e) {
                isMouseInside = true;
                let clientX, clientY;
                if (e.touches) {
                    clientX = e.touches[0].clientX;
                    clientY = e.touches[0].clientY;
                } else {
                    clientX = e.clientX;
                    clientY = e.clientY;
                }
                mouseX = Math.min(Math.max(clientX, 0), window.innerWidth);
                mouseY = Math.min(Math.max(clientY, 0), window.innerHeight);
            }
            
            function onMouseLeave() {
                isMouseInside = false;
            }
            
            function onMouseEnter(e) {
                isMouseInside = true;
                if (e.clientX && e.clientY) {
                    mouseX = Math.min(Math.max(e.clientX, 0), window.innerWidth);
                    mouseY = Math.min(Math.max(e.clientY, 0), window.innerHeight);
                    for (let i = 0; i < TAIL_LENGTH; i++) {
                        tailPositions[i] = { x: mouseX, y: mouseY };
                    }
                    smoothHeadX = mouseX;
                    smoothHeadY = mouseY;
                }
            }
            
            // ==================== ANIMATION LOOP ====================
            function animate() {
                if (COLOR_MODE === 'dynamic') {
                    hueShift = (hueShift + HUE_SPEED) % 360;
                }
                updateTail();
                drawTrail();
                animationId = requestAnimationFrame(animate);
            }
            
            // ==================== INITIALIZATION ====================
            function init() {
                // Add class to body to hide default cursor
                document.body.classList.add('tail-cursor-active');
                
                resizeCanvas();
                mouseX = window.innerWidth / 2;
                mouseY = window.innerHeight / 2;
                initTail(mouseX, mouseY);
                
                // Bind events
                window.addEventListener('mousemove', onMouseMove);
                window.addEventListener('mouseleave', onMouseLeave);
                window.addEventListener('mouseenter', onMouseEnter);
                window.addEventListener('touchmove', onMouseMove, { passive: false });
                window.addEventListener('touchstart', onMouseMove);
                window.addEventListener('resize', () => {
                    setTimeout(resizeCanvas, 60);
                });
                
                // Start animation
                animate();
            }
            
            // Start the cursor effect when page loads
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', init);
            } else {
                init();
            }
        })();
