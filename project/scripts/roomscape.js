/* scripts/roomscape.js */

const ROOMS = [
  {
    id: "warm-hearth-living",
    title: "Warm Hearth Living Room",
    category: "living",
    categoryLabel: "Living Room",
    featured: true,
    palette: ["Warm Cream", "Warm Brown", "Sage Green"],
    tip: "Anchor neutral seating around a natural wood coffee table and layer warm accent lamps.",
    imageUrl: "https://images.unsplash.com/photo-1632829882891-5047ccc421bc?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Living room with neutral upholstered seating, fireplace mantle, and warm wood accents"
  },
  {
    id: "earthy-comfort-living",
    title: "Earthy Comfort Lounge",
    category: "living",
    categoryLabel: "Living Room",
    featured: false,
    palette: ["Warm Brown", "Terracotta", "Soft Linen"],
    tip: "Balance deep brown furniture with light woven rugs and soft throw cushions.",
    imageUrl: "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Cozy living room featuring warm brown tones, cream seating, and textured rug"
  },
  {
    id: "sage-accent-living",
    title: "Sage Accent Corner",
    category: "living",
    categoryLabel: "Living Room",
    featured: false,
    palette: ["Sage Green", "Warm Cream", "Oak Wood"],
    tip: "Pair sage upholstery with natural wood legs to keep compact seating light and airy.",
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Minimalist sage green sofa styled against a clean light wall"
  },
  {
    id: "serene-linen-bedroom",
    title: "Serene Linen Sanctuary",
    category: "bedroom",
    categoryLabel: "Bedroom",
    featured: true,
    palette: ["Warm Cream", "Sage Green", "Natural Oak"],
    tip: "Combine breathable linen bedding with indoor greenery for a calm, restful bedroom.",
    imageUrl: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Bright minimalist bedroom with soft neutral bedding and indoor potted plants"
  },
  {
    id: "cozy-retreat-bedroom",
    title: "Cozy Neutral Retreat",
    category: "bedroom",
    categoryLabel: "Bedroom",
    featured: false,
    palette: ["Warm Sand", "Terracotta", "Cream"],
    tip: "Layer two pillow textures and a warm bedside lamp to soften minimalist bedroom lines.",
    imageUrl: "https://images.unsplash.com/photo-1631510083755-11ecb5172d81?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Cozy bedroom with layered pillows, wooden nightstands, and warm wall tones"
  },
  {
    id: "artful-quiet-bedroom",
    title: "Sunlit Quiet Nook",
    category: "bedroom",
    categoryLabel: "Bedroom",
    featured: false,
    palette: ["Cream", "Warm Brown", "Charcoal"],
    tip: "Use a single framed artwork above an accent chair to define a quiet reading space.",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Contemporary room corner with a comfortable chair, warm lighting, and framed wall art"
  },
  {
    id: "natural-wood-kitchen",
    title: "Natural Wood & Stone Kitchen",
    category: "kitchen",
    categoryLabel: "Kitchen",
    featured: true,
    palette: ["Warm Oak", "Soft Linen", "Slate"],
    tip: "Warm wooden flooring softens clean stone countertops and keeps kitchens welcoming.",
    imageUrl: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Modern kitchen with light wood flooring, neutral cabinetry, and marble countertops"
  },
  {
    id: "bright-island-kitchen",
    title: "Social Center Island Kitchen",
    category: "kitchen",
    categoryLabel: "Kitchen",
    featured: false,
    palette: ["Soft Cream", "Warm Brown", "Brushed Brass"],
    tip: "Keep island counters uncluttered with one wooden bowl or ceramic pitcher as a focal point.",
    imageUrl: "https://images.unsplash.com/photo-1639173925921-5d5fd027713c?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Bright modern kitchen with center island, bar stools, and clean architectural finishes"
  },
  {
    id: "open-gathering-dining",
    title: "Open Gathering Dining Room",
    category: "dining",
    categoryLabel: "Dining Room",
    featured: false,
    palette: ["Warm Cream", "Oak Wood", "Terracotta"],
    tip: "Connect open-plan dining and living zones by repeating wood and neutral fabric tones.",
    imageUrl: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Open-plan dining area with wooden table connected to a bright living room"
  },
  {
    id: "minimalist-wood-dining",
    title: "Minimalist Oak Dining Space",
    category: "dining",
    categoryLabel: "Dining Room",
    featured: false,
    palette: ["Warm Brown", "Cream", "Sage Green"],
    tip: "Choose slender-leg dining chairs so light flows smoothly around the table.",
    imageUrl: "https://images.unsplash.com/photo-1632210826643-9ff7e84be2f9?auto=format&fit=crop&w=800&fm=webp&q=80",
    alt: "Minimalist dining room featuring a wooden dining table and balanced natural light"
  }
];

