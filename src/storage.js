const STORAGE_KEY = "autoslide-pro-draft";

// 지금은 간단한 임시 저장 뼈대입니다. 이미지 파일 자체는 브라우저 보안상 저장하지 않습니다.
export function saveDraft(state) {
  const safeState = {
    songs: state.songs,
    slides: state.slides.map((slide) => ({
      ...slide,
      imageUrl: "",
      imageName: slide.imageName || ""
    })),
    currentSlideId: state.currentSlideId
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(safeState));
}

export function loadDraft() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
