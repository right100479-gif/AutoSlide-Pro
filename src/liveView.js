// 라이브 화면에는 슬라이드 이미지만 표시합니다. 가사는 절대 넣지 않습니다.
export function updateLiveView(slide, elements) {
  const { liveImage, liveEmptyMessage } = elements;

  if (slide?.imageUrl) {
    liveImage.src = slide.imageUrl;
    liveImage.style.display = "block";
    liveEmptyMessage.style.display = "none";
    return;
  }

  liveImage.removeAttribute("src");
  liveImage.style.display = "none";
  liveEmptyMessage.style.display = "block";
}
