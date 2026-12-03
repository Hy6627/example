const TASKS_DATA = [
  {
    id: 1,
    category: "rnd",
    categoryLabel: "과학기술 R&D",
    title: "12대 국가전략기술 집중 육성",
    summary: "반도체·디스플레이, 이차전지, 첨단바이오, 양자 등 국가 안보와 미래 먹거리를 좌우할 핵심 기술을 선도적으로 확보합니다.",
    details: [
      "임무중심형 R&D 투자 확대 및 초격차 원천기술 확보",
      "산·학·연 협력 기반의 국가전략기술 특화연구소 지정·운영",
      "글로벌 선도국과의 공동연구 및 국제협력 네트워크 강화"
    ],
    impact: "미래 주력산업의 기술 자립도를 높이고 양질의 첨단 일자리를 창출합니다.",
    dept: "담당: 과학기술정책국 · 연구개발정책실"
  },
  {
    id: 2,
    category: "rnd",
    categoryLabel: "과학기술 R&D",
    title: "기초연구 지원 및 도전적 R&D 혁신",
    summary: "연구자가 실패를 두려워하지 않고 창의적·도전적 연구에 몰입할 수 있도록 안정적인 기초연구 환경을 조성합니다.",
    details: [
      "신진·중견 연구자 생애주기별 맞춤형 기초연구 지원",
      "성실실패 용인 및 혁신도전형(APRO) R&D 제도 안착",
      "연구 행정 부담 완화를 위한 통합 연구지원시스템 고도화"
    ],
    impact: "장기적인 국가 과학기술 역량을 축적하고 세계적 수준의 연구 성과를 도출합니다.",
    dept: "담당: 기초원천연구정책관"
  },
  {
    id: 3,
    category: "ai",
    categoryLabel: "AI·디지털",
    title: "전국민 AI 일상화 및 산업 디지털 전환",
    summary: "인공지능(AI)을 제조, 의료, 교육, 공공 등 사회 전 분야에 확산해 국민 모두가 AI 혜택을 누리는 디지털 모범국가를 구현합니다.",
    details: [
      "독자적 AI 파운데이션 모델 및 국산 AI 반도체(NPU) 실증 지원",
      "중소·벤처기업 대상 AI 바우처 및 클라우드 전환 지원",
      "AI 윤리·신뢰성 확보 및 디지털 권리장전 기반 거버넌스 구축"
    ],
    impact: "국민의 일상 편의를 획기적으로 높이고 산업 전반의 생산성을 향상시킵니다.",
    dept: "담당: 인공지능기반정책관"
  },
  {
    id: 4,
    category: "ai",
    categoryLabel: "AI·디지털",
    title: "디지털 포용 및 전 국민 디지털 역량 강화",
    summary: "고령층, 장애인, 농어촌 주민 등 누구도 디지털 전환에서 소외되지 않도록 맞춤형 교육과 접근성을 지원합니다.",
    details: [
      "전국 '디지털 배움터' 상시 운영(키오스크, 모바일 금융, AI 활용 교육)",
      "웹·앱·무인정보단말기(키오스크) 접근성 표준 개선",
      "정보통신보조기기 보급 확대 및 취약계층 통신요금 감면"
    ],
    impact: "세대·지역 간 디지털 격차를 해소하고 모두가 함께 누리는 디지털 사회를 만듭니다.",
    dept: "담당: 디지털포용정책팀"
  },
  {
    id: 5,
    category: "ict",
    categoryLabel: "정보통신·방송",
    title: "차세대 네트워크(5G·6G) 및 가계통신비 완화",
    summary: "초고속·저지연 통신 인프라를 전국에 촘촘히 구축하고, 알뜰폰 활성화와 요금제 다양화로 가계통신비 부담을 낮춥니다.",
    details: [
      "농어촌 5G 공동이용망 구축 및 6G 핵심 원천기술 선제 개발",
      "알뜰폰(MVNO) 경쟁력 강화 및 5G 중저가·소량 요금제 확대",
      "단말기 유통구조 개선 및 통신 품질 평가 공개 강화"
    ],
    impact: "국민이 더 합리적인 요금으로 빠르고 안정적인 통신 서비스를 이용할 수 있습니다.",
    dept: "담당: 통신정책관"
  },
  {
    id: 6,
    category: "ict",
    categoryLabel: "정보통신·방송",
    title: "미디어·OTT 글로벌 경쟁력 강화",
    summary: "국내 온라인동영상서비스(OTT)와 방송·미디어 산업의 제작 역량을 높이고 디지털 미디어 생태계의 공정한 성장을 지원합니다.",
    details: [
      "K-OTT·방송 콘텐츠 제작 및 AI 기반 제작 기술 지원",
      "미디어·콘텐츠 분야 규제 혁신 및 세제 지원 확대",
      "유료방송 이용자 보호 및 시청자 권익 증진"
    ],
    impact: "세계 시장에서 경쟁력 있는 K-콘텐츠가 지속적으로 탄생할 수 있는 기반을 마련합니다.",
    dept: "담당: 방송진흥정책관"
  },
  {
    id: 7,
    category: "future",
    categoryLabel: "미래산업·인재",
    title: "100만 디지털·과학기술 인재 양성",
    summary: "SW중심대학, 이노베이션 아카데미, 연구장학금 등을 통해 미래 산업을 이끌 핵심 과학기술·SW 인재를 길러냅니다.",
    details: [
      "초·중등 정보·SW·AI 교육 기반 확대 및 영재 교육 지원",
      "이공계 대학원생 연구생활장려금 및 우수 인재 장학 지원",
      "현장 수요 맞춤형 실전형 디지털 인재 양성 프로그램 운영"
    ],
    impact: "청년들에게는 양질의 성장 기회를, 기업에는 핵심 인력을 공급합니다.",
    dept: "담당: 미래인재정책국"
  },
  {
    id: 8,
    category: "future",
    categoryLabel: "미래산업·인재",
    title: "양자과학기술·첨단바이오·우주 협력 생태계",
    summary: "양자컴퓨팅·통신·센서, 합성생물학 등 차세대 게임체인저 기술의 조기 상용화와 글로벌 협력을 추진합니다.",
    details: [
      "양자과학기술 5개년 종합계획 추진 및 양자 테스트베드 구축",
      "AI 기반 신약개발 및 바이오 파운드리 인프라 조성",
      "국가 우주개발 역량과 연계한 위성통신·우주인터넷 기술 고도화"
    ],
    impact: "10년 뒤 대한민국을 먹여 살릴 새로운 첨단 산업 시장을 선점합니다.",
    dept: "담당: 첨단바이오·양자기술과"
  },
  {
    id: 9,
    category: "safety",
    categoryLabel: "국민생활·안전",
    title: "사이버 보안 강화 및 보이스피싱·스미싱 차단",
    summary: "날로 지능화되는 사이버 위협과 민생 침해 디지털 범죄로부터 국민의 재산과 개인정보를 안전하게 지킵니다.",
    details: [
      "국가·공공·민간 24시간 사이버 위협 탐지 및 신속 대응 체계 운영",
      "발신번호 변작 차단, 악성 앱 원격 탐지 등 보이스피싱 예방 강화",
      "중소기업 정보보호 컨설팅 및 보안 솔루션 도입 지원"
    ],
    impact: "국민이 안심하고 디지털 금융·통신 서비스를 이용할 수 있는 환경을 조성합니다.",
    dept: "담당: 정보보호네트워크정책관"
  }
];

