/* ============================================================
   BalancedBites – Main JavaScript
   ============================================================ */

(function () {
  emailjs.init({ publicKey: "gSkbVaCEDAEf9rO6s" });
})();

const EMAILJS_SERVICE_ID  = "service_np0q9oj";
const EMAILJS_TEMPLATE_ID = "template_a29deaz";

/* ── Static gallery images
   Add your image filenames here matching what's in your /images folder ── */
const staticImages = [
  { src: "results/WhatsApp Image 2026-04-27 at 1.02.04 PM (1).jpeg", name: "Result 1" },
  { src: "results/WhatsApp Image 2026-04-27 at 1.02.04 PM (2).jpeg", name: "Result 2" },
  { src: "results/WhatsApp Image 2026-04-27 at 1.02.04 PM (3).jpeg", name: "Result 3" },
  { src: "results/WhatsApp Image 2026-04-27 at 1.02.04 PM.jpeg", name: "Result 4" },
  { src: "results/WhatsApp Image 2026-04-27 at 1.05.15 PM (1).jpeg", name: "Result 5" },
  { src: "results/WhatsApp Image 2026-04-27 at 1.05.16 PM.jpeg", name: "Result 6" },
];

let lightboxIndex = 0;


/* ── Mobile nav toggle ── */
function toggleNav() {
  document.getElementById("navLinks").classList.toggle("open");
}


/* ── Dynamic service dropdown ── */
function handleServiceChange() {
  const val = document.getElementById("service").value;
  document.getElementById("weightLossFields").style.display = val === "Weight Loss Program" ? "block" : "none";
  document.getElementById("weightGainFields").style.display = val === "Weight Gain Program" ? "block" : "none";
}


/* ── Build extra details string for email ── */
function buildExtraDetails() {
  const val = document.getElementById("service").value;
  if (val === "Weight Loss Program") {
    const cw = document.getElementById("currentWeightLoss").value;
    const gw = document.getElementById("goalWeightLoss").value;
    if (!cw && !gw) return "(No weight details provided)";
    let str = "Weight Loss";
    if (cw) str += ` | Current: ${cw} kg`;
    if (gw) str += ` | Goal to lose: ${gw} kg`;
    return str;
  }
  if (val === "Weight Gain Program") {
    const cw = document.getElementById("currentWeightGain").value;
    const gw = document.getElementById("goalWeightGain").value;
    if (!cw && !gw) return "(No weight details provided)";
    let str = "Weight Gain";
    if (cw) str += ` | Current: ${cw} kg`;
    if (gw) str += ` | Goal to gain: ${gw} kg`;
    return str;
  }
  return "(Not applicable)";
}


/* ── Booking form ── */
function handleSubmit(e) {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName  = document.getElementById("lastName").value.trim();
  const age       = document.getElementById("age").value.trim();
  const phone     = document.getElementById("phone").value.trim();
  const email     = document.getElementById("email").value.trim();
  const service   = document.getElementById("service").value;
  const message   = document.getElementById("message").value.trim();

  if (!firstName || !lastName || !age || !phone || !email || !service) {
    const errEl = document.getElementById("form-error");
    errEl.style.display = "block";
    errEl.textContent   = "⚠️ Please fill in all required fields.";
    document.getElementById("form-success").style.display = "none";
    return;
  }

  const btn = document.getElementById("submitBtn");
  btn.textContent   = "Sending…";
  btn.disabled      = true;
  btn.style.opacity = "0.7";

  const templateParams = {
    from_name:     firstName + " " + lastName,
    first_name:    firstName,
    last_name:     lastName,
    age:           age,
    phone:         phone,
    reply_to:      email,
    service_type:  service,
    extra_details: buildExtraDetails(),
    message:       message || "(No message provided)",
    submitted_at:  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(() => {
      document.getElementById("form-success").style.display = "block";
      document.getElementById("form-error").style.display   = "none";
      btn.textContent      = "✅ Request Sent!";
      btn.style.background = "#40916c";

      ["firstName", "lastName", "age", "phone", "email", "service", "message",
       "currentWeightLoss", "goalWeightLoss", "currentWeightGain", "goalWeightGain"]
        .forEach((id) => { const el = document.getElementById(id); if (el) el.value = ""; });
      handleServiceChange();

      setTimeout(() => {
        btn.textContent      = "Send Booking Request ✦";
        btn.style.background = "";
        btn.disabled         = false;
        btn.style.opacity    = "1";
      }, 4000);
    })
    .catch((err) => {
      console.error("EmailJS error:", err);
      document.getElementById("form-error").style.display   = "block";
      document.getElementById("form-error").textContent     = "❌ Failed to send. Please call us at +91 98726 68677.";
      document.getElementById("form-success").style.display = "none";
      btn.textContent   = "Send Booking Request ✦";
      btn.disabled      = false;
      btn.style.opacity = "1";
    });
}


/* ── Scroll reveal ── */
const reveals  = document.querySelectorAll(".reveal");
const revealOb = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        revealOb.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
reveals.forEach((el) => revealOb.observe(el));


/* ── DOMContentLoaded ── */
document.addEventListener("DOMContentLoaded", () => {
  // Nav close on link click
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("navLinks").classList.remove("open");
    });
  });
});


/* ── Lightbox ── */
function openLightbox(index) {
  lightboxIndex = index;
  document.getElementById("lbImg").src             = staticImages[index].src;
  document.getElementById("lbCaption").textContent = `${index + 1} / ${staticImages.length}  ·  ${staticImages[index].name}`;
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

function shiftLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + staticImages.length) % staticImages.length;
  document.getElementById("lbImg").src             = staticImages[lightboxIndex].src;
  document.getElementById("lbCaption").textContent = `${lightboxIndex + 1} / ${staticImages.length}  ·  ${staticImages[lightboxIndex].name}`;
}

document.addEventListener("keydown", (e) => {
  if (document.getElementById("lightbox").classList.contains("open")) {
    if (e.key === "Escape")     closeLightbox();
    if (e.key === "ArrowRight") shiftLightbox(1);
    if (e.key === "ArrowLeft")  shiftLightbox(-1);
  }
});