const INTERIOR_STYLES = [
  { id: "warm-minimalist", label: "Warm Minimalist (Cream & Natural Wood)" },
  { id: "earthy-sage", label: "Earthy Botanical (Sage Green & Linen)" },
  { id: "terracotta-modern", label: "Sunlit Terracotta (Warm Clay & Sand)" },
  { id: "classic-cozy", label: "Classic Cozy (Warm Brown & Layered Textiles)" }
];

const STORAGE_KEYS = {
  savedRooms: "roomscape_saved_rooms",
  styleProfile: "roomscape_style_profile",
  styleCount: "roomscape_style_count"
};

function escapeHtml(value) {
  return `${value}`
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getSavedRoomIds() {
  const raw = localStorage.getItem(STORAGE_KEYS.savedRooms);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRoomIds(ids) {
  localStorage.setItem(STORAGE_KEYS.savedRooms, JSON.stringify(ids));
}

function toggleSavedRoom(roomId) {
  const savedIds = getSavedRoomIds();
  const updatedIds = savedIds.includes(roomId)
    ? savedIds.filter((id) => id !== roomId)
    : [...savedIds, roomId];

  saveRoomIds(updatedIds);
  return updatedIds;
}

function createRoomCardMarkup(room, savedIds) {
  const isSaved = savedIds.includes(room.id);
  const buttonLabel = isSaved ? `Saved to Favorites` : `Save Favorite`;
  const buttonClass = isSaved ? `save-btn saved` : `save-btn`;
  const paletteHtml = room.palette
    .map((color) => `<span class="chip">${escapeHtml(color)}</span>`)
    .join(``);

  return `
    <article class="room-card">
      <img
        src="${room.imageUrl}"
        alt="${escapeHtml(room.alt)}"
        width="800"
        height="600"
        loading="lazy"
      >
      <div class="room-card-body">
        <div class="room-meta">
          <span>${escapeHtml(room.categoryLabel)}</span>
        </div>
        <h3>${escapeHtml(room.title)}</h3>
        <p>${escapeHtml(room.tip)}</p>
        <div class="palette-chips">${paletteHtml}</div>
        <button
          type="button"
          class="${buttonClass}"
          data-room-id="${room.id}"
          aria-pressed="${isSaved}"
        >
          ${buttonLabel}
        </button>
      </div>
    </article>
  `;
}

function renderRoomGrid(container, roomsToDisplay) {
  if (!container) {
    return;
  }

  const savedIds = getSavedRoomIds();
  if (roomsToDisplay.length === 0) {
    container.innerHTML = `
      <article class="room-card">
        <div class="room-card-body">
          <h3>No Saved Rooms Yet</h3>
          <p>Select "Save Favorite" on any room card to build your personal inspiration list.</p>
        </div>
      </article>
    `;
    return;
  }

  const cardsHtml = roomsToDisplay
    .map((room) => createRoomCardMarkup(room, savedIds))
    .join(``);

  container.innerHTML = cardsHtml;
}

function getFilteredRooms(filterValue) {
  const savedIds = getSavedRoomIds();

  if (filterValue === "all") {
    return ROOMS;
  }
  if (filterValue === "saved") {
    return ROOMS.filter((room) => savedIds.includes(room.id));
  }
  return ROOMS.filter((room) => room.category === filterValue);
}

function updateGalleryStatus(statusElement, filterValue, count) {
  if (!statusElement) {
    return;
  }

  const savedCount = getSavedRoomIds().length;
  const roomWord = count === 1 ? `design` : `designs`;

  if (filterValue === "saved") {
    statusElement.textContent = `Showing ${count} saved ${roomWord}.`;
  } else {
    statusElement.textContent = `Showing ${count} ${roomWord} (${savedCount} saved in your favorites).`;
  }
}

function initNavigationMenu() {
  const menuToggle = document.querySelector("#menu-toggle");
  const siteNav = document.querySelector("#site-nav");

  if (!menuToggle || !siteNav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", `${isOpen}`);
    menuToggle.setAttribute("aria-label", isOpen ? `Close navigation menu` : `Open navigation menu`);
    menuToggle.textContent = isOpen ? `✕` : `☰`;
  });
}

function initFeaturedSection() {
  const featuredContainer = document.querySelector("#featured-rooms");
  if (!featuredContainer) {
    return;
  }

  const featuredRooms = ROOMS.filter((room) => room.featured);
  renderRoomGrid(featuredContainer, featuredRooms);

  featuredContainer.addEventListener("click", (event) => {
    const saveButton = event.target.closest(".save-btn");
    if (!saveButton) {
      return;
    }

    const roomId = saveButton.dataset.roomId;
    if (roomId) {
      toggleSavedRoom(roomId);
      renderRoomGrid(featuredContainer, featuredRooms);
    }
  });
}

function initDesignsGallery() {
  const designsGrid = document.querySelector("#designs-grid");
  const galleryStatus = document.querySelector("#gallery-status");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!designsGrid || filterButtons.length === 0) {
    return;
  }

  let activeFilter = "all";

  const refreshGallery = () => {
    const filtered = getFilteredRooms(activeFilter);
    renderRoomGrid(designsGrid, filtered);
    updateGalleryStatus(galleryStatus, activeFilter, filtered.length);
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      refreshGallery();
    });
  });

  designsGrid.addEventListener("click", (event) => {
    const saveButton = event.target.closest(".save-btn");
    if (!saveButton) {
      return;
    }

    const roomId = saveButton.dataset.roomId;
    if (roomId) {
      toggleSavedRoom(roomId);
      refreshGallery();
    }
  });

  refreshGallery();
}

