export const SECTION_OPTIONS = ["1절", "2절", "3절", "후렴", "브릿지", "엔딩"];

export const MOVE_SCOPE_OPTIONS = [
  { value: "same-song", label: "같은 곡 우선" },
  { value: "next-song", label: "다음 곡 이동용" },
  { value: "global", label: "전체 허용" },
  { value: "disabled", label: "자동이동 안함" }
];

export const DEFAULT_SETLIST_TEXT = `1. 내 모습 이대로 (4)
2. 꽃들도 (2)`;

export const appState = {
  songs: [],
  slides: [],
  currentSlideId: null
};
