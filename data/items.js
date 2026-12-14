/* AI 활용법 & GitHub 추천 — 수집 데이터 (2026-12-12 01:00 KST 확인)
   모든 URL·별 수·푸시 날짜는 실제 확인값. 요약은 원문 내용을 한국어로 정리. */
window.AIHUB_META = {
  updated: '2026-12-12',
  checked: '2026-12-12 01:00 KST',
  note: 'SNS·블로그 14건은 원문을 열어 확인했고, GitHub 19건은 GitHub API로 별 수·최근 푸시·라이선스를 직접 조회했습니다.'
};

window.AIHUB_ITEMS = [
  /* ---------------- SNS · 블로그 (14) ---------------- */
  {
    id: 'x-gemini-chrome-skill',
    type: 'sns', tool: 'gemini',
    source: 'X · @smartzgh', date: '2026-12-11',
    url: 'https://x.com/smartzgh/status/2131407661795332578', likes: 0, replies: 1,
    title: 'Gemini in Chrome 스킬, 12월 10일 3가지 업그레이드',
    summary: '크롬 안 Gemini 스킬이 ①대화로 스킬 생성 ②샘플·체크리스트 첨부 ③상황에 맞으면 자동 적용으로 바뀜. "/"+스킬명으로 직접 호출. 데스크톱 순차 배포.',
    apply: '카드뉴스 규격·상세페이지 톤 같은 반복 지시문을 스킬로 저장해 두면 매번 다시 쓰지 않는다. 외주 PPT·카드뉴스 반복 작업의 첫 후보.',
    area: ['외주·디자인', '업무 시스템']
  },
  {
    id: 'x-notebooklm-comic',
    type: 'sns', tool: 'gemini',
    source: 'X · @665162', date: '2026-12-11',
    url: 'https://x.com/665162/status/2131418503416610877', likes: 7, replies: 5,
    title: 'NotebookLM, PDF·노트를 멀티컷 만화로 (Studio → Comic)',
    summary: 'Gemini Notebook의 만화 기능이 웹에서 전체 공개. 자료를 넣으면 여러 컷 만화로 그리고, 화풍·언어·길이를 고르고 페이지 단위 수정 가능. 무료도 되지만 사용량 한도가 있음.',
    apply: '글반장 카드뉴스나 뉴랑마켓 상세페이지의 설명 컷 초안을 자료에서 바로 뽑는 용도. 완성본이 아니라 스토리보드 단계로 쓴다.',
    area: ['글반장', '뉴랑마켓']
  },
  {
    id: 'x-notebooklm-g4',
    type: 'sns', tool: 'gemini',
    source: 'X · @xwbbb8', date: '2026-12-11',
    url: 'https://x.com/xwbbb8/status/2131418228668895657', likes: 2, replies: 4,
    title: 'NotebookLM이 Gemini 4로 — "환각 93% 감소" 주장 (작성자 수치)',
    summary: '작성자 주장: 12월 10일 업그레이드로 환각 93% 감소, 인용 21% 증가, 복잡한 질의 33% 이상 빨라지고 한 번에 최대 600개 출처를 종합. 단, 이 수치는 게시자 주장이며 공식 자료로 확인하지 않음.',
    apply: '수치 자체를 믿을 일은 아니고, "출처 목록을 먼저 뽑게 하고 결론은 그다음"이라는 습관만 가져간다. 리포트·시장조사 검산 절차에 그대로 붙는다.',
    area: ['업무 시스템']
  },
  {
    id: 'x-prompt-reference',
    type: 'sns', tool: 'multi',
    source: 'X · @Andrew_Blumson', date: '2026-12-11',
    url: 'https://x.com/Andrew_Blumson/status/2131403902889103451', likes: 2, replies: 1,
    title: '"make graphics nice"는 통하지 않는다 — 레퍼런스+정확한 단어',
    summary: '이미지·영상 모델은 레퍼런스 이미지나 아주 구체적인 문장에만 반응. 색·질감·금지 요소를 문장으로 지정하고 수백 번 반복 수정하는 방식. 좋은 결과는 모델이 아니라 반복에서 나옴.',
    apply: '카드뉴스 일러스트 지시문에 색 코드(#F7F0E6)·붓터치·금지 요소를 문장으로 넣는 방식과 일치. 프롬프트 템플릿에 금지 항목 칸을 고정한다.',
    area: ['외주·디자인', '글반장']
  },
  {
    id: 'blog-pickle-month',
    type: 'blog', tool: 'pickle',
    source: '블로그 · 니스럭키데이즈', date: '2026-12-04',
    url: 'https://niceluckydays.com/entry/%ED%94%BC%ED%81%B4-AI-%ED%9B%84%EA%B8%B0-%ED%95%9C%EB%8B%AC-%EC%82%AC%EC%9A%A9%EA%B8%B0-%EC%B4%88%EB%8C%80%EC%9E%A5',
    title: '피클 한 달 — 새벽 4시 쇼츠 예약, 티스토리 하루 3편',
    summary: '한 달 뒤 쇼츠가 새벽에 만들어져 예약되고, 아침 9시·낮 12시·저녁 6시 티스토리 글이 올라감. 블로그스팟 3곳·네이버 3곳 운영. 미니앱 6개를 만들어 GitHub Pages에 올림.',
    apply: '발행을 자동화하려면 "무엇을 올릴지"를 사람이 정하는 구조가 필요하다는 결론. 글반장 SNS 발행에 주제만 넘기는 방식으로 부분 적용.',
    area: ['글반장', '일상 자동화']
  },
  {
    id: 'blog-pickle-7days',
    type: 'blog', tool: 'pickle',
    source: '블로그 · bysoohanmoo', date: '2026-11-13',
    url: 'https://bysoohanmoo.com/blog/pickle-ai-assistant-7days',
    title: '마케터가 7일 써본 피클 5기능 — 경쟁사 모니터링이 제일 실무적',
    summary: '아침 일정 브리핑, 전화 대행, 경쟁사 프로모션·상세페이지 소구점 변화 모니터링, 메일 선별·회신 초안, 노션 정리. 아쉬운 점은 PC 화면이 모바일 미러링처럼 작게 보이는 것.',
    apply: '경쟁사 상세페이지 소구점 추적은 뉴랑마켓에 바로 붙는 항목. PC에서는 결과를 노션·드라이브로 받아 보는 흐름으로 쓴다.',
    area: ['뉴랑마켓', '업무 시스템']
  },
  {
    id: 'blog-pickle-check',
    type: 'blog', tool: 'pickle',
    source: '블로그 · datapopcorn', date: '2026-10-26',
    url: 'https://datapopcorn.ai/blog/pickle-ai-agent-guide',
    title: '피클 첫 일 맡기기 — 캘린더 하나부터, 조사 결과는 검산',
    summary: '처음부터 다 연결하지 말고 캘린더 하나만 연결. 같은 조사를 맡겼더니 대관 공간 3곳 중 1곳의 주소·가격 공개 여부가 틀렸고, "미공개"처럼 그럴듯한 표현이었다. "알림 등록했다"는 말은 어디에 등록했는지 확인해야 함.',
    apply: '조사 결과 표를 받으면 출처 링크를 한 번씩 누르는 절차를 내 작업 규칙에 넣는다. 외주 견적·시장 조사에 그대로 적용.',
    area: ['업무 시스템']
  },
  {
    id: 'blog-pickle-5',
    type: 'blog', tool: 'pickle',
    source: '블로그 · jjung3.tistory', date: '2026-11-27',
    url: 'https://jjung3.tistory.com/6',
    title: '피클 활용 5가지 — 브리핑 형식은 한 번 고정해 두면 매일 읽힌다',
    summary: '아침 날씨·일정 브리핑에 "어제보다 몇 도 낮은지", "비 오면 출퇴근 시간대를 맨 앞에" 같은 조건을 걸어 두면 매일 같은 형식으로 온다. 체험단 마감·발표일, 원고 목차 초안, 한도 초기화(오전 4시) 티켓도 정리.',
    apply: '브리핑 프롬프트를 형식으로 고정하는 발상은 글반장·매출 확인 브리핑에 그대로. 매일 같은 자리에서 같은 순서로 읽게 만든다.',
    area: ['일상 자동화', '업무 시스템']
  },
  {
    id: 'blog-pickle-10days',
    type: 'blog', tool: 'pickle',
    source: '블로그 · mamal1.tistory', date: '2026-11-20',
    url: 'https://mamal1.tistory.com/24',
    title: '피클 열흘 — 한도는 기능이 아니라 운영 규칙으로 관리한다',
    summary: '확인만 하는 일은 루틴으로 돌려 한도를 아끼고, 발행·예약처럼 되돌리기 어려운 일은 저녁 슬롯에 둔다. 채널별로 슬롯을 분리해 하나가 막혀도 뒤가 밀리지 않게. 한도 80%가 넘으면 새 작업은 다음 날로.',
    apply: '작업을 "확인 / 초안 / 되돌릴 수 없는 실행" 3분류로 나눠 배치하는 규칙. 피클에게 일을 맡기는 방식 자체를 이 규칙으로 정리한다.',
    area: ['일상 자동화', '업무 시스템']
  },
  {
    id: 'note-muse-mv',
    type: 'blog', tool: 'muse',
    source: 'note · hana_etc', date: '2026-11-08',
    url: 'https://note.com/hana_etc/n/nce9b36fc56e5',
    title: 'Muse로 MV 한 편 — Gemini 8초 영상 + 곡 + 가사로 끝까지',
    summary: 'Gemini로 만든 8초 영상, SUNO 곡, 가사를 Muse에 올려 루프·가로 변환·가사 타이밍·이퀄라이저를 말로 지시. 마지막엔 유튜브 스튜디오에 비공개로 업로드하고 설명·태그·썸네일까지 만듦.',
    apply: '영상 편집 프로그램 없이 "지시문 → 결과물"로 끝내는 흐름. 뉴랑마켓 숏폼 소스를 만들 때 이 순서(소스→합치기→비율→업로드)를 그대로 쓴다.',
    area: ['뉴랑마켓', '외주·디자인']
  },
  {
    id: 'note-muse-halloween',
    type: 'blog', tool: 'muse',
    source: 'note · kouchun888', date: '2026-10-31',
    url: 'https://note.com/kouchun888/n/n96c08f57f908',
    title: 'Muse 할로윈 영상 — 아이디어 5개 → 번호로 선택 → 9:16 재제작',
    summary: '처음부터 완성된 그림을 정하지 않고 아이디어 5개를 받아 번호로 고름. 3편을 하나로 합치고 음악을 통일한 뒤, 세로 9:16으로 다시 만듦. 지시는 "3번으로 만들어줘" 수준으로 짧게.',
    apply: '기획이 비어 있을 때 "아이디어 5개 먼저"로 시작하는 방식. 글반장 카드뉴스 콘셉트 회의를 혼자 할 때 쓸 수 있는 절차.',
    area: ['글반장', '외주·디자인']
  },
  {
    id: 'blog-muse-clip',
    type: 'blog', tool: 'muse',
    source: '블로그 · 조각보', date: '2026-12-10',
    url: 'https://jogakbolog.thecurated.co.kr/how-to-make-ai-video-clip-meta-muse-app/',
    title: 'Meta Muse로 10초 클립·블로그용 GIF까지 한 번에',
    summary: '텍스트나 사진 한 장으로 5~10초 클립 생성, 채팅 지시로 자르기·이어붙이기·GIF 변환·TTS. 비율(1:1, 9:16)과 길이를 함께 적으면 정확도가 올라감. 세밀한 한국어 자막은 캡컷·Edits로 넘김.',
    apply: '블로그·상세페이지에 움직이는 이미지가 필요할 때 변환 사이트를 거치지 않는 경로. 상세페이지 GIF 소재에 바로 쓴다.',
    area: ['뉴랑마켓', '글반장']
  },
  {
    id: 'note-muse-43',
    type: 'blog', tool: 'muse',
    source: 'note · noel_ai_lab', date: '2026-10-24',
    url: 'https://note.com/noel_ai_lab/n/n49e3614af836',
    title: '하루 43편 만들어본 기록 — 레퍼런스 이미지와 초 단위 지시가 갈랐다',
    summary: '텍스트만으로 만든 영상은 그림도 움직임도 아쉬움. 레퍼런스 이미지를 직접 주니 그림은 좋아졌고, 10초를 5구간으로 나눠 초 단위 동작을 쓰니 의도대로 나옴. "1초에 사건을 넣어야 스크롤이 멈춘다". 무료 한도는 43편에 99% 소진.',
    apply: '영상 지시문에 타임코드(0~1초, 1~3초)를 넣는 방식. 숏폼 첫 1초 설계 규칙으로 고정한다.',
    area: ['뉴랑마켓', '외주·디자인']
  },
  {
    id: 'velog-muse-avatar',
    type: 'blog', tool: 'muse',
    source: 'velog · @mimic1995', date: '',
    url: 'https://velog.io/@mimic1995/META-muse.ai-%EC%82%AC%EC%9A%A9%EA%B8%B0',
    title: 'Muse 아바타 사용기 — 생성은 되지만 일관성이 흔들린다',
    summary: '아바타를 만들어도 여러 외형·동작이 번갈아 출력되는 문제가 있었고, 시간이 지나자 처음 만든 1개만 남음. 아바타 자체는 정적이라 움직이는 기본 아바타와 다름.',
    apply: '브랜드 캐릭터를 아바타로 고정해 쓰는 용도로는 아직 이르다는 판단 근거. 뉴랑마켓 캐릭터 영상은 보류.',
    area: ['뉴랑마켓']
  },

  /* ---------------- GitHub (19) ---------------- */
  {
    id: 'gh-uiux', type: 'github', tool: 'multi',
    source: 'GitHub · nextlevelbuilder', date: '2026-12-10',
    url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    title: 'ui-ux-pro-max-skill', stars: 162484, license: 'MIT',
    summary: '여러 플랫폼의 UI/UX를 설계할 때 쓰는 "디자인 지능" 스킬. AI 코딩 에이전트에 붙여 화면 구조·컴포넌트 판단을 시키는 용도.',
    apply: '새 대시보드·상세페이지 초안을 에이전트에게 맡길 때 기준을 넣는 부품. 내 판단을 대체하는 게 아니라 초안 속도를 올리는 쪽.',
    area: ['외주·디자인', '구직·포트폴리오']
  },
  {
    id: 'gh-pptx', type: 'github', tool: 'multi',
    source: 'GitHub · hugohe3', date: '2026-12-11',
    url: 'https://github.com/hugohe3/ppt-master',
    title: 'ppt-master', stars: 83953, license: 'MIT',
    summary: '문서나 주제를 넣으면 네이티브 PowerPoint(도형·전환·애니메이션·차트·표)로 만듦. 발표 노트를 음성 내레이션으로 바꾸고, 내 .pptx 템플릿을 그대로 쓸 수 있음.',
    apply: '외주 PPT에서 "내 템플릿을 지키면서 초안만 빠르게"가 가능한지가 핵심. 납품용은 아니고 목차·초안 단계 도구로 검토.',
    area: ['외주·디자인', '구직·포트폴리오']
  },
  {
    id: 'gh-guizang-ppt', type: 'github', tool: 'multi',
    source: 'GitHub · op7418', date: '2026-10-30',
    url: 'https://github.com/op7418/guizang-ppt-skill',
    title: 'guizang-ppt-skill', stars: 31218, license: 'AGPL-3.0',
    summary: '매거진·스위스 레이아웃 중심의 HTML 슬라이드 덱을 만드는 에이전트 스킬. 이미지 프롬프트, SNS 커버, 발표 런타임까지 포함.',
    apply: '카드뉴스를 웹 슬라이드로 넘길 때 참고. AGPL이라 결과물을 서비스로 배포할 때 조건을 확인해야 함 — 내부 제작용으로만.',
    area: ['글반장', '외주·디자인']
  },
  {
    id: 'gh-figma-mcp', type: 'github', tool: 'multi',
    source: 'GitHub · GLips', date: '2026-12-08',
    url: 'https://github.com/GLips/Figma-Context-MCP',
    title: 'Figma-Context-MCP', stars: 16430, license: 'MIT',
    summary: 'Figma 레이아웃 정보를 AI 코딩 에이전트(Cursor 등)에 넘겨 주는 MCP 서버. 디자인을 코드로 옮길 때 좌표·스타일을 직접 읽힘.',
    apply: '오래 미뤄둔 "시안 → 퍼블리싱" 구간을 줄이는 쪽. 외주 퍼블리싱 검수에도 쓴다.',
    area: ['외주·디자인', '업무 시스템']
  },
  {
    id: 'gh-design-extract', type: 'github', tool: 'multi',
    source: 'GitHub · Manavarya09', date: '2026-12-09',
    url: 'https://github.com/Manavarya09/design-extract',
    title: 'design-extract', stars: 5312, license: 'MIT',
    summary: '웹사이트 하나에서 디자인 시스템을 뽑아 DTCG 토큰, Figma 변수, Tailwind v4, shadcn/ui, iOS·Android·Flutter 코드로 내보냄. CSS 건강 검진·WCAG 점검도 포함.',
    apply: '경쟁사·레퍼런스 사이트의 색·간격 체계를 숫자로 뽑아 비교하는 용도. "레퍼런스는 톤만 참고" 원칙의 근거 자료가 된다.',
    area: ['외주·디자인', '구직·포트폴리오']
  },
  {
    id: 'gh-s2c', type: 'github', tool: 'multi',
    source: 'GitHub · abi', date: '2026-11-15',
    url: 'https://github.com/abi/screenshot-to-code',
    title: 'screenshot-to-code', stars: 81749, license: 'MIT',
    summary: '스크린샷을 넣으면 HTML/Tailwind/React/Vue 코드로 변환. 목업을 바로 동작하는 페이지로 옮기는 도구.',
    apply: '상세페이지·랜딩 초안을 캡처에서 바로 세울 때. 다만 결과 코드는 손을 봐야 하므로 납품 전 검수 필수.',
    area: ['외주·디자인', '뉴랑마켓']
  },
  {
    id: 'gh-remotion', type: 'github', tool: 'multi',
    source: 'GitHub · remotion', date: '2026-12-11',
    url: 'https://github.com/remotion-dev/remotion',
    title: 'remotion', stars: 78965, license: '확인 필요',
    summary: 'React 컴포넌트로 영상을 만드는 프레임워크. 데이터·템플릿을 바꿔 같은 포맷의 영상을 반복 생성하는 데 강함.',
    apply: '글반장 문장 카드 영상처럼 "같은 포맷, 다른 문장"을 매일 뽑는 작업에 맞음. 라이선스는 회사 규모별 조건이 있어 확인 필요.',
    area: ['글반장']
  },
  {
    id: 'gh-n8n', type: 'github', tool: 'multi',
    source: 'GitHub · n8n-io', date: '2026-12-11',
    url: 'https://github.com/n8n-io/n8n',
    title: 'n8n', stars: 213846, license: '확인 필요',
    summary: '400개 이상 서비스를 연결하는 워크플로 자동화 플랫폼. AI 노드가 내장돼 있어 주문·문의·발행 흐름을 시각적으로 조립.',
    apply: '뉴랑마켓 주문 알림, 글반장 신고 글 수집 같은 반복 업무를 서버에서 돌리는 쪽. 다만 직접 운영 서버가 필요해 유지비가 든다.',
    area: ['업무 시스템', '뉴랑마켓']
  },
  {
    id: 'gh-n8n-templates', type: 'github', tool: 'multi',
    source: 'GitHub · enescingoz', date: '2026-09-12',
    url: 'https://github.com/enescingoz/awesome-n8n-templates',
    title: 'awesome-n8n-templates', stars: 26784, license: '확인 필요',
    summary: 'Gmail·텔레그램·슬랙·노션·구글드라이브·OpenAI를 잇는 무료 n8n 템플릿 280여 개. 가져다 자격증명만 넣으면 돌아가는 형태.',
    apply: 'n8n을 쓰기로 했을 때 처음부터 짜지 않는 시작점. 3일 이상 걸릴 자동화만 후보로 올린다.',
    area: ['업무 시스템']
  },
  {
    id: 'gh-dify', type: 'github', tool: 'multi',
    source: 'GitHub · langgenius', date: '2026-12-11',
    url: 'https://github.com/langgenius/dify',
    title: 'dify', stars: 162855, license: '확인 필요',
    summary: '에이전트·RAG 파이프라인을 한 화면에서 조립하는 플랫폼. 모델·도구를 바꿔 끼우며 프로토타입에서 운영까지 가는 구조.',
    apply: '글반장 2,898문장을 근거로 답하는 검색 챗봇을 만들 때 후보. 자체 호스팅 비용·권한 설계가 필요해 단계적으로.',
    area: ['글반장', '업무 시스템']
  },
  {
    id: 'gh-gemini-cli', type: 'github', tool: 'gemini',
    source: 'GitHub · google-gemini', date: '2026-12-11',
    url: 'https://github.com/google-gemini/gemini-cli',
    title: 'gemini-cli', stars: 109908, license: 'Apache-2.0',
    summary: '터미널에서 Gemini를 에이전트로 쓰는 오픈소스 도구. 저장소를 읽고 파일을 고치고 명령을 실행.',
    apply: '내 사이트 저장소를 터미널에서 바로 고치는 작업에 쓴다. 무료 한도가 있어 큰 작업은 나눠서.',
    area: ['업무 시스템']
  },
  {
    id: 'gh-gemini-cookbook', type: 'github', tool: 'gemini',
    source: 'GitHub · google-gemini', date: '2026-12-11',
    url: 'https://github.com/google-gemini/cookbook',
    title: 'gemini cookbook', stars: 18191, license: 'Apache-2.0',
    summary: 'Gemini API 예제·가이드 모음. 이미지·문서·오디오 입력, 구조화 출력 같은 기능별 레시피.',
    apply: '제미나이를 앱이나 스크립트에 붙일 때 첫 참고. 당장은 읽을거리보다 사례 찾기용.',
    area: ['업무 시스템']
  },
  {
    id: 'gh-claude-code', type: 'github', tool: 'multi',
    source: 'GitHub · anthropics', date: '2026-12-11',
    url: 'https://github.com/anthropics/claude-code',
    title: 'claude-code', stars: 158984, license: '확인 필요',
    summary: '터미널에서 저장소를 이해하고 파일 수정·git 작업까지 하는 코딩 에이전트. 자연어 지시로 반복 작업을 처리.',
    apply: '사이트 여러 개를 굴리는 지금 구조에서 배포·수정을 빠르게 하는 쪽. 이미 쓰는 경로라면 프롬프트 규칙만 정리.',
    area: ['업무 시스템']
  },
  {
    id: 'gh-prompt-guide', type: 'github', tool: 'multi',
    source: 'GitHub · dair-ai', date: '2026-03-11',
    url: 'https://github.com/dair-ai/Prompt-Engineering-Guide',
    title: 'Prompt-Engineering-Guide', stars: 80693, license: 'MIT',
    summary: '프롬프트 엔지니어링·컨텍스트 엔지니어링·RAG·에이전트에 관한 가이드와 논문, 노트북 모음.',
    apply: '지시문이 길어질 때 구조를 잡는 참고서. 매번 쓰는 지시문을 템플릿으로 고정하는 근거.',
    area: ['업무 시스템', '구직·포트폴리오']
  },
  {
    id: 'gh-mcp-servers', type: 'github', tool: 'multi',
    source: 'GitHub · punkpeye', date: '2026-12-09',
    url: 'https://github.com/punkpeye/awesome-mcp-servers',
    title: 'awesome-mcp-servers', stars: 99051, license: 'MIT',
    summary: 'MCP 서버 목록. AI 에이전트가 노션·드라이브·피그마·브라우저 같은 외부 도구를 직접 다루게 하는 연결 부품을 모아 둠.',
    apply: '피클·제미나이에 붙일 연결을 고를 때 카탈로그로 쓴다. 참조 구현은 modelcontextprotocol/servers(92,760).',
    area: ['업무 시스템']
  },
  {
    id: 'gh-comfyui', type: 'github', tool: 'multi',
    source: 'GitHub · Comfy-Org', date: '2026-12-11',
    url: 'https://github.com/Comfy-Org/ComfyUI',
    title: 'ComfyUI', stars: 150898, license: 'GPL-3.0',
    summary: '노드 그래프로 이미지 생성 파이프라인을 짜는 로컬 추론 엔진. 같은 워크플로로 여러 장을 일관되게 뽑는 데 강함.',
    apply: '상세페이지 배경·일러스트를 같은 톤으로 대량 생성할 때. GPU·설치 부담이 있어 당장은 보류 후보.',
    area: ['뉴랑마켓', '외주·디자인']
  },
  {
    id: 'gh-llm-apps', type: 'github', tool: 'multi',
    source: 'GitHub · Shubhamsaboo', date: '2026-12-08',
    url: 'https://github.com/Shubhamsaboo/awesome-llm-apps',
    title: 'awesome-llm-apps', stars: 147638, license: 'Apache-2.0',
    summary: '무료로 돌려볼 수 있는 AI 에이전트·RAG 앱 100여 개. 필요한 기능을 골라 구조를 참고하는 카탈로그.',
    apply: '미니앱·업무 도구를 새로 만들 때 "이미 있는 것"을 먼저 확인하는 절차에 쓴다. 처음부터 짜지 않는다.',
    area: ['업무 시스템']
  },
  {
    id: 'gh-browser-use', type: 'github', tool: 'multi',
    source: 'GitHub · browser-use', date: '2026-12-09',
    url: 'https://github.com/browser-use/browser-use',
    title: 'browser-use', stars: 123240, license: 'MIT',
    summary: 'AI 에이전트가 브라우저를 직접 조작하게 하는 라이브러리. 로그인 상태를 공유해 반복 조회·입력을 대신함.',
    apply: '경쟁사 가격·체험단 마감 확인처럼 매일 같은 화면을 보는 일. 다만 로그인·결제는 사람 확인을 남긴다.',
    area: ['업무 시스템', '뉴랑마켓']
  },
  {
    id: 'gh-ai-guide', type: 'github', tool: 'multi',
    source: 'GitHub · liyupi', date: '2026-11-25',
    url: 'https://github.com/liyupi/ai-guide',
    title: 'ai-guide (鱼皮)', stars: 22819, license: '확인 필요',
    summary: '중문 AI 자료 모음 — 모델별 사용법, 프롬프트 모음, 에이전트 스킬·RAG·MCP 정리, 도구 사용법까지 한 문서에.',
    apply: '프롬프트 사례를 찾을 때 영어권 자료보다 실무 예시가 많음. 중국어라 번역해서 골라 읽는 용도.',
    area: ['업무 시스템']
  }
];

window.AIHUB_AREAS = ['글반장', '뉴랑마켓', '외주·디자인', '구직·포트폴리오', '일상 자동화', '업무 시스템'];
