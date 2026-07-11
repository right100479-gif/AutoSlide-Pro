import { SECTION_OPTIONS } from "./data.js";

function createSlide(song, slideIndexInSong, globalIndex, previousSlide) {
  return {
    id: `slide-${globalIndex + 1}`,
    number: globalIndex + 1,
    songId: song.id,
    songTitle: song.title,
    section: SECTION_OPTIONS[slideIndexInSong] || "후렴",
    lyrics: previousSlide?.lyrics || "",
    moveKeyword: previousSlide?.moveKeyword || "",
    firstLyric: previousSlide?.firstLyric || "",
    moveScope: previousSlide?.moveScope || "same-song",
    imageUrl: previousSlide?.imageUrl || "",
    imageName: previousSlide?.imageName || ""
  };
}

// 콘티의 곡별 슬라이드 수에 맞춰 전체 슬라이드 배열을 새로 만듭니다.
export function buildSlidesFromSongs(songs, previousSlides = []) {
  const slides = [];

  songs.forEach((song) => {
    for (let index = 0; index < song.slideCount; index += 1) {
      const previousSlide = previousSlides[slides.length];
      slides.push(createSlide(song, index, slides.length, previousSlide));
    }
  });

  return slides;
}

export function applyImagesToSlides(slides, files) {
  const nextSlides = slides.map((slide) => ({ ...slide }));

  files.forEach((file, index) => {
    if (!nextSlides[index]) return;
    nextSlides[index].imageUrl = URL.createObjectURL(file);
    nextSlides[index].imageName = file.name;
  });

  return nextSlides;
}