const NEWS_DATA = {
  press: [
    { title: "국가전략기술 육성 본격화… 산·학·연 원천기술 개발에 집중 투자", dept: "과학기술정책과", date: "2026-12-01" },
    { title: "전 국민 AI 일상화 프로젝트: 의료·교육·돌봄 분야 시범 서비스 확대", dept: "인공지능기반정책과", date: "2026-11-28" },
    { title: "연말연시 스미싱·보이스피싱 주의보 발령 및 차단 시스템 강화", dept: "사이버침해대응과", date: "2026-11-25" },
    { title: "알뜰폰 이용자 보호 가이드라인 개정 및 요금 비교 서비스 고도화", dept: "통신이용제도과", date: "2026-11-20" }
  ],
  notice: [
    { title: "2027년도 기초연구사업 신규과제 공모 안내", dept: "기초연구진흥과", date: "2026-12-02" },
    { title: "전국 디지털 배움터 겨울방학 특별 프로그램 수강생 모집", dept: "디지털포용정책팀", date: "2026-11-29" },
    { title: "국립과학관 연말 특별전시 및 야간 개관 운영 안내", dept: "과학문화산업과", date: "2026-11-22" }
  ],
  brief: [
    { title: "[정책브리핑] 6G 시대 대비 차세대 네트워크 핵심 기술 로드맵", dept: "네트워크정책과", date: "2026-11-27" },
    { title: "[정책브리핑] 연구자 중심 R&D 혁신, 무엇이 달라지나", dept: "연구개발정책과", date: "2026-11-18" },
    { title: "[정책브리핑] 이공계 인재 육성 및 연구생활장려금 제도 소개", dept: "미래인재양성과", date: "2026-11-12" }
  ]
};

const tasksGrid = document.getElementById("tasksGrid");
const emptyState = document.getElementById("emptyState");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("globalSearch");
const searchBtn = document.getElementById("searchBtn");
const newsList = document.getElementById("newsList");
const newsTabs = document.querySelectorAll(".news-tab");

const modal = document.getElementById("taskModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalDetails = document.getElementById("modalDetails");
const modalImpact = document.getElementById("modalImpact");
const modalDept = document.getElementById("modalDept");

let activeCategory = "all";
let searchQuery = "";

function renderTasks() {
  const filtered = TASKS_DATA.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.details.some((d) => d.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });

  tasksGrid.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  filtered.forEach((task) => {
    const card = document.createElement("article");
    card.className = "task-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${task.title} 상세 보기`);
    card.innerHTML = `
      <span class="task-badge">${task.categoryLabel}</span>
      <h3>${task.title}</h3>
      <p>${task.summary}</p>
      <div class="task-footer">
        <span>${task.dept}</span>
        <span>자세히 보기 →</span>
      </div>
    `;
    card.addEventListener("click", () => openModal(task));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(task);
      }
    });
    tasksGrid.appendChild(card);
  });
}

function openModal(task) {
  modalCategory.textContent = task.categoryLabel;
  modalTitle.textContent = task.title;
  modalSummary.textContent = task.summary;
  modalDetails.innerHTML = task.details.map((d) => `<li>${d}</li>`).join("");
  modalImpact.textContent = task.impact;
  modalDept.textContent = task.dept;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderNews(type) {
  const items = NEWS_DATA[type] || [];
  newsList.innerHTML = items
    .map(
      (n) => `
      <li class="news-item">
        <span class="news-title">${n.title}</span>
        <div class="news-meta">
          <span>${n.dept}</span>
          <span>${n.date}</span>
        </div>
      </li>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderTasks();
  });
});

function handleSearch() {
  searchQuery = searchInput.value;
  renderTasks();
  document.getElementById("tasks").scrollIntoView({ behavior: "smooth" });
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  renderTasks();
});

newsTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    newsTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderNews(tab.dataset.news);
  });
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

// 초기 렌더링
renderTasks();
renderNews("press");
