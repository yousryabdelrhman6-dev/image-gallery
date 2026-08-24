// ============================================================
// Contact Sheet — Image Gallery
// Renders the grid from data, then wires up the lightbox preview.
// ============================================================

const photos = [
  {
    src: "https://picsum.photos/seed/harbor/800/1000",
    alt: "Fishing boats moored in a quiet harbor at dawn",
    caption: "Harbor, dawn"
  },
  {
    src: "https://picsum.photos/seed/canyon/800/1000",
    alt: "Sunlight cutting through a narrow sandstone canyon",
    caption: "Canyon light"
  },
  {
    src: "https://picsum.photos/seed/market/800/1000",
    alt: "Crates of fresh produce stacked at an open-air market",
    caption: "Market stall"
  },
  {
    src: "https://picsum.photos/seed/rooftops/800/1000",
    alt: "Terracotta rooftops of an old town seen from above",
    caption: "Old town roofs"
  },
  {
    src: "https://picsum.photos/seed/forest-trail/800/1000",
    alt: "A narrow trail winding through tall pine forest",
    caption: "Forest trail"
  },
  {
    src: "https://picsum.photos/seed/desert-dune/800/1000",
    alt: "Rippled sand dune under a pale afternoon sky",
    caption: "Dune, 4pm"
  },
  {
    src: "https://picsum.photos/seed/night-street/800/1000",
    alt: "Neon signs reflected on a wet city street at night",
    caption: "Wet neon"
  },
  {
    src: "https://picsum.photos/seed/mountain-lake/800/1000",
    alt: "Still alpine lake mirroring snow-capped peaks",
    caption: "Alpine mirror"
  }
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;
let lastFocusedFrame = null;

// ---------- Build the grid ----------

function renderGallery() {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo, index) => {
    const frame = document.createElement("button");
    frame.className = "frame";
    frame.type = "button";
    frame.setAttribute("aria-label", `Open preview: ${photo.caption}`);
    frame.dataset.index = String(index);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = "lazy";

    const number = document.createElement("span");
    number.className = "frame-number";
    number.textContent = `#${String(index + 1).padStart(2, "0")}`;

    const caption = document.createElement("span");
    caption.className = "frame-caption";
    caption.textContent = photo.caption;

    frame.append(img, number, caption);
    frame.addEventListener("click", () => openLightbox(index, frame));

    fragment.appendChild(frame);
  });

  gallery.appendChild(fragment);
}

// ---------- Lightbox controls ----------

function openLightbox(index, triggerEl) {
  currentIndex = index;
  lastFocusedFrame = triggerEl || document.activeElement;
  updateLightboxContent();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
  document.addEventListener("keydown", handleKeydown);
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  document.removeEventListener("keydown", handleKeydown);
  if (lastFocusedFrame) lastFocusedFrame.focus();
}

function updateLightboxContent() {
  const photo = photos[currentIndex];
  lightboxImg.src = photo.src.replace("/800/1000", "/1400/1750");
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = `#${String(currentIndex + 1).padStart(2, "0")} — ${photo.caption}`;
}

function showNext() {
  currentIndex = (currentIndex + 1) % photos.length;
  updateLightboxContent();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  updateLightboxContent();
}

function handleKeydown(e) {
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
}

// ---------- Wire up events ----------

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
lightboxNext.addEventListener("click", showNext);
lightboxPrev.addEventListener("click", showPrev);

renderGallery();