// Verified public portfolio data for the home page.
// Content and copy match the approved flat editorial portfolio design.

export const UI = {
    en: {
      brandRole: "AI Research Engineer at KT",
      navHighlights: "Highlights",
      navSystems: "Systems",
      navProjects: "Projects",
      navPapers: "Papers",
      navTimeline: "Background",
      navStack: "Stack",
      heroBadge: "Verified Public Data Only",
      heroTitle: "AI Research Engineer at KT.",
      heroLead: "Building multi-agent systems, evaluation environments, and reusable workflows. Directing coding agents across iOS, iPadOS, macOS, and Web from an orchestrator role.",
      hl1Title: "2nd Place",
      hl1Sub: "MS AI Agenthon 2026 (Pro-code)",
      hl1Meta: "PreFlight · View Blueprint",
      hl2Title: "Lightning Talk Speaker",
      hl2Sub: "MS AI Tour Seoul 2026",
      hl2Meta: "2026.03.26 · Session ↗",
      hl3Title: "Featured Video",
      hl3Sub: "Microsoft Korea YouTube",
      hl4Title: "Grand Prize",
      hl4Sub: "Ambient AI Competition (2023)",
      hl4Meta: "SNU GSDS · YOCO",
      parallelLabel: "PARALLEL",
      secSystems: "System Blueprint",
      secSystemsSub: "Tap any node to inspect roles, stack, and design notes",
      tabAinative: "AI-Native iOS / Web Flow",
      flowHint: "Select a stage or agent node to inspect verified repository details on the panel.",
      insRoleLabel: "ROLE",
      insDetailsLabel: "KEY NOTES",
      insStackLabel: "FILES / STACK",
      secFocus: "Focus",
      secProjects: "Selected Projects",
      secProjectsSub: "Public work only",
      secPapers: "Research & Publications",
      secPapersSub: "2 thesis / conference records",
      paper1Venue: "Seoul National University · M.S. Thesis",
      paper1Link: "Thesis Record ↗",
      paper2Venue: "KSCI Summer Conference · Vol. 29 No. 2, pp. 99-101 · First Author",
      secTimeline: "Background, Awards & Credentials",
      panelExpEdu: "Experience & Education",
      panelCreds: "Credentials (5)",
      panelAwards: "Honors & Awards (9)",
      secStack: "Tech Stack",
      protoNote: "Soyeong Kim · AI Research Engineer at KT. Verified public data only, with no internal task names or placeholder metrics.",
      showDetails: "Details",
      hideDetails: "Hide",
      rolePrefix: "My role"
    },
    ko: {
      brandRole: "KT AI Research Engineer",
      navHighlights: "주요 성과",
      navSystems: "시스템 구조",
      navProjects: "프로젝트",
      navPapers: "논문",
      navTimeline: "경력·수상",
      navStack: "기술 스택",
      heroBadge: "검증된 공개 데이터만 반영",
      heroTitle: "KT AI Research Engineer.",
      heroLead: "멀티에이전트 시스템, 평가 환경, 재사용 가능한 워크플로우를 만듭니다. iOS·iPadOS·macOS와 웹 개발은 스펙·아키텍처·리뷰를 맡는 오케스트레이터 역할로 코딩 에이전트를 지휘합니다.",
      hl1Title: "2위 수상",
      hl1Sub: "MS AI Agenthon 2026 (Pro-code)",
      hl1Meta: "PreFlight · 구조도 보기",
      hl2Title: "라이트닝토크 발표",
      hl2Sub: "MS AI Tour Seoul 2026",
      hl2Meta: "2026.03.26 · 세션 정보 ↗",
      hl3Title: "공식 영상 출연",
      hl3Sub: "Microsoft Korea YouTube",
      hl4Title: "최우수상",
      hl4Sub: "Ambient AI Competition (2023)",
      hl4Meta: "서울대 DS대학원 · YOCO",
      parallelLabel: "병렬 실행",
      secSystems: "시스템 블루프린트",
      secSystemsSub: "각 노드를 눌러 역할·파일·설계 노트를 확인하세요",
      tabAinative: "AI-Native iOS / 웹 워크플로우",
      flowHint: "단계를 선택하면 오른쪽 패널에 실제 저장소 기준 설명이 표시됩니다.",
      insRoleLabel: "역할",
      insDetailsLabel: "핵심 내용",
      insStackLabel: "파일 / 스택",
      secFocus: "집중 영역",
      secProjects: "대표 프로젝트",
      secProjectsSub: "공개 프로젝트만 수록",
      secPapers: "논문",
      secPapersSub: "학위논문·학술대회 2편",
      paper1Venue: "서울대학교 대학원 · 석사 학위논문",
      paper1Link: "학위논문 서지 ↗",
      paper2Venue: "한국컴퓨터정보학회 하계학술대회 · 29권 2호 pp. 99-101 · 제1저자",
      secTimeline: "경력 · 학력 · 수상 · 자격",
      panelExpEdu: "경력 및 학력",
      panelCreds: "자격 및 어학 (5)",
      panelAwards: "수상 및 장학 (9)",
      secStack: "기술 스택",
      protoNote: "김소영 · KT AI Research Engineer. 검증된 공개 정보만 반영했습니다(사내 과제명·더미 수치 제외).",
      showDetails: "상세 보기",
      hideDetails: "접기",
      rolePrefix: "담당 역할"
    }
  };

