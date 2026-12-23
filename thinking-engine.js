/* Palm Studio — Genius Thinking Engine 2.0 (Phase 2-3, Free Hybrid Mode)
 * Zero-API, client-side module. No secrets or external calls.
 */
(function (root) {
  "use strict";

  var MODES = {
    QUICK: {
      id: "QUICK",
      label: "QUICK",
      desc: "간단한 질문·일상 업무",
      aiTarget: "1개 AI",
      ideaTarget: "핵심 1~3안",
      minChars: 0,
      modelCount: 3,
      useRedTeam: false,
      estCostNote: "0원 (단일 처리)"
    },
    STANDARD: {
      id: "STANDARD",
      label: "STANDARD",
      desc: "일반 문제 해결·기획 (기본)",
      aiTarget: "2개 AI",
      ideaTarget: "아이디어 5개 이상",
      minChars: 500,
      modelCount: 3,
      useRedTeam: false,
      estCostNote: "0원 (구독/피클 협업)"
    },
    DEEP: {
      id: "DEEP",
      label: "DEEP",
      desc: "1,500자+ 심층 분석 · 아이디어 10+",
      aiTarget: "2~3개 AI",
      ideaTarget: "아이디어 10개 이상",
      minChars: 1500,
      modelCount: 4,
      useRedTeam: true,
      estCostNote: "0원 (하이브리드 수동협업)"
    },
    GENIUS: {
      id: "GENIUS",
      label: "GENIUS",
      desc: "다중 AI 교차 검증 · 아이디어 20+",
      aiTarget: "3~4개 AI + Red Team",
      ideaTarget: "아이디어 20개 이상",
      minChars: 2500,
      modelCount: 4,
      useRedTeam: true,
      estCostNote: "0원 (API 전환 시 월 1~5만원 상한 권장)"
    }
  };

  var MODELS = [
    /* 기존 10가지 */
    { id: "GI", group: "기존", name: "GI (Goal & Intent)", short: "목표·의도 정의", desc: "겉요청이 아닌 진짜 목표와 성공 기준을 먼저 고정합니다.", keywords: ["목표", "기획", "전략", "방향", "시작", "설계", "쇼츠", "유튜브", "수익"] },
    { id: "MDA", group: "기존", name: "MDA (Multi-Dimensional Analysis)", short: "다차원 분석", desc: "시장·비용·시간·기술·사용자 관점으로 동시에 분해합니다.", keywords: ["분석", "비교", "평가", "시장", "조건", "선택", "원인", "다각도"] },
    { id: "CC", group: "기존", name: "CC (Creative Combination)", short: "창의적 결합", desc: "서로 다른 분야의 아이디어를 묶어 차별화 안을 만듭니다.", keywords: ["아이디어", "콘텐츠", "쇼츠", "밈", "제목", "훅", "새로", "창작", "고양이"] },
    { id: "PR", group: "기존", name: "PR (Priority Ranking)", short: "우선순위 정렬", desc: "기대효과 대비 투입 시간으로 실행 순서를 매깁니다.", keywords: ["우선", "순서", "정리", "단계", "먼저", "계획", "일정", "시간"] },
    { id: "IS", group: "기존", name: "IS (Idea Synthesis)", short: "아이디어 통합", desc: "흩어진 안건과 AI 제안을 하나의 실행안으로 합칩니다.", keywords: ["통합", "합치", "협업", "전체", "연결", "구조", "종합"] },
    { id: "IA", group: "기존", name: "IA (Impact Assessment)", short: "영향도 평가", desc: "실행했을 때 기대효과와 파급 범위를 가늠합니다.", keywords: ["효과", "성과", "조회수", "매출", "수익", "돈", "성장", "영향"] },
    { id: "TE", group: "기존", name: "TE (Trade-off Evaluation)", short: "득실 비교", desc: "얻는 것과 포기하는 것(속도 vs 품질, 무료 vs 유료)을 맞비교합니다.", keywords: ["비용", "유료", "무료", "가격", "예산", "vs", "차이", "장단점"] },
    { id: "CS", group: "기존", name: "CS (Constraint Screening)", short: "제약 조건 점검", desc: "예산·권한·약관·보안·시간 제약을 먼저 걸러냅니다.", keywords: ["제약", "보안", "약관", "권한", "한계", "불가", "승인", "api", "키"] },
    { id: "IL", group: "기존", name: "IL (Iteration Loop)", short: "반복 개선 루프", desc: "작게 실행해 반응을 보고 다음 버전으로 개선합니다.", keywords: ["개선", "테스트", "피드백", "버전", "수정", "업데이트", "반복", "v2"] },
    { id: "IW", group: "기존", name: "IW (Implementation Workflow)", short: "실행 워크플로우", desc: "바로 옮길 수 있는 단계별 체크리스트와 담당자를 정합니다.", keywords: ["구현", "개발", "실행", "자동화", "워크플로우", "업로드", "파일", "코드"] },

    /* 추가 10가지 */
    { id: "FP", group: "추가", name: "First Principles", short: "제1원리 사고", desc: "관행을 버리고 본질적 요소부터 다시 쌓아 올립니다.", keywords: ["본질", "처음부터", "구조", "원리", "새로", "재설계", "왜"] },
    { id: "ST", group: "추가", name: "Systems Thinking", short: "시스템 사고", desc: "앱·DB·AI·사용자 사이의 연결과 병목을 함께 봅니다.", keywords: ["시스템", "연동", "파이프라인", "노션", "드라이브", "협업", "자동화", "병목"] },
    { id: "SO", group: "추가", name: "Second-Order Thinking", short: "2차 파급 사고", desc: "당장의 결과 다음에 이어질 부작용과 기회를 예측합니다.", keywords: ["장기", "유지", "확장", "나중", "부작용", "구독", "방치", "위험"] },
    { id: "PT", group: "추가", name: "Probabilistic Thinking", short: "확률적 사고", desc: "확정으로 단정하지 않고 성공 확률과 시나리오 범위를 봅니다.", keywords: ["확률", "예상", "추정", "가능성", "시나리오", "예측", "수익", "조회수"] },
    { id: "IT", group: "추가", name: "Inversion Thinking", short: "역발상 실패 예방", desc: "무조건 망하는 조건을 먼저 적고 그 반대 행동을 설계합니다.", keywords: ["실패", "안되", "막히", "리스크", "위험", "방지", "오류", "문제"] },
    { id: "GT", group: "추가", name: "Game Theory", short: "게임 이론", desc: "플랫폼·경쟁자·시청자의 반응과 유인을 고려해 움직입니다.", keywords: ["경쟁", "유튜브", "알고리즘", "시청자", "시장", "차별화", "틈새", "플랫폼"] },
    { id: "BT", group: "추가", name: "Bayesian Thinking", short: "베이지안 갱신", desc: "새 데이터(조회수·반응·비용)가 들어올 때마다 가설을 갱신합니다.", keywords: ["데이터", "성과", "7일", "30일", "90일", "반응", "지표", "검증", "가설"] },
    { id: "OC", group: "추가", name: "Opportunity Cost Thinking", short: "기회비용 사고", desc: "이 일에 쓰는 시간·돈으로 더 나은 대안을 놓치지 않는지 따집니다.", keywords: ["시간", "돈", "비용", "가성비", "효율", "대안", "투입", "수익화"] },
    { id: "AT", group: "추가", name: "Adversarial Thinking", short: "적대적 반대 검증", desc: "가장 날카로운 반대자의 눈으로 전제와 허점을 공격합니다.", keywords: ["검증", "반대", "레드팀", "허점", "약점", "비판", "리뷰", "검수", "보안"] },
    { id: "ET", group: "추가", name: "Experimental Thinking", short: "실험적 사고", desc: "작고 싼 실험으로 가설을 빨리 확인한 뒤 확대합니다.", keywords: ["실험", "가설", "mvp", "파일럿", "테스트", "검증", "빠르게", "시작"] }
  ];

  var STAFF_ROLES = [
    { id: "gpt", name: "GPT", role: "총괄 전략가 (명령 해석·모델 선정·통합)", status: "수동협업", connected: false, cost: "기존 구독", badge: "수동(복붙)" },
    { id: "gemini", name: "Gemini", role: "리서치 담당 (최신 자료·기술·사실 확인)", status: "수동협업", connected: false, cost: "기존 구독", badge: "수동(복붙)" },
    { id: "claude", name: "Claude", role: "기획·검증 담당 (구조 설계·대본·코드 검토)", status: "수동협업", connected: false, cost: "기존 구독", badge: "수동(복붙)" },
    { id: "neon", name: "Neon", role: "시장 분석 담당 (경쟁·수익 기회·틈새 탐색)", status: "운영중", connected: true, cost: "무료/포함", badge: "연결(피클 리서치)" },
    { id: "redteam", name: "Red Team", role: "반대 검증 담당 (약점·실패·비용·위험 지적)", status: "운영중", connected: true, cost: "무료/포함", badge: "역할(체크/복붙)" },
    { id: "muse", name: "Muse", role: "AI 음악·음성 (기존 역할 보존)", status: "운영중", connected: true, cost: "무료/포함", badge: "연결(피클 생성)" },
    { id: "pickle", name: "Pickle", role: "실행·보관 담당 (승인 확인·Drive/Notion 업로드)", status: "운영중", connected: true, cost: "무료/포함", badge: "연결됨" }
  ];

  var RUBRIC = [
    { label: "기대효과", max: 25 },
    { label: "실현 가능성", max: 20 },
    { label: "비용 효율성", max: 15 },
    { label: "시간 효율성", max: 15 },
    { label: "차별화", max: 15 },
    { label: "위험 관리", max: 10 }
  ];

  var APPROVAL_ACTIONS = [
    "외부 서비스 업로드",
    "파일 삭제 및 덮어쓰기",
    "게시물 공개",
    "유료 서비스 결제",
    "외부 계정에 대한 변경 작업"
  ];

  function selectModels(taskText, modeId) {
    var mode = MODES[modeId] || MODES.STANDARD;
    var count = mode.modelCount || 3;
    var q = (taskText || "").toLowerCase();

    var scored = MODELS.map(function (m, idx) {
      var hits = [];
      m.keywords.forEach(function (kw) {
        if (q.indexOf(kw.toLowerCase()) !== -1) hits.push(kw);
      });
      var score = hits.length * 10;
      if (mode.id === "GENIUS" && (m.id === "AT" || m.id === "ST" || m.id === "SO")) score += 4;
      if (mode.id === "DEEP" && (m.id === "FP" || m.id === "MDA" || m.id === "AT")) score += 3;
      if (mode.id === "QUICK" && (m.id === "GI" || m.id === "PR" || m.id === "IW")) score += 3;
      if (mode.id === "STANDARD" && (m.id === "GI" || m.id === "MDA" || m.id === "IW")) score += 2;
      return { model: m, score: score, hits: hits, idx: idx };
    });

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.idx - b.idx;
    });

    var chosen = scored.slice(0, count).map(function (item, i) {
      var reason = item.hits.length > 0
        ? "키워드 '" + item.hits.slice(0, 2).join("', '") + "'와 직접 연결됨"
        : mode.label + " 모드 기본 균형 조합";
      return {
        order: i + 1,
        id: item.model.id,
        group: item.model.group,
        name: item.model.name,
        short: item.model.short,
        desc: item.model.desc,
        reason: reason
      };
    });

    return chosen;
  }

  function allocateStaff(modeId, taskText) {
    var mode = MODES[modeId] || MODES.STANDARD;
    var q = (taskText || "").toLowerCase();
    var needsMusic = q.indexOf("음악") !== -1 || q.indexOf("노래") !== -1 || q.indexOf("음성") !== -1 || q.indexOf("나레이션") !== -1;
    var needsMarket = q.indexOf("수익") !== -1 || q.indexOf("시장") !== -1 || q.indexOf("경쟁") !== -1 || q.indexOf("돈") !== -1 || q.indexOf("트렌드") !== -1;

    var pickedIds = [];
    if (mode.id === "QUICK") {
      pickedIds = ["gpt"];
    } else if (mode.id === "STANDARD") {
      pickedIds = needsMarket ? ["gpt", "neon"] : ["gpt", "claude"];
    } else if (mode.id === "DEEP") {
      pickedIds = needsMarket ? ["gpt", "neon", "redteam"] : ["gpt", "claude", "redteam"];
    } else {
      pickedIds = ["gpt", "gemini", "claude", "redteam"];
      if (needsMarket) pickedIds = ["gpt", "neon", "claude", "redteam"];
    }
    if (needsMusic && pickedIds.indexOf("muse") === -1) {
      pickedIds.push("muse");
    }

    return pickedIds.map(function (id) {
      for (var i = 0; i < STAFF_ROLES.length; i++) {
        if (STAFF_ROLES[i].id === id) return STAFF_ROLES[i];
      }
      return null;
    }).filter(Boolean);
  }

  function hashTask(taskText, modeId) {
    var str = (modeId || "STANDARD") + "|" + (taskText || "").trim().toLowerCase();
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h |= 0;
    }
    return "ge_" + Math.abs(h).toString(36);
  }

  function buildPrompt(params) {
    var taskText = (params.taskText || "").trim();
    var mode = MODES[params.modeId] || MODES.STANDARD;
    var models = params.models || selectModels(taskText, mode.id);
    var staff = params.staff || allocateStaff(mode.id, taskText);

    var modelLines = models.map(function (m) {
      return "  " + m.order + ". " + m.name + " (" + m.short + ") — " + m.reason;
    }).join("\n");

    var staffLines = staff.map(function (s) {
      return "  - " + s.name + " [" + s.badge + "]: " + s.role;
    }).join("\n");

    var lines = [
      "[PALM STUDIO GENIUS THINKING ENGINE 2.0]",
      "분석 모드: " + mode.label + " (" + mode.desc + " · " + mode.ideaTarget + ")",
      "작업 요청: " + taskText,
      "",
      "1) 자동 선정 사고 모델 (적용 순서):",
      modelLines,
      "",
      "2) 배정 AI 직원 (실제 연결 상태 기준, 미연결 AI 허위 실행 표기 금지):",
      staffLines,
      "  - 보관/업로드 대기: Pickle [연결됨] (사용자 최종 승인 전 외부 업로드 금지)",
      "",
      "3) 출력 형식:",
      "  - 핵심 문제 정의 및 전제" + (mode.minChars > 0 ? " (최소 " + mode.minChars + "자 이상)" : ""),
      "  - " + mode.ideaTarget + " 제안 및 의견 차이 비교",
      mode.useRedTeam ? "  - Red Team 반대 의견 (약점 · 실패 가능성 · 예상 비용 · 잘못된 전제)" : "  - 주의할 제약 조건 1~2개",
      "  - 아이디어별 100점 평가(추정치): 기대효과25 / 실현20 / 비용15 / 시간15 / 차별화15 / 위험10",
      "  - 실행 계획 및 사용자 승인 필요 항목(" + APPROVAL_ACTIONS.join(", ") + ")"
    ];
    return lines.join("\n");
  }

  root.PalmThinkingEngine = {
    version: "2.0-phase2-3",
    MODES: MODES,
    MODELS: MODELS,
    STAFF_ROLES: STAFF_ROLES,
    RUBRIC: RUBRIC,
    APPROVAL_ACTIONS: APPROVAL_ACTIONS,
    selectModels: selectModels,
    allocateStaff: allocateStaff,
    hashTask: hashTask,
    buildPrompt: buildPrompt
  };
})(window);
