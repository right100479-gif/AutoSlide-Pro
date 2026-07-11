// 다음 단계에서 음성 인식 결과를 슬라이드 이동으로 바꾸는 역할을 맡을 파일입니다.
// 이번 단계에서는 자동 넘김을 구현하지 않고, 사용할 데이터 구조만 정해 둡니다.

export function createRecognitionRouter() {
  return {
    isEnabled: false,
    findTargetSlide() {
      return null;
    }
  };
}
