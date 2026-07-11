function cleanLines(text) {
  return String(text)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// 전체 가사를 슬라이드마다 2줄씩 넣습니다.
export function distributeLyricsByTwoLines(slides, fullLyricsText) {
  const lines = cleanLines(fullLyricsText);

  return slides.map((slide, slideIndex) => {
    const start = slideIndex * 2;
    const twoLines = lines.slice(start, start + 2);
    const lyrics = twoLines.join("\n");
    const firstLyric = twoLines[0] || slide.firstLyric;

    return {
      ...slide,
      lyrics,
      firstLyric
    };
  });
}