export const BLUEPRINTS = {
    preflight: {
      heading: { en: "PreFlight: Pre-deploy Security Review System", ko: "PreFlight: 배포 전 보안 검토 멀티에이전트" },
      caption: { en: "2nd Place, MS AI Agenthon 2026 (Pro-code) · Team KT 내컴에선됨", ko: "MS AI Agenthon 2026 Pro-code 2위 · KT 내컴에선됨 팀" },
      defaultNode: "recon",
      layout: "preflight",
      nodes: {
        input: {
          step: "01",
          title: { en: "Diagram Upload", ko: "다이어그램 업로드" },
          sub: "draw.io / PNG / PDF",
          tag: { en: "Entry", ko: "입력" },
          role: {
            en: "Accepts existing architecture diagrams directly so teams do not have to write extra markup before review.",
            ko: "draw.io, PNG, PDF 등 기존 설계 산출물을 별도 작성 없이 그대로 입력받습니다."
          },
          notes: {
            en: [
              "Addresses inconsistent manual reviews performed by eye.",
              "Built to run before deployment rather than discovering policy issues after release."
            ],
            ko: [
              "담당자 역량에 따라 품질이 들쭉날쭉하던 육안 검토 문제를 줄이는 출발점입니다.",
              "배포 후 재설계 비용이 커지기 전에 설계 단계에서 먼저 점검합니다."
            ]
          },
          stack: ["React", "Vite", "TypeScript", "frontend/"],
          caveat: null
        },
        bicep: {
          step: "02",
          title: { en: "Bicep Conversion", ko: "Bicep 코드 변환" },
          sub: "api/common/services/",
          tag: { en: "Structuring", ko: "구조화" },
          role: {
            en: "Uses a Vision LLM service to turn uploaded architecture images into structured Azure Bicep code.",
            ko: "Vision LLM으로 아키텍처 이미지를 구조화된 Azure Bicep 코드로 자동 변환합니다."
          },
          notes: {
            en: [
              "Orchestrated via FastAPI in api/routers/analyze.py.",
              "Gives Policy and Recon agents a shared, structured artifact to inspect in parallel."
            ],
            ko: [
              "FastAPI(api/routers/analyze.py) 분석 파이프라인에서 호출됩니다.",
              "Policy와 Recon 에이전트가 같은 구조화 입력을 병렬로 검토하게 합니다."
            ]
          },
          stack: ["Python", "FastAPI", "Vision LLM", "Azure Bicep", "samples/"],
          caveat: null
        },
        policy: {
          step: "03A",
          title: { en: "Policy Agent", ko: "Policy Agent" },
          sub: "agents/policy_agent.py",
          tag: { en: "Parallel", ko: "병렬 실행" },
          role: {
            en: "Matches the architecture against internal security, privacy, and confidentiality policies using Vector DB RAG.",
            ko: "Vector DB RAG 기반으로 사내 개발·개인정보보호·기밀유지 정책 위반 여부를 자동 대조합니다."
          },
          notes: {
            en: [
              "Maintains updated policy documents in a Vector DB so reviews stay aligned with current rules.",
              "Explains flagged violations in plain language instead of raw legal text."
            ],
            ko: [
              "수시로 바뀌는 정책 문서를 Vector DB로 관리해 최신 기준으로 검토합니다.",
              "위반 사유를 개발자가 바로 이해할 수 있는 자연어로 설명합니다."
            ]
          },
          stack: ["Python", "Vector DB RAG", "agents/policy_agent.py", "data/"],
          caveat: null
        },
        recon: {
          step: "03B",
          title: { en: "Recon Agent", ko: "Recon Agent" },
          sub: "new_agent_with_tools.py",
          tag: { en: "My Primary Part", ko: "핵심 담당" },
          role: {
            en: "Analyzes architecture blueprints from an attacker perspective to flag potential attack vectors and prioritize checks. Soyeong co-designed the overall structure, built the Recon Agent, and integrated FastAPI/React.",
            ko: "설계 도면을 공격자 시각으로 분석해 잠재 공격 벡터를 탐지하고 검증 우선순위를 제시합니다. 김소영은 전체 구조 공동 설계, Recon Agent 개발, FastAPI/React 통합을 담당했습니다."
          },
          notes: {
            en: [
              "Classifies findings into Critical / High / Medium / Low risk priorities.",
              "Implemented with Microsoft Agent Framework (with-tools mode) plus a JSON parsing wrapper."
            ],
            ko: [
              "Critical / High / Medium / Low 위험도로 위협 시나리오 우선순위를 분류합니다.",
              "Microsoft Agent Framework(with-tools 모드)와 JSON 파싱 래퍼로 구현했습니다."
            ]
          },
          stack: ["Python", "Microsoft Agent Framework", "FastAPI", "React", "new_agent_wrapper_v2.py"],
          caveat: {
            en: "Note: Recon Agent analyzes design blueprints for potential risks only. It does not perform live penetration testing or attacks.",
            ko: "주의: Recon Agent는 실제 침투 테스트나 공격을 수행하지 않고, 설계 도면 수준의 공격 가능성만 사전 식별합니다."
          }
        },
        report: {
          step: "04",
          title: { en: "PreFlight Reporter", ko: "PreFlight 통합 보고서" },
          sub: "agents/preflight_agent.py",
          tag: { en: "Synthesis", ko: "통합" },
          role: {
            en: "Combines Policy and Recon outputs against the original design intent into a readable pre-deploy report and checklist.",
            ko: "Policy와 Recon 결과를 원본 설계 의도 관점에서 통합해 자연어 해설 보고서와 배포 전 체크리스트로 정리합니다."
          },
          notes: {
            en: [
              "Summarizes original intent, converted Bicep review, mismatches, potential impact, and checklist items.",
              "Documents review history automatically instead of returning a bare warning list."
            ],
            ko: [
              "설계 의도 요약, 변환 구조 검토, 보안 불일치 분석, 잠재 영향 해설, 체크리스트를 한 번에 생성합니다.",
              "단순 경고 목록이 아니라 '왜 위험한지'를 설계 맥락으로 설명합니다."
            ]
          },
          stack: ["Python", "agents/preflight_agent.py", "api/models/response.py"],
          caveat: null
        }
      },
      links: [
        { label: "GitHub Repo ↗", url: "https://github.com/kimsoyeong/works-on-my-machine" },
        { label: "YouTube ↗", url: "https://www.youtube.com/watch?v=oSdZnvZG0d4" },
        { label: "KT kode ↗", url: "https://kode.kt.com/blog/article/12108" },
        { label: "AI Tour Session ↗", url: "https://aitour.microsoft.com/flow/microsoft/seoul26/sessioncatalog/page/sessioncatalog/session/1772128646313001DaY4" }
      ]
    },
    ainative: {
      heading: { en: "AI-Native iOS / Web Development Flow", ko: "AI-Native iOS / 웹 개발 워크플로우" },
      caption: { en: "Human as orchestrator across iPhone · iPad · Mac & Web", ko: "iPhone · iPad · Mac 및 웹 개발에서 컨트롤타워 역할 수행" },
      defaultNode: "arch",
      layout: "linear",
      nodes: {
        spec: {
          step: "01",
          title: { en: "Spec & Intent", ko: "문제 정의 · 스펙" },
          sub: "Outcome & Constraints",
          tag: { en: "Owner: Soyeong", ko: "담당: 소영" },
          role: {
            en: "Defines the actual user problem, required behavior, scope boundaries, and what must remain unchanged.",
            ko: "이루려는 결과, 필수 동작, 건드리면 안 되는 범위와 예외 조건을 명확히 정의합니다."
          },
          notes: {
            en: [
              "Starts from real usage friction rather than jumping straight to code.",
              "Separates reversible exploration from hard-to-undo changes."
            ],
            ko: [
              "바로 코드부터 짜기보다 실제 사용 맥락의 병목과 조건을 먼저 좁힙니다.",
              "되돌릴 수 있는 시안 단계와 배포·외부 반영 단계를 분리합니다."
            ]
          },
          stack: ["Product Spec", "Edge Cases", "Constraints"],
          caveat: null
        },
        arch: {
          step: "02",
          title: { en: "Architecture & Tasks", ko: "설계 · 작업 분해" },
          sub: "Approval Gates",
          tag: { en: "Control Tower", ko: "컨트롤타워" },
          role: {
            en: "Breaks the build into structured tasks, data contracts, verification checks, and explicit approval boundaries for agents.",
            ko: "작업을 모듈·데이터 계약·검증 기준·승인 경계 단위로 쪼개 에이전트에 위임할 수 있게 설계합니다."
          },
          notes: {
            en: [
              "Documents repeatable procedures using concise Markdown templates.",
              "Keeps human decision-making on architecture, UX, and public release."
            ],
            ko: [
              "반복되는 작업 절차는 재사용 가능한 Markdown 템플릿으로 정리합니다.",
              "구조 판단, UX 결정, 외부 공개 승인은 직접 쥐고 갑니다."
            ]
          },
          stack: ["agent-field-notes", "Instructions", "Skills", "Workflow Checklist"],
          caveat: null
        },
        exec: {
          step: "03",
          title: { en: "Coding Agents", ko: "코딩 에이전트 실행" },
          sub: "iOS / iPadOS / macOS · Web",
          tag: { en: "Delegated", ko: "에이전트 위임" },
          role: {
            en: "Delegates repetitive implementation, UI iteration, and scaffolding across Apple platforms and web apps to coding agents.",
            ko: "반복 구현, UI 시안 제작, 보일러플레이트 작업을 코딩 에이전트에게 맡겨 속도를 높입니다."
          },
          notes: {
            en: [
              "Focuses personal time on direction, review, and hard design trade-offs.",
              "Uses small verifiable diffs rather than unreviewed giant rewrites."
            ],
            ko: [
              "본인 시간은 방향 결정, 검토, 어려운 트레이드오프 판단에 집중합니다.",
              "통째로 덮어쓰기보다 검증 가능한 작은 단위로 진행합니다."
            ]
          },
          stack: ["Claude", "iOS / iPadOS / macOS", "React / TypeScript"],
          caveat: null
        },
        review: {
          step: "04",
          title: { en: "Review & Verify", ko: "검증 · 릴리즈" },
          sub: "Source-of-Truth Check",
          tag: { en: "Owner: Soyeong", ko: "담당: 소영" },
          role: {
            en: "Verifies real behavior, links, content accuracy, and privacy boundaries before merging or publishing.",
            ko: "배포 전 실제 동작, 링크, 데이터 정확성, 비공개 정보 노출 여부를 직접 확인합니다."
          },
          notes: {
            en: [
              "No invented metrics or unverified claims go live.",
              "Iterates quickly when a flow or layout feels off."
            ],
            ko: [
              "확인되지 않은 수치나 과장된 표현은 공개하지 않습니다.",
              "흐름이나 화면이 어색하면 바로 피드백을 돌려 다듬습니다."
            ]
          },
          stack: ["QA Checklist", "Diff Review", "Release Gate"],
          caveat: null
        }
      },
      links: [
        { label: "agent-field-notes ↗", url: "https://github.com/kimsoyeong/agent-field-notes" }
      ]
    }
  };

