# AutoSlide Pro (미완성 · 실험 버전)

> ⚠️ **지금 쓰는 버전이 아닙니다.** 예배에서 쓰는 앱은 [`right100479-gif/auto-slide`](https://github.com/right100479-gif/auto-slide) — **<https://right100479-gif.github.io/auto-slide/>** 입니다.

2026-07-11에 "스마트 예배 프레젠테이션 시스템"이라는 이름으로 구조를 새로 잡기 시작한 골격입니다. 두 번째 커밋("AutoSlide Pro 1차 구조 추가") 이후로 이어지지 않았습니다.

**GitHub Pages에 배포된 적이 없어서 열리는 주소가 없습니다.** 아래처럼 PC에서 로컬 서버로만 확인할 수 있습니다.

```bash
node work/dev-server.js      # http://127.0.0.1:4173
```

## 무엇이 되어 있고 무엇이 안 되어 있나

되어 있는 것

- 콘티 입력 → 슬라이드 카드 생성, 이미지 선택, 가사 2줄 자동 분배 (`src/setlistParser.js`, `src/slideBuilder.js`, `src/lyricsDistributor.js`)
- 준비 화면 / 라이브 화면 전환 (`src/liveView.js`)
- localStorage 임시 저장 (`src/storage.js`)

안 되어 있는 것

- **자동 넘김:** `src/recognitionRouter.js`는 `isEnabled: false`이고 `findTargetSlide()`가 `null`만 돌려줍니다. 주석에도 "다음 단계에서 연결합니다"라고만 적혀 있습니다.
- **이미지 저장:** `src/storage.js`는 이미지 데이터를 저장하지 않고 비웁니다(`imageUrl: ""`). 새로 고치면 악보 이미지가 사라집니다.
- 프로젝터 송출, `.praise` 내보내기/불러오기, 음성인식 모두 없습니다.

## 왜 지금 버전을 쓰는지

`auto-slide`(v7.5)가 위에 빠진 기능을 모두 갖고 실제 예배에서 쓰고 있습니다. 이 저장소는 "모듈로 나눠 다시 만들어 보기" 시도의 기록으로만 남겨 둡니다. 이 저장소를 지우거나 보관 처리하지는 않았습니다 — 필요하면 그때 따로 결정하면 됩니다.
