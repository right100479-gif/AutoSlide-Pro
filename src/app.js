import { appState, DEFAULT_SETLIST_TEXT, MOVE_SCOPE_OPTIONS, SECTION_OPTIONS } from "./data.js";
import { distributeLyricsByTwoLines } from "./lyricsDistributor.js";
import { updateLiveView } from "./liveView.js";
import { createRecognitionRouter } from "./recognitionRouter.js";
import { parseSetlist } from "./setlistParser.js";
import { applyImagesToSlides, buildSlidesFromSongs } from "./slideBuilder.js";
import { saveDraft } from "./storage.js";

const elements = {
  preparePanel: document.querySelector(".prepare-panel"),
  livePanel: document.getElementById("live-panel"),
  setlistInput: document.getElementById("setlist-input"),
  applySetlistButton: document.getElementById("apply-setlist-button"),
  imageDropZone: document.getElementById("image-drop-zone"),
  imageInput: document.getElementById("image-input"),
  bulkLyricsInput: document.getElementById("bulk-lyrics-input"),
  distributeLyricsButton: document.getElementById("distribute-lyrics-button"),
  slideList: document.getElementById("slide-list"),
  slideSummary: document.getElementById("slide-summary"),
  showLiveButton: document.getElementById("show-live-button"),
  showPrepareButton: document.getElementById("show-prepare-button"),
  liveImage: document.getElementById("live-image"),
  liveEmptyMessage: document.getElementById("live-empty-message")
};

const recognitionRouter = createRecognitionRouter();

function getCurrentSlide() {
  return appState.slides.find((slide) => slide.id === appState.currentSlideId) || appState.slides[0] || null;
}

function setCurrentSlide(slideId) {
  appState.currentSlideId = slideId;
  updateLiveView(getCurrentSlide(), elements);
  renderSlides();
}

function optionHtml(options, selectedValue) {
  return options
    .map((option) => {
      const value = typeof option === "string" ? option : option.value;
      const label = typeof option === "string" ? option : option.label;
      const selected = value === selectedValue ? "selected" : "";
      return `<option value="${escapeAttr(value)}" ${selected}>${escapeHtml(label)}</option>`;
    })
    .join("");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function renderSlides() {
  elements.slideList.innerHTML = "";
  elements.slideSummary.textContent = `${appState.songs.length}곡, ${appState.slides.length}장 준비 중`;

  if (appState.slides.length === 0) {
    elements.slideList.innerHTML = `<p class="empty-text">콘티를 반영하면 슬라이드 카드가 만들어집니다.</p>`;
    return;
  }

  appState.slides.forEach((slide) => {
    const card = document.createElement("article");
    card.className = "slide-card";
    card.dataset.slideId = slide.id;

    const previewHtml = slide.imageUrl
      ? `<img src="${escapeAttr(slide.imageUrl)}" alt="${escapeAttr(slide.imageName || "슬라이드 이미지")}">`
      : `<span>이미지 없음</span>`;

    card.innerHTML = `
      <button class="preview" type="button" aria-label="${slide.number}번 슬라이드 선택">
        ${previewHtml}
      </button>
      <div class="card-fields">
        <label class="field">
          <span>슬라이드 번호</span>
          <div class="slide-number">#${slide.number}</div>
        </label>
        <label class="field">
          <span>곡명</span>
          <input data-field="songTitle" value="${escapeAttr(slide.songTitle)}">
        </label>
        <label class="field">
          <span>구간</span>
          <select data-field="section">${optionHtml(SECTION_OPTIONS, slide.section)}</select>
        </label>
        <label class="field">
          <span>이동 키워드</span>
          <input data-field="moveKeyword" value="${escapeAttr(slide.moveKeyword)}">
        </label>
        <label class="field">
          <span>첫 가사</span>
          <input data-field="firstLyric" value="${escapeAttr(slide.firstLyric)}">
        </label>
        <label class="field">
          <span>이동 범위</span>
          <select data-field="moveScope">${optionHtml(MOVE_SCOPE_OPTIONS, slide.moveScope)}</select>
        </label>
        <label class="field wide">
          <span>가사 입력</span>
          <textarea data-field="lyrics" spellcheck="false">${escapeHtml(slide.lyrics)}</textarea>
        </label>
      </div>
    `;

    const previewButton = card.querySelector(".preview");
    previewButton.addEventListener("click", () => setCurrentSlide(slide.id));

    card.querySelectorAll("[data-field]").forEach((field) => {
      field.addEventListener("input", () => {
        updateSlideField(slide.id, field.dataset.field, field.value);
      });
    });

    elements.slideList.appendChild(card);
  });
}

function updateSlideField(slideId, fieldName, value) {
  const slide = appState.slides.find((item) => item.id === slideId);
  if (!slide) return;

  slide[fieldName] = value;
  saveDraft(appState);

  if (slideId === appState.currentSlideId) {
    updateLiveView(slide, elements);
  }
}

function applySetlist() {
  const songs = parseSetlist(elements.setlistInput.value);

  appState.songs = songs;
  appState.slides = buildSlidesFromSongs(songs, appState.slides);
  appState.currentSlideId = appState.slides[0]?.id || null;

  saveDraft(appState);
  renderSlides();
  updateLiveView(getCurrentSlide(), elements);
}

function handleImageFiles(files) {
  const imageFiles = Array.from(files).filter((file) => file.type.startsWith("image/"));
  if (imageFiles.length === 0) return;

  appState.slides = applyImagesToSlides(appState.slides, imageFiles);
  appState.currentSlideId = appState.currentSlideId || appState.slides[0]?.id || null;

  saveDraft(appState);
  renderSlides();
  updateLiveView(getCurrentSlide(), elements);
}

function distributeLyrics() {
  appState.slides = distributeLyricsByTwoLines(appState.slides, elements.bulkLyricsInput.value);
  saveDraft(appState);
  renderSlides();
}

function showLivePanel() {
  elements.preparePanel.classList.add("hidden");
  elements.livePanel.classList.add("active");
  updateLiveView(getCurrentSlide(), elements);
}

function showPreparePanel() {
  elements.livePanel.classList.remove("active");
  elements.preparePanel.classList.remove("hidden");
}

function bindEvents() {
  elements.applySetlistButton.addEventListener("click", applySetlist);
  elements.distributeLyricsButton.addEventListener("click", distributeLyrics);
  elements.showLiveButton.addEventListener("click", showLivePanel);
  elements.showPrepareButton.addEventListener("click", showPreparePanel);

  elements.imageDropZone.addEventListener("click", () => elements.imageInput.click());
  elements.imageDropZone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") elements.imageInput.click();
  });
  elements.imageInput.addEventListener("change", (event) => handleImageFiles(event.target.files));

  elements.imageDropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    elements.imageDropZone.classList.add("drag-over");
  });
  elements.imageDropZone.addEventListener("dragleave", () => {
    elements.imageDropZone.classList.remove("drag-over");
  });
  elements.imageDropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    elements.imageDropZone.classList.remove("drag-over");
    handleImageFiles(event.dataTransfer.files);
  });
}

function init() {
  elements.setlistInput.value = elements.setlistInput.value || DEFAULT_SETLIST_TEXT;
  bindEvents();
  applySetlist();

  // 지금은 사용하지 않지만, 다음 단계에서 음성 인식 이동 판단을 여기에 연결합니다.
  console.info("Recognition router ready:", recognitionRouter.isEnabled);
}

init();