export const FOCUS = [
    {
      title: { en: "Multi-Agent Architecture", ko: "멀티에이전트 아키텍처" },
      desc: { en: "Role decomposition, tool contracts, structured handoffs, and state management.", ko: "역할 분리, 도구 계약, 구조화된 인계와 상태 관리 설계." }
    },
    {
      title: { en: "Agent Evaluation", ko: "에이전트 평가 환경" },
      desc: { en: "Reproducible execution environments and systematic checks for agent reliability.", ko: "재현 가능한 실행 환경과 에이전트 신뢰성 검증 설계." }
    },
    {
      title: { en: "Agent Skills & Workflows", ko: "에이전트 스킬 · 워크플로우" },
      desc: { en: "Reusable Markdown templates, approval boundaries, and customization guides (Instructions, Skills, Spec, Hooks).", ko: "재사용 가능한 템플릿, 승인 경계, 커스터마이징 가이드 정리." }
    },
    {
      title: { en: "AI-Native App Building", ko: "AI-Native 앱·웹 빌딩" },
      desc: { en: "Orchestrating coding agents across iOS, iPadOS, macOS, and Web: owning spec, architecture, and review.", ko: "iOS·iPadOS·macOS 및 웹 개발에서 스펙·구조·리뷰를 맡고 코딩 에이전트를 지휘하는 역할." }
    }
  ];

