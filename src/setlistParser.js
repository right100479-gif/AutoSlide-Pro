// 콘티 한 줄에서 번호, 곡명, 괄호 안 슬라이드 수를 읽습니다.
function parseSetlistLine(line, fallbackOrder) {
  const withoutNumber = line.replace(/^\s*\d+[\.\)\-\s]+/, "").trim();
  if (!withoutNumber) return null;

  const countMatch = withoutNumber.match(/^(.*?)\s*[\(\[\{]\s*(\d+)\s*[\)\]\}]\s*$/);
  const title = countMatch ? countMatch[1].trim() : withoutNumber;
  const slideCount = countMatch ? Number(countMatch[2]) : 1;

  if (!title) return null;

  return {
    id: `song-${fallbackOrder}`,
    order: fallbackOrder,
    title,
    slideCount: Number.isFinite(slideCount) && slideCount > 0 ? slideCount : 1
  };
}

export function parseSetlist(text) {
  return String(text)
    .split(/\r?\n/)
    .map((line, index) => parseSetlistLine(line, index + 1))
    .filter(Boolean);
}