function populateStyleOptions(selectElement) {
  if (!selectElement) {
    return;
  }

  const optionsMarkup = INTERIOR_STYLES
    .map((style) => `<option value="${style.id}">${escapeHtml(style.label)}</option>`)
    .join(``);

  selectElement.insertAdjacentHTML("beforeend", optionsMarkup);
}

function renderSavedStyleFeedback(feedbackElement, profile, submissionCount) {
  if (!feedbackElement || !profile) {
    return;
  }

  const matchedStyle = INTERIOR_STYLES.find((style) => style.id === profile.stylePreference);
  const styleLabel = matchedStyle ? matchedStyle.label : profile.stylePreference;
  const displayName = profile.visitorName ? escapeHtml(profile.visitorName) : `Guest Decorator`;
  const elementsText = profile.elements.length > 0
    ? escapeHtml(profile.elements.join(", "))
    : `No specific elements selected`;
  const notesHtml = profile.styleNotes
    ? `<p><strong>Your Note:</strong> ${escapeHtml(profile.styleNotes)}</p>`
    : ``;

  feedbackElement.classList.remove("hidden");
  feedbackElement.innerHTML = `
    <h3>Thank you, ${displayName}! Your Room Style Is Saved</h3>
    <p><strong>Favorite Style:</strong> ${escapeHtml(styleLabel)}</p>
    <p><strong>Primary Room Focus:</strong> ${escapeHtml(profile.roomFocus)}</p>
    <p><strong>Preferred Elements:</strong> ${elementsText}</p>
    ${notesHtml}
    <p><strong>Total Styles Shared:</strong> ${submissionCount}</p>
    <button type="button" id="clear-saved-style" class="clear-saved-btn">Clear Saved Style</button>
  `;
}

function initStyleForm() {
  const styleForm = document.querySelector("#style-form");
  const styleSelect = document.querySelector("#stylePreference");
  const feedbackContainer = document.querySelector("#form-feedback");

  if (!styleForm || !styleSelect || !feedbackContainer) {
    return;
  }

  populateStyleOptions(styleSelect);

  const savedProfileRaw = localStorage.getItem(STORAGE_KEYS.styleProfile);
  const savedCount = Number(localStorage.getItem(STORAGE_KEYS.styleCount)) || 0;

  if (savedProfileRaw) {
    try {
      const savedProfile = JSON.parse(savedProfileRaw);
      renderSavedStyleFeedback(feedbackContainer, savedProfile, savedCount);
    } catch {
      localStorage.removeItem(STORAGE_KEYS.styleProfile);
    }
  }

  styleForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedRadio = styleForm.querySelector('input[name="roomFocus"]:checked');
    const selectedElements = Array.from(
      styleForm.querySelectorAll('input[name="elements"]:checked')
    ).map((checkbox) => checkbox.value);

    const profile = {
      stylePreference: styleSelect.value,
      roomFocus: selectedRadio ? selectedRadio.value : `Living Room`,
      elements: selectedElements,
      visitorName: styleForm.querySelector("#visitorName").value.trim(),
      styleNotes: styleForm.querySelector("#styleNotes").value.trim()
    };

    const nextCount = (Number(localStorage.getItem(STORAGE_KEYS.styleCount)) || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.styleProfile, JSON.stringify(profile));
    localStorage.setItem(STORAGE_KEYS.styleCount, `${nextCount}`);

    renderSavedStyleFeedback(feedbackContainer, profile, nextCount);
    styleForm.reset();
  });

  feedbackContainer.addEventListener("click", (event) => {
    if (event.target.id === "clear-saved-style") {
      localStorage.removeItem(STORAGE_KEYS.styleProfile);
      localStorage.removeItem(STORAGE_KEYS.styleCount);
      feedbackContainer.innerHTML = ``;
      feedbackContainer.classList.add("hidden");
    }
  });
}

function initFooterDates() {
  const currentYearSpan = document.querySelector("#currentyear");
  const lastModifiedEl = document.querySelector("#lastModified");

  if (currentYearSpan) {
    currentYearSpan.textContent = `${new Date().getFullYear()}`;
  }

  if (lastModifiedEl) {
    lastModifiedEl.textContent = `Last Modification: ${document.lastModified}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigationMenu();
  initFeaturedSection();
  initDesignsGallery();
  initStyleForm();
  initFooterDates();
});