export const FILTERS = [
    { id: "all", en: "All (8)", ko: "전체 (8)" },
    { id: "agents", en: "AI & Agents", ko: "AI · 에이전트" },
    { id: "research", en: "Research & ML", ko: "연구 · ML" },
    { id: "web", en: "Web & Apps", ko: "웹 · 앱" }
  ];

export const PROJECTS = [
    {
      id: "preflight",
      cat: "agents",
      featured: true,
      title: "PreFlight",
      period: "2026",
      summary: {
        en: "Multi-agent pre-deployment security review system for Azure Bicep architectures. 2nd Place at MS AI Agenthon 2026 (Pro-code), AI Tour Seoul 2026 Lightning Talk, and Microsoft Korea YouTube feature.",
        ko: "Azure Bicep 아키텍처를 배포 전에 자동 점검하는 멀티에이전트 시스템. MS AI Agenthon 2026 Pro-code 2위, AI Tour Seoul 2026 라이트닝토크 발표, Microsoft Korea 공식 YouTube 출연."
      },
      role: {
        en: "Co-designed system architecture, developed Recon Agent (MAF + JSON wrapper), and led FastAPI/React integration.",
        ko: "시스템 구조 공동 설계, Recon Agent(MAF + JSON wrapper) 개발, FastAPI/React 통합 담당."
      },
      stack: ["Python", "Microsoft Agent Framework", "FastAPI", "React", "Vector DB"],
      links: [
        { label: "Repo ↗", url: "https://github.com/kimsoyeong/works-on-my-machine" },
        { label: "YouTube ↗", url: "https://www.youtube.com/watch?v=oSdZnvZG0d4" },
        { label: "KT kode ↗", url: "https://kode.kt.com/blog/article/12108" }
      ]
    },
    {
      id: "afn",
      cat: "agents",
      featured: true,
      title: "agent-field-notes",
      period: "2026.12",
      summary: {
        en: "MIT-licensed repository collecting official-doc-grounded Claude Duet quickstart notes, reusable skill templates, and recurring workflow safety checklists.",
        ko: "공식 문서 기반 Claude Duet 빠른 시작 노트, 재사용 가능한 스킬 템플릿, 반복 워크플로우 체크리스트를 담은 MIT 공개 저장소."
      },
      role: {
        en: "Author & maintainer. Bilingual English / Korean documentation with zero hype.",
        ko: "작성 및 유지보수. 과장 없는 영문/국문 병행 문서 구성."
      },
      stack: ["Markdown", "Agent Workflows", "MIT License"],
      links: [
        { label: "Repo ↗", url: "https://github.com/kimsoyeong/agent-field-notes" }
      ]
    },
    {
      id: "har",
      cat: "research",
      featured: false,
      title: "Human Activity Recognition",
      period: "2022–2024",
      summary: {
        en: "Smartwatch multivariate time-series research for human activity recognition, followed by a data collection platform and Garmin watch collection app improvements.",
        ko: "스마트워치 다변량 센서 시계열 기반 인간 활동 인식 연구. 석사 졸업 이후 데이터 수집 플랫폼 설계·구현 및 Garmin 수집 앱 고도화로 확장."
      },
      role: {
        en: "Data collection & preprocessing, model comparison, evaluation, follow-up platform implementation, and Garmin app updates.",
        ko: "데이터 수집·전처리, 모델 비교·평가, 후속 데이터 수집 플랫폼 구현 및 Garmin 앱 고도화."
      },
      stack: ["Python", "TensorFlow", "Time Series", "Garmin"],
      links: [
        { label: "Thesis ↗", url: "https://k-knowledge.kr/srch/read.jsp?id=265837811" }
      ]
    },
    {
      id: "yoco",
      cat: "research",
      featured: false,
      title: "YOCO",
      period: "2023.02",
      summary: {
        en: "Semi-supervised object detection project estimating cooking doneness of food ingredients using Unbiased Teacher v2. Grand Prize at SNU GSDS Ambient AI Competition.",
        ko: "Unbiased Teacher v2 기반 식재료 익힘 상태 탐지 AI 프로젝트. 서울대 데이터사이언스대학원 Ambient AI Competition 최우수상."
      },
      role: {
        en: "Data labeling, model training, and semi-supervised learning workflow.",
        ko: "데이터 라벨링, 모델 학습, 반지도학습 적용."
      },
      stack: ["Python", "Unbiased Teacher v2", "Semi-supervised Learning"],
      links: [
        { label: "Repo ↗", url: "https://github.com/SNU-YOCO/YOCO" }
      ]
    },
    {
      id: "sia",
      cat: "research",
      featured: false,
      title: "Cloud Coverage Assessment",
      period: "2021.06–08",
      summary: {
        en: "Semantic segmentation model research to estimate cloud position and coverage from satellite imagery during SI Analytics internship.",
        ko: "SI Analytics 연구 인턴십으로 수행한 위성영상 운량 산출용 Semantic Segmentation 모델 연구."
      },
      role: {
        en: "Model and training condition comparison, inference error analysis.",
        ko: "모델 및 학습 조건 비교 실험, 추론 오류 분석."
      },
      stack: ["Python", "Semantic Segmentation", "Computer Vision"],
      links: []
    },
    {
      id: "prupru",
      cat: "web",
      featured: false,
      title: "PruPru (2021)",
      period: "2021",
      summary: {
        en: "Past undergraduate capstone project: waste-sorting guide app using on-device MobileNet SSD v2 (TFLite) and Firebase Storage. Published at KSCI 2021 (First Author).",
        ko: "과거 학부 캡스톤 프로젝트: 온디바이스 MobileNet SSD v2(TFLite)와 Firebase Storage를 활용한 분리배출 안내 앱. 2021 한국컴퓨터정보학회 논문(제1저자) 발표."
      },
      role: {
        en: "MobileNet SSD v2 transfer learning, Firebase Storage integration, and on-device model loading.",
        ko: "MobileNet SSD v2 전이학습, Firebase Storage 연동, 온디바이스 모델 로딩."
      },
      stack: ["TensorFlow", "TFLite", "Firebase", "Python"],
      links: [
        { label: "Repo ↗", url: "https://github.com/PA-roketdan/PruPru" },
        { label: "DBpia ↗", url: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE10593146" }
      ]
    },
    {
      id: "sobok",
      cat: "web",
      featured: false,
      title: "소복소복 (Sobok)",
      period: "2021.12–2022.01",
      summary: {
        en: "Seasonal New Year rolling-paper web service built with React, Node.js, Express, and MongoDB.",
        ko: "새해 기념 롤링페이퍼 웹 서비스. React 프론트엔드와 Node.js/Express/MongoDB 백엔드 구성."
      },
      role: {
        en: "React frontend, Node.js/Express/MongoDB backend, deployment (Netlify/Heroku), and UI design.",
        ko: "React 프론트엔드, Express/MongoDB 백엔드, 배포 및 UI 디자인."
      },
      stack: ["React", "Node.js", "Express", "MongoDB"],
      links: [
        { label: "Repo ↗", url: "https://github.com/horangtteok/sendmesobok" }
      ]
    },
    {
      id: "blooming",
      cat: "web",
      featured: false,
      title: "Blooming",
      period: "2020.12–2021.02",
      summary: {
        en: "Image style-transfer web service built during Silicon Valley Bootcamp.",
        ko: "실리콘밸리부트캠프 팀 프로젝트로 제작한 이미지 스타일 변환 웹 서비스."
      },
      role: {
        en: "Docker setup, cloud deployment, and React frontend.",
        ko: "Docker 환경 구성, 클라우드 배포, React 프론트엔드."
      },
      stack: ["React", "Docker", "Cloud Deploy"],
      links: [
        { label: "Repo ↗", url: "https://github.com/SiliconValleyInternship-Lambda/Blooming" }
      ]
    }
  ];

export const TIMELINE = [
    { current: true, period: "2024.08 – Present", org: "KT", role: { en: "AI Research Engineer · AX Data Lab (AI Agent & LLM Systems)", ko: "AI Research Engineer · AX Data Lab (AI Agent · LLM 시스템 연구개발)" } },
    { current: false, period: "2024.03 – 2024.07", org: "Seoul National University", role: { en: "Freelance Researcher · HAR data collection platform & Garmin app", ko: "연구원 · HAR 후속 연구 데이터 수집 플랫폼 및 Garmin 수집 앱" } },
    { current: false, period: "2022.02 – 2024.02", org: "Seoul National University", role: { en: "M.S., Computer Science & Engineering · Computer System and Platform Lab", ko: "컴퓨터공학부 석사 · Computer System and Platform Lab" } },
    { current: false, period: "2021.06 – 2021.08", org: "SI Analytics", role: { en: "Research Intern · Semantic Segmentation", ko: "연구 인턴 · Semantic Segmentation" } },
    { current: false, period: "2018.03 – 2022.02", org: "Chungnam National University", role: { en: "B.S., Computer Science & Engineering · CV Lab, Embedded System Lab, S.P.G", ko: "컴퓨터융합학부 학사 · CV/임베디드 인턴, S.P.G 동아리" } }
  ];

export const AWARDS = [
    { date: "2026.03", title: { en: "Microsoft AI Agenthon 2026 · 2nd Place (Pro-code)", ko: "Microsoft AI Agenthon 2026 · Pro-code 2위" }, issuer: { en: "Microsoft · PreFlight", ko: "Microsoft · PreFlight" } },
    { date: "2023.03", title: { en: "Ambient AI Competition · Grand Prize", ko: "Ambient AI Competition · 최우수상" }, issuer: { en: "SNU GSDS · YOCO", ko: "서울대 데이터사이언스대학원 · YOCO" } },
    { date: "2021.11", title: { en: "CNU Creative SW Festival · Excellence", ko: "CNU 창의SW축전 · 우수상" }, issuer: { en: "Chungnam National University", ko: "충남대학교" } },
    { date: "2021.09", title: { en: "CNU Engineering Fair · Excellence", ko: "CNU Engineering Fair · 우수상" }, issuer: { en: "Chungnam National University", ko: "충남대학교" } },
    { date: "2021.09", title: { en: "Thinking Programming Contest · Silver", ko: "Thinking Programming Contest · 은상" }, issuer: { en: "CNU AnA", ko: "충남대학교 AnA" } },
    { date: "2021.06", title: { en: "CNU AI/SW Project Fair · 2nd Place", ko: "CNU AI/SW Project Fair · 2등" }, issuer: { en: "Chungnam National University", ko: "충남대학교" } },
    { date: "2020.09", title: { en: "Thinking Programming Contest · Bronze", ko: "Thinking Programming Contest · 동상" }, issuer: { en: "CNU AnA", ko: "충남대학교 AnA" } },
    { date: "2018.11", title: { en: "Thinking Programming Contest · Freshman 2nd", ko: "Thinking Programming Contest · 신입생 2등" }, issuer: { en: "CNU AnA", ko: "충남대학교 AnA" } },
    { date: "2018.05", title: { en: "National Scholarship (Science & Engineering)", ko: "국가우수장학금 (이공계)" }, issuer: { en: "KOSAF", ko: "한국장학재단 (KOSAF)" } }
  ];

export const CREDENTIALS = [
    { date: "2026.09", title: "TOEIC Speaking · AL 160", issuer: "YBM" },
    { date: "2025.09", title: "AI-900 · Azure AI Fundamentals", issuer: "Microsoft" },
    { date: "2025.09", title: "COS Pro Level 2 · Python", issuer: "YBM" },
    { date: "2025.06", title: "PCCE · Python3", issuer: "Programmers (Grepp)" },
    { date: "2020.06", title: "SQLD (SQL Developer)", issuer: "Kdata" }
  ];

export const STACK = [
    {
      cat: { en: "Agents & AI", ko: "Agents & AI" },
      items: ["Python", "LangGraph", "Microsoft Agent Framework", "GitHub Copilot SDK", "TensorFlow", "TFLite"]
    },
    {
      cat: { en: "Backend & Infra", ko: "Backend & Infra" },
      items: ["FastAPI", "Node.js", "Express", "Flask", "MySQL", "MongoDB", "Docker", "AWS", "GCP"]
    },
    {
      cat: { en: "Web & Apple Platforms", ko: "Web & Apple Platforms" },
      items: ["TypeScript", "JavaScript", "React", "iOS / iPadOS / macOS (AI-directed)"]
    }
  ];
