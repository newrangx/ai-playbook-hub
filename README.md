# ai-playbook-hub

AI 활용법 & GitHub 추천 3안 대시보드. 한성 님(15년 차 디자이너, 뉴랑 디자인·뉴랑마켓·글반장)에게 실제 적용할 항목만 골라 한 화면에서 훑고 담는 도구.

- 라이브: https://newrangx.github.io/ai-playbook-hub/
- 데이터: `data/items.js` — SNS·블로그 14건, GitHub 19건 (2026-12-12 01:00 KST 확인)
- 3안: `gemini.html`(교차 필터·위험 배지) / `muse.html`(분야 먼저·비교 시트) / `pickle.html`(키보드·밀도)
- 공통: `assets/base.css`, `assets/core.js` (필터·담기·드로어·테마)
- 검수: `preview/frame.html?src=gemini.html&theme=dark&key=aihub-gemini-v1` — 1440×900 고정 프레임

데이터를 고칠 때는 `gemini/muse/pickle.html`의 `data/items.js?v=...` 버전 문자열도 함께 올린다(브라우저 캐시).
