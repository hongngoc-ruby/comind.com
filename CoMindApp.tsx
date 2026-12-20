import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type View =
  | "dashboard"
  | "workspace"
  | "ideas"
  | "meeting"
  | "ai"
  | "decision"
  | "tasks"
  | "teamProjects"
  | "updates"
  | "saved";
type Lang = "en" | "zh" | "vi";
type IconName =
  | "home"
  | "folder"
  | "users"
  | "clock"
  | "star"
  | "settings"
  | "plus"
  | "search"
  | "bell"
  | "globe"
  | "chevron"
  | "file"
  | "bulb"
  | "sparkles"
  | "vote"
  | "check"
  | "calendar"
  | "message"
  | "more"
  | "link"
  | "image"
  | "comment"
  | "translate"
  | "refresh"
  | "arrow"
  | "x"
  | "board"
  | "list";

const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  folder: <path d="M3 6h7l2 2h9v11H3z" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M17 7a3 3 0 0 1 0 6M18 14a4 4 0 0 1 3 4v2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  star: <path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.7l6.2-.9Z" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a8 8 0 0 0-1.7-1L14.5 3h-5L9 6a8 8 0 0 0-1.7 1L5 6.1 3 9.5 5 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 1.7 1l.4 3.1h5l.5-3.1a8 8 0 0 0 1.7-1l2.3 1 2-3.4-2.1-1.5a7 7 0 0 0 .1-1Z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16h14V6Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 22h4" />
      <path d="M8.5 15.5a7 7 0 1 1 7 0c-1 .8-1.5 1.5-1.5 2.5h-4c0-1-.5-1.7-1.5-2.5Z" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.2 3.3L16 7.5l-2.8 1.2L12 12l-1.2-3.3L8 7.5l2.8-1.2ZM6 14l.8 2.2L9 17l-2.2.8L6 20l-.8-2.2L3 17l2.2-.8Z" />
    </>
  ),
  vote: (
    <>
      <path d="M5 4h14v16H5z" />
      <path d="m8 10 2 2 5-5M8 16h8" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8" cy="9" r="2" />
      <path d="m21 15-5-5L5 20" />
    </>
  ),
  comment: (
    <>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
      <path d="M8 10h8M8 14h5" />
    </>
  ),
  translate: (
    <>
      <path d="M4 5h9M8 3v2M6 5c.5 4 3 7 7 8M11 5c-.5 4-3 7-7 8M14 20l4-9 4 9M15.5 17h5" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 7v5h-5" />
      <path d="M4 17v-5h5" />
      <path d="M6 8a7 7 0 0 1 12-2l2 2M18 16a7 7 0 0 1-12 2l-2-2" />
    </>
  ),
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  board: (
    <>
      <rect x="3" y="4" width="8" height="16" rx="1" />
      <rect x="13" y="4" width="8" height="10" rx="1" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h12M9 12h12M9 18h12" />
      <circle cx="4" cy="6" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="18" r="1" />
    </>
  ),
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const team = [
  {
    name: "詹心慈 Chan Hsin Tzu",
    short: "心",
    color: "peach",
    languages: "繁體中文 · English",
    role: "Research coordinator",
  },
  {
    name: "賴可謙 LAIKO CHIEN",
    short: "賴",
    color: "mint",
    languages: "繁體中文 · English",
    role: "Product designer",
  },
  {
    name: "紅玉 Hong Ngoc",
    short: "紅",
    color: "sky",
    languages: "English · Tiếng Việt",
    role: "Cultural researcher",
  },
  {
    name: "黃玲 Hoang Linh",
    short: "玲",
    color: "lilac",
    languages: "English · Tiếng Việt",
    role: "Visual designer",
  },
];

const ui = {
  en: {
    nav: [
      "Home",
      "My Projects",
      "Brainstorming",
      "Live Meeting",
      "AI Insights",
      "Group Decisions",
      "Tasks & Progress",
    ],
    greeting: "Good morning, PHO.",
    subtitle: "Let's make progress together.",
    create: "Create New Project",
    language: "繁體中文",
    search: "Search projects, pages, and people...",
  },
  zh: {
    nav: ["首頁", "我的專案", "腦力激盪", "即時會議", "AI 洞察", "團隊決策", "任務與進度"],
    greeting: "午安，PHO。",
    subtitle: "讓我們一起推進專案。",
    create: "建立新專案",
    language: "Tiếng Việt",
    search: "搜尋專案、頁面與成員...",
  },
  vi: {
    nav: [
      "Trang chủ",
      "Dự án của tôi",
      "Ý tưởng",
      "Họp trực tiếp",
      "Phân tích AI",
      "Quyết định",
      "Nhiệm vụ",
    ],
    greeting: "Chào buổi chiều, PHO.",
    subtitle: "Hãy cùng nhau tiếp tục tiến độ.",
    create: "Tạo dự án mới",
    language: "English",
    search: "Tìm kiếm dự án, trang và thành viên...",
  },
};

const Avatar = ({ member, small = false }: { member: number; small?: boolean }) => {
  const person = team[member];
  return (
    <span className={`avatar ${person.color} ${small ? "small" : ""}`} title={person.name}>
      {person.short}
    </span>
  );
};
const TeamAvatars = () => (
  <span className="member-stack">
    {team.map((_, i) => (
      <Avatar key={i} member={i} small />
    ))}
  </span>
);
const L = (lang: Lang, en: string, zh: string, vi = en) =>
  lang === "zh" ? zh : lang === "vi" ? vi : en;

type ProjectData = {
  title: string;
  desc: string;
  icon: string;
  progress: number;
  date: string;
  members: number[];
  tone: string;
};
type WorkspaceRecord = {
  id: number;
  type: "Page" | "Reference" | "Note" | "Meeting" | "Comment";
  title: string;
  detail: string;
  due?: string;
};

function CoMindApp() {
  const [view, setView] = useState<View>("dashboard");
  const [lang, setLang] = useState<Lang>(() => {
    const savedLanguage = window.localStorage.getItem("co-mind-interface-language");
    return savedLanguage === "zh" || savedLanguage === "vi" ? savedLanguage : "en";
  });
  const [createProject, setCreateProject] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [projects, setProjects] = useState<ProjectData[]>([
    {
      title: "Cross-Cultural Craft Co-Creation",
      desc: "Vietnamese bamboo weaving × Taiwanese Dajia rush weaving",
      icon: "CC",
      progress: 68,
      date: "Today, 10:24",
      members: [0, 1, 2, 3],
      tone: "craft-cover",
    },
    {
      title: "UX Research Project",
      desc: "Understanding multilingual student collaboration",
      icon: "UX",
      progress: 42,
      date: "Yesterday",
      members: [0, 2, 3],
      tone: "research-cover",
    },
    {
      title: "AI Collaboration Study",
      desc: "Exploring fair AI facilitation for group work",
      icon: "AI",
      progress: 24,
      date: "May 12",
      members: [1, 2],
      tone: "ai-cover",
    },
  ]);
  const [records, setRecords] = useState<WorkspaceRecord[]>([
    { id: 1, type: "Page", title: "Project overview", detail: "Goals, scope, and shared context" },
    {
      id: 2,
      type: "Reference",
      title: "Craft research library",
      detail: "12 sources · 4 reviewed today",
    },
    {
      id: 3,
      type: "Meeting",
      title: "Weekly team meeting",
      detail: "May 20 · Decisions and follow-ups",
    },
    { id: 4, type: "Note", title: "Material exploration notes", detail: "Edited by Hoang Linh" },
  ]);
  const [ideas, setIdeas] = useState<Idea[]>([
    {
      title: "融入台灣大甲藺草編織技法",
      body: "保留藺草的觸感與編織收邊方式，讓使用者能辨識大甲工藝特色。",
      originalLanguage: "zh",
      translations: {
        en: "Preserve the texture and edge-finishing methods of rush weaving so users can recognize the characteristics of Dajia craftsmanship.",
        vi: "Giữ lại kết cấu và kỹ thuật viền của nghề đan cỏ để người dùng có thể nhận ra đặc trưng thủ công Dajia.",
      },
      translationFailureFor: "vi",
      author: 0,
      tag: "Craft technique",
      language: "繁中",
      comments: 2,
      reactions: 2,
    },
    {
      title: "Create a functional modern everyday product",
      body: "A useful object can bring both traditions into daily life instead of displaying them only as decoration.",
      originalLanguage: "en",
      translations: {
        zh: "實用的物件能讓兩種工藝傳統進入日常生活，而不只是作為裝飾展示。",
        vi: "Một vật dụng hữu ích có thể đưa cả hai truyền thống thủ công vào đời sống hằng ngày thay vì chỉ trưng bày như đồ trang trí.",
      },
      author: 1,
      tag: "Function",
      language: "EN",
      comments: 4,
      reactions: 3,
    },
    {
      title: "Preserve traditional craftsmanship",
      body: "Mình muốn giữ lại nét truyền thống của nghề đan lát.",
      originalLanguage: "vi",
      translations: {
        en: "I want to preserve the traditional characteristics of weaving.",
        zh: "我希望保留傳統編織工藝的特色。",
      },
      author: 3,
      tag: "Integration",
      language: "VI",
      comments: 5,
      reactions: 4,
    },
  ]);
  const [tasks, setTasks] = useState<Task[]>([
    {
      title: "Collect Vietnamese bamboo-weaving references",
      member: 2,
      due: "May 24",
      priority: "High",
      status: "To Do",
      source: "Research & Resources",
    },
    {
      title: "Verify Dajia rush-weaving techniques",
      member: 0,
      due: "May 26",
      priority: "High",
      status: "To Do",
      source: "Decision: Integrated Design",
    },
    {
      title: "Develop integrated design sketches",
      member: 1,
      due: "May 29",
      priority: "Medium",
      status: "In Progress",
      source: "Decision: Integrated Design",
    },
    {
      title: "Review the team's final concept",
      member: 3,
      due: "Jun 02",
      priority: "Medium",
      status: "Completed",
      source: "Group Decision",
    },
  ]);
  const [decisionRecorded, setDecisionRecorded] = useState(false);
  const [memberReasons, setMemberReasons] = useState<string[]>([]);
  const t = ui[lang];
  useEffect(() => {
    window.localStorage.setItem("co-mind-interface-language", lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;
  }, [lang]);
  const notify = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(""), 2200);
  };
  const go = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openProject = (index: number) => {
    setActiveProjectIndex(index);
    go("workspace");
  };
  const collaboration = view === "ideas" || view === "meeting";
  const deciding = view === "ai" || view === "decision";
  const nav: { id: View; icon: IconName; label: string; active: boolean }[] = [
    { id: "dashboard", icon: "home", label: t.nav[0], active: view === "dashboard" || view === "teamProjects" },
    { id: "workspace", icon: "file", label: L(lang, "Project Overview", "專案總覽", "Tổng quan dự án"), active: view === "workspace" },
    { id: "ideas", icon: "users", label: L(lang, "Collaborate", "協作", "Cộng tác"), active: collaboration },
    { id: "ai", icon: "vote", label: L(lang, "Decide", "決策", "Quyết định"), active: deciding },
    { id: "tasks", icon: "check", label: L(lang, "Tasks", "任務", "Nhiệm vụ"), active: view === "tasks" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar balanced-sidebar">
        <div className="brand">
          <span className="brand-mark">
            <span></span>
            <span></span>
          </span>
          CO-MIND
        </div>
        <nav className="global-nav">
          <p className="nav-label editor-positioned">{L(lang, "MAIN", "主要選單")}</p>
          {nav.map((item, i) => (
            <span className="nav-group-item" key={item.id}>
              {i === 1 && (
                <p className="nav-label nav-spacer editor-positioned">
                  {L(lang, "ACTIVE PROJECT", "目前專案")}
                </p>
              )}
              <button
                className={`nav-item ${item.active ? "active" : ""}`}
                aria-current={item.active ? "page" : undefined}
                onClick={() => go(item.id)}
              >
                <Icon name={item.icon} />
                <span className="editor-positioned">{item.label}</span>
              </button>
            </span>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="new-project solid" onClick={() => setCreateProject(true)}>
            <Icon name="plus" size={17} />
            {L(lang, "Create Project", "建立專案")}
          </button>
          <button className="nav-item" onClick={() => setSettingsOpen(true)}>
            <Icon name="settings" />
            <span>{L(lang, "Settings", "設定")}</span>
          </button>
          <div className="profile">
            <span className="avatar sky">P</span>
            <span>
              <b>PHO</b>
              <small>Team workspace</small>
            </span>
            <Icon name="more" size={17} />
          </div>
        </div>
      </aside>
      <main>
        <header>
          <div className="search">
            <Icon name="search" size={17} />
            <input
              aria-label="Search"
              placeholder={t.search}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <kbd>⌘ K</kbd>
            {searchQuery && (
              <div className="search-popover">
                <small>QUICK FIND</small>
                {[
                  ...projects.map((project, index) => [project.title, "workspace", "file", index] as const),
                  ["Ideas & Perspectives", "ideas", "bulb"],
                  ["AI Collaboration Insights", "ai", "sparkles"],
                  ["Group Decision Space", "decision", "vote"],
                  ["Tasks & Progress", "tasks", "check"],
                ]
                  .filter(([label]) => label.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map(([label, target, icon, projectIndex]) => (
                    <button
                      key={label}
                      onClick={() => {
                        if (typeof projectIndex === "number") openProject(projectIndex);
                        else go(target as View);
                        setSearchQuery("");
                      }}
                    >
                      <Icon name={icon as IconName} size={15} />
                      <span>
                        {label}
                        <small>{target === "workspace" ? L(lang, "Project", "專案", "Dự án") : "Cross-Cultural Craft"}</small>
                      </span>
                      <Icon name="arrow" size={13} />
                    </button>
                  ))}
                <p>Search pages, ideas, decisions, and tasks</p>
              </div>
            )}
          </div>
          <div className="header-actions">
            <button
              className="language"
              onClick={() => setLang(lang === "en" ? "zh" : lang === "zh" ? "vi" : "en")}
            >
              <Icon name="globe" size={16} />
              {t.language}
            </button>
            <button
              className="icon-btn"
              aria-label="Notifications"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
            >
              <Icon name="bell" size={18} />
              <i></i>
            </button>
            <button className="profile-trigger" onClick={() => setProfileOpen(!profileOpen)}>
              <span className="avatar sky small">P</span>
              <span>PHO</span>
              <Icon name="chevron" size={13} />
            </button>
            {notificationsOpen && (
              <div className="header-popover notification-popover">
                <div>
                  <b>Notifications</b>
                  <button onClick={() => setNotificationsOpen(false)}>Mark all read</button>
                </div>
                <button
                  onClick={() => {
                    go("ideas");
                    setNotificationsOpen(false);
                  }}
                >
                  <span className="notice-icon">
                    <Icon name="bulb" size={14} />
                  </span>
                  <span>
                    <b>New perspective from Hoang Linh</b>
                    <small>Brainstorming · 12 min ago</small>
                  </span>
                </button>
                <button
                  onClick={() => {
                    go("decision");
                    setNotificationsOpen(false);
                  }}
                >
                  <span className="notice-icon blue">
                    <Icon name="vote" size={14} />
                  </span>
                  <span>
                    <b>Decision record needs review</b>
                    <small>Group Decisions · 1 hour ago</small>
                  </span>
                </button>
                <button onClick={() => { setNotificationsOpen(false); go("updates"); }}>
                  <Icon name="clock" size={15} />
                  <span>{L(lang, "View team updates", "查看團隊動態", "Xem cập nhật nhóm")}</span>
                </button>
              </div>
            )}
            {profileOpen && (
              <div className="header-popover profile-popover">
                <div className="popover-person">
                  <Avatar member={2} />
                  <span>
                    <b>紅玉 Hong Ngoc</b>
                    <small>hong@university.edu</small>
                  </span>
                </div>
                <button
                  onClick={() => {
                    setLang(lang === "en" ? "zh" : lang === "zh" ? "vi" : "en");
                    setProfileOpen(false);
                  }}
                >
                  <Icon name="globe" size={15} />
                  {L(lang, "Switch to 繁體中文", "切換至 Tiếng Việt", "Switch to English")}
                </button>
                <button
                  onClick={() => {
                    setSettingsOpen(true);
                    setProfileOpen(false);
                  }}
                >
                  <Icon name="settings" size={15} />
                  Preferences
                </button>
                <button onClick={() => { setProfileOpen(false); go("saved"); }}>
                  <Icon name="star" size={15} />
                  {L(lang, "Saved items", "已儲存項目", "Mục đã lưu")}
                </button>
              </div>
            )}
          </div>
        </header>
        <div className={`content ${view === "workspace" ? "wide-content" : ""}`}>
          {view === "dashboard" && (
            <Dashboard
              lang={lang}
              go={go}
              projects={projects}
              onCreate={() => setCreateProject(true)}
              openProject={openProject}
            />
          )}
          {view === "workspace" && (
            <Workspace
              lang={lang}
              go={go}
              notify={notify}
              records={records}
              setRecords={setRecords}
              invite={() => setInviteOpen(true)}
              project={projects[activeProjectIndex] || projects[0]}
            />
          )}
          {collaboration && (
            <>
              <SectionLinks current={view} lang={lang} go={go} kind="collaborate" />
              <div hidden={view !== "ideas"}>
                <Ideas lang={lang} go={go} notify={notify} ideas={ideas} setIdeas={setIdeas} />
              </div>
              <div hidden={view !== "meeting"}>
                <LiveMeeting lang={lang} go={go} notify={notify} />
              </div>
            </>
          )}
          {deciding && (
            <>
              <SectionLinks current={view} lang={lang} go={go} kind="decide" />
              <div hidden={view !== "ai"}>
                <AIInsights lang={lang} go={go} notify={notify} />
              </div>
              <div hidden={view !== "decision"}>
                <Decision
                  lang={lang}
                  go={go}
                  notify={notify}
                  recorded={decisionRecorded}
                  setRecorded={setDecisionRecorded}
                  memberReasons={memberReasons}
                  addReason={(reason) => setMemberReasons((previous) => [...previous, reason])}
                />
              </div>
            </>
          )}
          {view === "tasks" && (
            <Tasks lang={lang} go={go} notify={notify} tasks={tasks} setTasks={setTasks} />
          )}
          {view === "teamProjects" && <TeamProjectsView lang={lang} projects={projects} openProject={openProject} />}
          {view === "updates" && <TeamUpdatesView lang={lang} go={go} />}
          {view === "saved" && <SavedItemsView lang={lang} go={go} notify={notify} />}
        </div>
      </main>
      {createProject && (
        <ProjectModal
          lang={lang}
          close={() => setCreateProject(false)}
          create={(name) => {
            setProjects([
              {
                title: name,
                desc: "A new collaborative team workspace",
                icon: name.slice(0, 2).toUpperCase(),
                progress: 0,
                date: "Just now",
                members: [2],
                tone: "research-cover",
              },
              ...projects,
            ]);
            setActiveProjectIndex(activeProjectIndex + 1);
            setCreateProject(false);
            notify(L(lang, "Project created", "專案已建立"));
          }}
        />
      )}
      {inviteOpen && (
        <InviteModal
          lang={lang}
          close={() => setInviteOpen(false)}
          invite={(email) => {
            setInviteOpen(false);
            notify(`${L(lang, "Invitation sent to", "邀請已寄給")} ${email}`);
          }}
        />
      )}
      {settingsOpen && (
        <SettingsModal
          lang={lang}
          setLanguage={setLang}
          close={() => setSettingsOpen(false)}
          notify={notify}
        />
      )}
      {toast && (
        <div className="toast">
          <Icon name="check" size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

function Heading({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function WorkflowPath({
  current,
  lang,
  go,
}: {
  current: "ideas" | "ai" | "decision" | "tasks";
  lang: Lang;
  go: (view: View) => void;
}) {
  const stages: Array<{
    id: "ideas" | "ai" | "decision" | "tasks";
    icon: IconName;
    label: [string, string, string];
    description: [string, string, string];
  }> = [
    {
      id: "ideas",
      icon: "bulb",
      label: ["Brainstorming", "腦力激盪", "Ý tưởng"],
      description: ["Share ideas", "分享想法", "Chia sẻ ý tưởng"],
    },
    {
      id: "ai",
      icon: "sparkles",
      label: ["AI Insights", "AI 洞察", "Phân tích AI"],
      description: ["Find patterns", "找出脈絡", "Tìm điểm chung"],
    },
    {
      id: "decision",
      icon: "vote",
      label: ["Group Decisions", "團隊決策", "Quyết định nhóm"],
      description: ["Choose direction", "選擇方向", "Chọn hướng đi"],
    },
    {
      id: "tasks",
      icon: "check",
      label: ["Tasks & Progress", "任務與進度", "Nhiệm vụ & Tiến độ"],
      description: ["Plan action", "規劃行動", "Lập kế hoạch"],
    },
  ];
  const currentIndex = stages.findIndex((stage) => stage.id === current);
  return (
    <nav className="workflow-path" aria-label={L(lang, "Collaboration workflow", "協作流程", "Quy trình cộng tác")}>
      <div className="workflow-path-intro">
        <span>{L(lang, "PROJECT WORKFLOW", "專案流程", "QUY TRÌNH DỰ ÁN")}</span>
      </div>
      <div className="workflow-stages">
        {stages.map((stage, index) => {
          const isCurrent = stage.id === current;
          const isComplete = index < currentIndex;
          return (
            <button
              key={stage.id}
              className={`${isCurrent ? "current" : ""} ${isComplete ? "complete" : ""}`}
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => go(stage.id)}
            >
              <span className="workflow-step-marker">
                {isComplete ? <Icon name="check" size={13} /> : String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <b>{stage.label[lang === "en" ? 0 : lang === "zh" ? 1 : 2]}</b>
                <small>{stage.description[lang === "en" ? 0 : lang === "zh" ? 1 : 2]}</small>
              </span>
              <Icon name={stage.icon} size={16} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function SectionLinks({ current, lang, go, kind }: {
  current: View;
  lang: Lang;
  go: (view: View) => void;
  kind: "collaborate" | "decide";
}) {
  const links: [View, string][] = kind === "collaborate" ? [
    ["ideas", L(lang, "Brainstorming", "腦力激盪", "Ý tưởng")],
    ["meeting", L(lang, "Live Meeting", "即時會議", "Họp trực tiếp")],
  ] : [
    ["ai", L(lang, "Perspectives", "觀點", "Góc nhìn")],
    ["decision", L(lang, "Vote & decide", "投票與決策", "Bình chọn và quyết định")],
  ];
  return (
    <nav className="project-tabs" aria-label={kind === "collaborate" ? L(lang, "Collaboration tools", "協作工具", "Công cụ cộng tác") : L(lang, "Decision tools", "決策工具", "Công cụ quyết định")}>
      {links.map(([id, label]) => (
        <button
          key={id}
          className={`min-h-11 !text-sm ${current === id ? "active" : ""}`}
          aria-current={current === id ? "page" : undefined}
          onClick={() => go(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

function TeamProjectsView({
  lang,
  projects,
  openProject,
}: {
  lang: Lang;
  projects: ProjectData[];
  openProject: (index: number) => void;
}) {
  const [scope, setScope] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = projects.filter(
    (project, index) =>
      project.title.toLowerCase().includes(query.toLowerCase()) &&
      (scope === "All" || (scope === "Shared" ? index > 0 : index === 0)),
  );
  return (
    <div>
      <Heading
        eyebrow={L(lang, "QUICK ACCESS", "快速存取")}
        title={L(lang, "Team Projects", "團隊專案")}
        subtitle={L(
          lang,
          "Open projects you own or collaborate on with other team members.",
          "開啟你負責或與其他成員共同協作的專案。",
        )}
      />
      <div className="quick-view-toolbar">
        <div className="task-search">
          <Icon name="search" size={14} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={L(lang, "Search team projects...", "搜尋團隊專案...")}
          />
        </div>
        <div className="quick-tabs">
          {["All", "Owned by me", "Shared"].map((tab) => (
            <button
              key={tab}
              className={scope === tab.replace(" by me", "") ? "active" : ""}
              onClick={() => setScope(tab === "Owned by me" ? "Owned" : tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <span>{filtered.length} projects</span>
      </div>
      <div className="team-project-list">
        <div className="quick-list-head">
          <span></span>
          <span>Project</span>
          <span>Team</span>
          <span>Progress</span>
          <span>Updated</span>
          <span></span>
        </div>
        {filtered.map((project) => (
          <button key={project.title} className="team-project-row" onClick={() => openProject(projects.indexOf(project))}>
            <span className={`quick-project-icon ${project.tone}`}>{project.icon}</span>
            <span>
              <b>{project.title}</b>
              <small>{project.desc}</small>
            </span>
            <span className="member-stack">
              {project.members.map((member) => (
                <Avatar key={member} member={member} small />
              ))}
            </span>
            <span className="row-progress">
              <i>
                <em style={{ width: `${project.progress}%` }}></em>
              </i>
              <b>{project.progress}%</b>
            </span>
            <span>{project.date}</span>
            <Icon name="chevron" size={14} />
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="quick-empty">
            <Icon name="folder" />
            <h3>No projects found</h3>
            <p>Try another search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TeamUpdatesView({ lang, go }: { lang: Lang; go: (view: View) => void }) {
  const [filter, setFilter] = useState("All");
  const [read, setRead] = useState<number[]>([]);
  const updates = [
    {
      member: 3,
      type: "Ideas",
      title: "Hoang Linh submitted a new perspective",
      detail: "Combine traditional techniques with a modern product form.",
      time: "12 min",
      target: "ideas" as View,
    },
    {
      member: 0,
      type: "Comments",
      title: "Chan Hsin Tzu replied to your research note",
      detail: "We should confirm which patterns have specific cultural meaning.",
      time: "38 min",
      target: "workspace" as View,
    },
    {
      member: 1,
      type: "Tasks",
      title: "LAIKO CHIEN moved a task to In Progress",
      detail: "Develop integrated design sketches",
      time: "1 hr",
      target: "tasks" as View,
    },
    {
      member: 2,
      type: "Decisions",
      title: "Hong Ngoc updated the decision rationale",
      detail: "Added a remaining concern about maker validation.",
      time: "Yesterday",
      target: "decision" as View,
    },
  ];
  const visible = updates.filter((update) => filter === "All" || update.type === filter);
  return (
    <div>
      <Heading
        eyebrow={L(lang, "QUICK ACCESS", "快速存取")}
        title={L(lang, "Team Updates", "團隊動態")}
        subtitle={L(
          lang,
          "See what changed across your shared project.",
          "查看共享專案中的最新變更。",
        )}
        action={
          <button className="secondary" onClick={() => setRead(updates.map((_, index) => index))}>
            <Icon name="check" size={14} />
            Mark all as read
          </button>
        }
      />
      <div className="updates-layout">
        <aside className="update-filters">
          <span>FILTER UPDATES</span>
          {["All", "Ideas", "Comments", "Tasks", "Decisions"].map((item) => (
            <button
              className={filter === item ? "active" : ""}
              key={item}
              onClick={() => setFilter(item)}
            >
              <Icon
                name={
                  item === "Ideas"
                    ? "bulb"
                    : item === "Comments"
                      ? "comment"
                      : item === "Tasks"
                        ? "check"
                        : item === "Decisions"
                          ? "vote"
                          : "clock"
                }
                size={14}
              />
              {item}
              <b>
                {item === "All"
                  ? updates.length
                  : updates.filter((update) => update.type === item).length}
              </b>
            </button>
          ))}
        </aside>
        <section className="update-feed card">
          <div className="quick-list-head">
            <span>Latest activity</span>
            <span>
              {read.length < updates.length
                ? `${updates.length - read.length} unread`
                : "All caught up"}
            </span>
          </div>
          {visible.map((update) => {
            const index = updates.indexOf(update);
            return (
              <button
                className={`update-item ${read.includes(index) ? "read" : ""}`}
                key={update.title}
                onClick={() => {
                  setRead([...new Set([...read, index])]);
                  go(update.target);
                }}
              >
                <Avatar member={update.member} />
                <span>
                  <b>{update.title}</b>
                  <p>{update.detail}</p>
                  <small>
                    {update.type} · {update.time} ago
                  </small>
                </span>
                {!read.includes(index) && <i></i>}
                <Icon name="chevron" size={14} />
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
}

function SavedItemsView({
  lang,
  go,
  notify,
}: {
  lang: Lang;
  go: (view: View) => void;
  notify: (text: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [items, setItems] = useState([
    {
      title: "Craft research library",
      detail: "12 sources on Vietnamese bamboo and Dajia rush weaving",
      type: "Page",
      target: "workspace" as View,
      icon: "file" as IconName,
    },
    {
      title: "Integrated Cultural Design",
      detail: "Recorded group decision with rationale and remaining concerns",
      type: "Decision",
      target: "decision" as View,
      icon: "vote" as IconName,
    },
    {
      title: "Preserve bamboo weaving characteristics",
      detail: "Perspective submitted by Hong Ngoc",
      type: "Idea",
      target: "ideas" as View,
      icon: "bulb" as IconName,
    },
    {
      title: "AI team perspective map",
      detail: "Common ground, differences, and unresolved questions",
      type: "AI Insight",
      target: "ai" as View,
      icon: "sparkles" as IconName,
    },
  ]);
  const visible = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) &&
      (type === "All" || item.type === type),
  );
  return (
    <div>
      <Heading
        eyebrow={L(lang, "QUICK ACCESS", "快速存取")}
        title={L(lang, "Saved Items", "已儲存項目")}
        subtitle={L(
          lang,
          "Return to important pages, ideas, decisions, and AI insights.",
          "快速返回重要頁面、點子、決策與 AI 洞察。",
        )}
      />
      <div className="quick-view-toolbar">
        <div className="task-search">
          <Icon name="search" size={14} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search saved items..."
          />
        </div>
        <div className="quick-tabs">
          {["All", "Page", "Idea", "Decision", "AI Insight"].map((itemType) => (
            <button
              className={type === itemType ? "active" : ""}
              key={itemType}
              onClick={() => setType(itemType)}
            >
              {itemType}
            </button>
          ))}
        </div>
        <span>{visible.length} saved</span>
      </div>
      <div className="saved-grid">
        {visible.map((item) => (
          <article className="saved-card" key={item.title}>
            <div>
              <span>
                <Icon name={item.icon} />
              </span>
              <small>{item.type}</small>
              <button
                onClick={() => {
                  setItems(items.filter((saved) => saved.title !== item.title));
                  notify("Removed from saved items");
                }}
                title="Remove saved item"
              >
                <Icon name="star" size={15} />
              </button>
            </div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <button onClick={() => go(item.target)}>
              Open {item.type.toLowerCase()} <Icon name="arrow" size={14} />
            </button>
          </article>
        ))}
        {visible.length === 0 && (
          <div className="quick-empty saved-empty">
            <Icon name="star" />
            <h3>No saved items</h3>
            <p>Items you save will appear here for quick access.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Dashboard({
  lang,
  go,
  projects,
  onCreate,
  openProject,
}: {
  lang: Lang;
  go: (v: View) => void;
  projects: ProjectData[];
  onCreate: () => void;
  openProject: (index: number) => void;
}) {
  return (
    <div>
      <Heading
        title={ui[lang].greeting}
        subtitle={ui[lang].subtitle}
        action={
          <button className="primary" onClick={onCreate}>
            <Icon name="plus" size={16} />
            {ui[lang].create}
          </button>
        }
      />
      <section className="attention-section">
        <div className="section-heading">
          <div>
            <h2>{L(lang, "Your Attention", "需要你處理", "Cần bạn chú ý")}</h2>
            <p>
              {L(
                lang,
                "Continue the conversations and decisions that need you.",
                "繼續需要你回應的討論與決策。",
                "Tiếp tục các cuộc thảo luận và quyết định cần bạn tham gia.",
              )}
            </p>
          </div>
        </div>
        <div className="attention-grid">
          <article>
            <span className="attention-icon blue">
              <Icon name="comment" />
            </span>
            <div>
              <small>WAITING FOR YOUR REPLY</small>
              <h3>紅玉 Hong Ngoc commented on your idea</h3>
              <p>“Could you clarify which traditional characteristics should remain?”</p>
              <button onClick={() => go("ideas")}>
                Continue discussion <Icon name="arrow" size={14} />
              </button>
            </div>
            <b>1</b>
          </article>
          <article>
            <span className="attention-icon green">
              <Icon name="bulb" />
            </span>
            <div>
              <small>IDEA SUBMISSION PENDING</small>
              <h3>Independent Idea Round 02</h3>
              <p>Submit your opinion for the group’s design direction.</p>
              <button onClick={() => go("ideas")}>
                Submit idea <Icon name="arrow" size={14} />
              </button>
            </div>
            <b>1</b>
          </article>
          <article>
            <span className="attention-icon sand">
              <Icon name="calendar" />
            </span>
            <div>
              <small>UPCOMING DEADLINE · TOMORROW</small>
              <h3>Decision round closes at 6 PM</h3>
              <p>Review the alternatives and add your reasoning before the deadline.</p>
              <button onClick={() => go("decision")}>
                View decision round <Icon name="arrow" size={14} />
              </button>
            </div>
            <b>18h</b>
          </article>
        </div>
      </section>
      <div className="section-heading">
        <div>
          <h2>{L(lang, "My Projects", "我的專案")}</h2>
          <p>{L(lang, "Continue where your team left off.", "從團隊上次的進度繼續。")}</p>
        </div>
        <button onClick={() => go("teamProjects")}>
          {L(lang, "View all", "查看全部")} <Icon name="arrow" size={14} />
        </button>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => (
          <button className="project-card" key={p.title} onClick={() => openProject(i)}>
            <div className={`project-cover ${p.tone}`}>
              <span>{p.icon}</span>
              <small>{i === 0 ? "ACTIVE PROJECT" : "TEAM PROJECT"}</small>
            </div>
            <div className="project-card-body">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-members">
                <span>
                  {p.members.map((m) => (
                    <Avatar key={m} member={m} small />
                  ))}
                </span>
                <small>{p.members.length} members</small>
              </div>
              <div className="project-progress">
                <div>
                  <span>{L(lang, "Progress", "進度")}</span>
                  <b>{p.progress}%</b>
                </div>
                <div className="bar">
                  <i style={{ width: `${p.progress}%` }}></i>
                </div>
              </div>
              <div className="updated">
                <Icon name="clock" size={13} />
                {L(lang, "Updated", "更新於")} {p.date}
                <Icon name="chevron" size={14} />
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="dashboard-lower">
        <section className="card activity-panel">
          <div className="panel-title">
            <div>
              <h3>{L(lang, "Recent Activity", "近期活動")}</h3>
              <p>{L(lang, "Across your active projects", "來自進行中的專案")}</p>
            </div>
          </div>
          <Timeline
            member={1}
            text={L(lang, "added 4 research references", "新增了 4 筆研究資料")}
            meta="Cross-Cultural Craft · 18 min"
          />
          <Timeline
            member={3}
            text={L(lang, "submitted a new perspective", "提交了新的觀點")}
            meta="Cross-Cultural Craft · 1 hr"
          />
          <Timeline
            member={2}
            ai
            text={L(lang, "AI generated a discussion summary", "AI 產生了討論摘要")}
            meta="AI Collaboration Study · 3 hr"
          />
          <Timeline
            member={0}
            text={L(lang, "updated the group decision", "更新了團隊決策")}
            meta="Cross-Cultural Craft · Yesterday"
          />
        </section>
        <section className="card upcoming">
          <div className="panel-title">
            <div>
              <h3>{L(lang, "Upcoming Tasks", "即將到期的任務")}</h3>
              <p>{L(lang, "Your next priorities", "你的下一步優先事項")}</p>
            </div>
            <button onClick={() => go("tasks")}>{L(lang, "Open board", "開啟看板")}</button>
          </div>
          <Upcoming
            date="24"
            month="MAY"
            title="Collect bamboo-weaving references"
            member={2}
            status="Today"
          />
          <Upcoming
            date="26"
            month="MAY"
            title="Verify Dajia rush techniques"
            member={1}
            status="In 2 days"
          />
          <Upcoming
            date="29"
            month="MAY"
            title="Develop integrated sketches"
            member={3}
            status="In 5 days"
          />
        </section>
      </div>
    </div>
  );
}

function Timeline({
  member,
  text,
  meta,
  ai = false,
}: {
  member: number;
  text: string;
  meta: string;
  ai?: boolean;
}) {
  return (
    <div className="timeline-row">
      <span className="timeline-avatar">
        {ai ? <Icon name="sparkles" size={15} /> : <Avatar member={member} small />}
      </span>
      <div>
        <p>
          <b>{ai ? "CO-MIND AI" : team[member].name}</b> {text}
        </p>
        <small>{meta}</small>
      </div>
    </div>
  );
}
function Upcoming({
  date,
  month,
  title,
  member,
  status,
}: {
  date: string;
  month: string;
  title: string;
  member: number;
  status: string;
}) {
  return (
    <div className="upcoming-row">
      <span className="date-tile">
        <b>{date}</b>
        <small>{month}</small>
      </span>
      <div>
        <b>{title}</b>
        <small>Cross-Cultural Craft Co-Creation</small>
      </div>
      <Avatar member={member} small />
      <span className="tag">{status}</span>
    </div>
  );
}

function Workspace({
  lang,
  go,
  notify,
  records,
  setRecords,
  invite,
  project,
}: {
  lang: Lang;
  go: (v: View) => void;
  notify: (s: string) => void;
  records: WorkspaceRecord[];
  setRecords: React.Dispatch<React.SetStateAction<WorkspaceRecord[]>>;
  invite: () => void;
  project: ProjectData;
}) {
  const [translated, setTranslated] = useState(false);
  const [editing, setEditing] = useState(false);
  const [recordOpen, setRecordOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const [aiLanguage, setAiLanguage] = useState("English");
  const workspaceCopy =
    project.icon === "UX"
      ? {
          lead: "Understanding multilingual student collaboration through interviews, journey mapping, and inclusive design research.",
          introduction:
            "This project studies how language, confidence, and cultural expectations shape participation in multicultural university teams.",
          quoteTitle: "研究焦點",
          quote:
            "我們希望理解多語言學生在團隊合作中的溝通障礙，並找出能支持公平參與的設計機會。",
          objectives: [
            "Interview students working in multilingual project groups.",
            "Map communication barriers across meetings and shared tools.",
          ],
          questions: [
            "When do students feel least confident contributing?",
            "How does translation affect shared understanding?",
          ],
          references: [
            ["RESEARCH", "Multilingual student interviews"],
            ["SYNTHESIS", "Collaboration journey map"],
          ],
          source: "Inclusive Collaboration Research Library",
          sourceMeta: "PHO UX Research Team · Interview archive",
          comment:
            "Let’s compare moments when members stayed silent with moments when translation helped them contribute.",
        }
      : project.icon === "AI"
        ? {
            lead: "Exploring how transparent AI facilitation can support fair participation and human-led group decisions.",
            introduction:
              "This study examines where AI can help teams synthesize perspectives without replacing discussion, judgment, or accountability.",
            quoteTitle: "研究原則",
            quote:
              "AI 應協助團隊看見不同觀點，而不是替成員決定何者正確。所有分析都必須能回到原始內容進行驗證。",
            objectives: [
              "Evaluate AI summaries against original member contributions.",
              "Identify useful transparency and correction mechanisms.",
            ],
            questions: [
              "How should AI communicate uncertainty?",
              "What evidence should accompany an AI-generated insight?",
            ],
            references: [
              ["TRANSPARENCY", "AI interpretation audit"],
              ["PARTICIPATION", "Fair facilitation patterns"],
            ],
            source: "Responsible AI Collaboration Library",
            sourceMeta: "PHO AI Study · Evaluation notes",
            comment:
              "Each insight should link back to the comments it interprets so the team can verify or correct it.",
          }
        : {
            lead: "Exploring Vietnamese bamboo weaving and Taiwanese Dajia rush weaving through respectful, collaborative product design.",
            introduction:
              "This project explores how two distinct craft traditions can inform a contemporary everyday object while preserving the identity, material knowledge, and voices of both communities.",
            quoteTitle: "研究背景",
            quote:
              "本專案探討越南竹編與台灣大甲藺草編織的文化脈絡，並思考如何在共同創作中保留各自的特色。",
            objectives: [
              "Document defining materials, patterns, and techniques from both traditions.",
              "Understand what cultural preservation means to makers and students.",
            ],
            questions: [
              "Which craft characteristics should remain recognizable?",
              "Where can techniques be adapted responsibly?",
            ],
            references: [
              ["VIETNAM", "Bamboo weaving structures"],
              ["TAIWAN", "大甲藺草編織技法"],
            ],
            source: "Traditional Bamboo Craft Archive",
            sourceMeta: "Vietnam Museum of Ethnology · Original source",
            comment:
              "We should ask makers which patterns carry specific cultural meaning before adapting them.",
          };
  return (
    <div>
      <div className="project-context">
        <div>
          <span className="project-icon">{project.icon}</span>
          <div>
            <small>{L(lang, "ACTIVE PROJECT", "進行中的專案")}</small>
            <b>{project.title}</b>
          </div>
        </div>
        <TeamAvatars />
        <button className="secondary" onClick={invite}>
          <Icon name="users" size={15} />
          {L(lang, "Invite members", "邀請成員")}
        </button>
      </div>
      <div className="project-tabs">
        {[
          "Overview",
          "Research & Resources",
          "Meeting Notes",
          "Brainstorming",
          "AI Insights",
          "Group Decisions",
          "Tasks & Progress",
        ].map((x, i) => (
          <button
            className={i === activeTab ? "active" : ""}
            key={x}
            onClick={() =>
              i < 3
                ? setActiveTab(i)
                : i === 3
                  ? go("ideas")
                  : i === 4
                    ? go("ai")
                    : i === 5
                      ? go("decision")
                      : i === 6
                        ? go("tasks")
                        : undefined
            }
          >
            {x}
          </button>
        ))}
      </div>
      <section className="team-presence-bar">
        <div>
          <span>{L(lang, "PROJECT MEMBERS", "專案成員")}</span>
          <p>
            {L(
              lang,
              "Everyone can contribute in their preferred language.",
              "每位成員都能使用偏好的語言參與。",
            )}
          </p>
        </div>
        <div className="presence-members">
          {team.map((person, i) => (
            <span className="presence-member" key={person.name}>
              <Avatar member={i} small />
              <span>
                <b>{person.name}</b>
                <small>{person.languages}</small>
              </span>
            </span>
          ))}
        </div>
        <button onClick={() => go("ai")}>
          <Icon name="sparkles" size={14} />
          {L(lang, "Perspective map", "觀點地圖")}
        </button>
      </section>
      <div className="editor-layout">
        <article className="document card">
          <div className="document-tools">
            <select
              aria-label="Text style"
              onChange={(event) => document.execCommand("formatBlock", false, event.target.value)}
            >
              <option>Normal text</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
            </select>
            <button onClick={() => document.execCommand("bold")}>
              <b>B</b>
            </button>
            <button onClick={() => document.execCommand("italic")}>
              <i>I</i>
            </button>
            <button onClick={() => document.execCommand("underline")}>
              <u>U</u>
            </button>
            <span></span>
            <button title="Insert image" onClick={() => setRecordOpen(true)}>
              <Icon name="image" size={16} />
            </button>
            <button title="Insert link" onClick={() => setRecordOpen(true)}>
              <Icon name="link" size={16} />
            </button>
            <button title="Add comment" onClick={() => setRecordOpen(true)}>
              <Icon name="comment" size={16} />
            </button>
            <button
              className={`doc-edit ${editing ? "active" : ""}`}
              onClick={() => {
                setEditing(!editing);
                if (editing) notify(L(lang, "Document changes saved", "文件變更已儲存"));
              }}
            >
              {editing ? L(lang, "Save", "儲存") : L(lang, "Edit", "編輯")}
            </button>
            <button className="doc-share" onClick={invite}>
              {L(lang, "Share document", "分享文件")}
            </button>
          </div>
          <div
            className={`document-body ${editing ? "is-editing" : ""}`}
            contentEditable={editing}
            suppressContentEditableWarning
          >
            <p className="doc-kicker">
              {activeTab === 0
                ? "PROJECT OVERVIEW"
                : activeTab === 2
                  ? "MEETING NOTES"
                  : "RESEARCH & RESOURCES"}
            </p>
            <h1>
              {activeTab === 0
                ? "Project Overview"
                : activeTab === 2
                  ? "Weekly Team Meeting · May 20"
                  : project.title}
            </h1>
            <p className="doc-lead">
              {activeTab === 0
                ? "A shared project home for goals, milestones, team roles, and current progress."
                : activeTab === 2
                  ? "Discussion record, decisions, and follow-up actions from the latest team meeting."
                  : workspaceCopy.lead}
            </p>
            <div className="doc-byline">
              <TeamAvatars />
              <span>{L(lang, "Edited by Hong Ngoc · 12 minutes ago", "紅玉編輯 · 12 分鐘前")}</span>
            </div>
            <hr />
            <h2>Project introduction</h2>
            <p>{workspaceCopy.introduction}</p>
            <blockquote>
              <b>{workspaceCopy.quoteTitle}</b>
              <br />
              {workspaceCopy.quote}
            </blockquote>
            {translated && (
              <div className="translation">
                <span>
                  <Icon name="translate" size={14} />
                  AI TRANSLATION · {aiLanguage.toUpperCase()}
                </span>
                <p>
                  {aiLanguage === "English"
                    ? "This project studies the cultural contexts of Vietnamese bamboo and Taiwanese Dajia rush weaving, considering how each identity can be preserved in co-creation."
                    : aiLanguage === "繁體中文"
                      ? "本專案探索兩種不同的工藝傳統，如何在保留雙方文化認同、材料知識與社群聲音的同時，共同發展具有當代日常功能的設計。"
                      : "Dự án này tìm hiểu cách hai truyền thống thủ công khác nhau có thể cùng phát triển một thiết kế đương đại mà vẫn giữ được bản sắc văn hóa, kiến thức vật liệu và tiếng nói của cả hai cộng đồng."}
                </p>
                <button onClick={() => setTranslated(false)}>
                  {L(lang, "Hide translation · View original only", "隱藏翻譯 · 僅查看原文")}
                </button>
              </div>
            )}
            <h2>Research objectives</h2>
            <ul>
              {workspaceCopy.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
            <h2>Key research questions</h2>
            <ol>
              {workspaceCopy.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
            <h2>Reference materials</h2>
            <div className="reference-grid">
              <div className="reference-image bamboo">
                <span>{workspaceCopy.references[0][0]}</span>
                <b>{workspaceCopy.references[0][1]}</b>
              </div>
              <div className="reference-image rush">
                <span>{workspaceCopy.references[1][0]}</span>
                <b>{workspaceCopy.references[1][1]}</b>
              </div>
            </div>
            <button
              className="source-link"
              onClick={() => notify(`${workspaceCopy.source} opened`)}
            >
              <Icon name="link" size={15} />
              <span>
                <b>{workspaceCopy.source}</b>
                <small>{workspaceCopy.sourceMeta}</small>
              </span>
              <Icon name="arrow" size={14} />
            </button>
            <div className="inline-comment">
              <Avatar member={0} small />
              <p>
                <b>詹心慈 Chan Hsin Tzu</b>
                <br />
                {workspaceCopy.comment}
              </p>
              <button onClick={() => setRecordOpen(true)}>Reply</button>
            </div>
            <h2>{L(lang, "Team workspace records", "團隊工作紀錄")}</h2>
            <div className="workspace-records">
              {records.map((record) => (
                <button key={record.id} onClick={() => notify(`${record.type}: ${record.title}`)}>
                  <span className={`record-type ${record.type.toLowerCase()}`}>
                    <Icon
                      name={
                        record.type === "Meeting"
                          ? "calendar"
                          : record.type === "Reference"
                            ? "link"
                            : record.type === "Comment"
                              ? "comment"
                              : "file"
                      }
                      size={15}
                    />
                  </span>
                  <span>
                    <b>{record.title}</b>
                    <small>
                      {record.type} · {record.detail}
                      {record.due ? ` · Due ${record.due}` : ""}
                    </small>
                  </span>
                  <Icon name="chevron" size={14} />
                </button>
              ))}
              <button className="add-record" onClick={() => setRecordOpen(true)}>
                <Icon name="plus" size={15} />
                {L(
                  lang,
                  "Add page, note, meeting, reference, or comment",
                  "新增頁面、筆記、會議、資料或留言",
                )}
              </button>
            </div>
          </div>
        </article>
        <aside className="ai-side-panel">
          <div className="ai-side-head">
            <span aria-label="AI page tools">
              <Icon name="sparkles" />
            </span>
            <div>
              <small>CO-MIND AI</small>
              <h3>{L(lang, "AI tools for this page", "此頁面的 AI 工具")}</h3>
            </div>
          </div>
          <p>
            {L(
              lang,
              "Choose an action below. Original contributions always remain visible.",
              "請選擇下方功能。所有成員的原始內容都會保留。",
            )}
          </p>
          <button onClick={() => go("ai")}>
            <Icon name="file" />
            Open page summary
            <Icon name="chevron" size={14} />
          </button>
          <button
            onClick={() => {
              go("ideas");
              notify("Workspace note prepared as a new brainstorming prompt");
            }}
          >
            <Icon name="arrow" />
            Convert this note to an idea
            <Icon name="chevron" size={14} />
          </button>
          <button
            onClick={() => {
              setTranslated(!translated);
              notify(
                translated
                  ? "Translation hidden"
                  : `Translation shown in ${aiLanguage} below the original text`,
              );
            }}
          >
            <Icon name="translate" />
            {translated ? "Hide translation" : `Translate to ${aiLanguage}`}
            <Icon name="chevron" size={14} />
          </button>
          <div className="ai-language">
            <label>Translate page content to</label>
            <select
              value={aiLanguage}
              onChange={(event) => {
                setAiLanguage(event.target.value);
                if (translated) notify(`Translation changed to ${event.target.value}`);
              }}
            >
              <option>English</option>
              <option>繁體中文</option>
              <option>Tiếng Việt</option>
            </select>
            <small>English ↔ 繁體中文 · Original content always remains visible.</small>
          </div>
        </aside>
      </div>
      {recordOpen && (
        <RecordModal
          lang={lang}
          close={() => setRecordOpen(false)}
          add={(record) => {
            setRecords([...records, { ...record, id: Date.now() }]);
            setRecordOpen(false);
            notify(L(lang, "Workspace record added", "工作紀錄已新增"));
          }}
        />
      )}
    </div>
  );
}

type Idea = {
  title: string;
  body: string;
  originalLanguage: Lang;
  translations: Partial<Record<Lang, string>>;
  author: number;
  tag: string;
  language: string;
  comments: number;
  reactions: number;
  late?: boolean;
  translationFailureFor?: Lang;
};
function Ideas({
  lang,
  go,
  notify,
  ideas,
  setIdeas,
}: {
  lang: Lang;
  go: (v: View) => void;
  notify: (s: string) => void;
  ideas: Idea[];
  setIdeas: React.Dispatch<React.SetStateAction<Idea[]>>;
}) {
  const [adding, setAdding] = useState(false);
  const [organized, setOrganized] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ideaLanguage, setIdeaLanguage] = useState<Lang>(lang);
  const [viewMode, setViewMode] = useState("board");
  const [commentIdea, setCommentIdea] = useState<number | null>(null);
  const [response, setResponse] = useState<"submitted" | "none" | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [deadlineReached, setDeadlineReached] = useState(false);
  const submittedCount = response ? 4 : 3;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIdeas([
      ...ideas,
      {
        title,
        body:
          description ||
          "A new independent perspective for the team to discuss after everyone contributes.",
        originalLanguage: ideaLanguage,
        translations:
          ideaLanguage === "en"
            ? {
                zh: `模擬翻譯：${title}。此觀點由成員在本輪提交，原始內容保留於上方。`,
                vi: `Bản dịch mô phỏng: ${title}. Nội dung gốc được giữ lại ở phía trên.`,
              }
            : ideaLanguage === "zh"
              ? {
                  en: `Simulated translation: ${title}. The original contribution remains above.`,
                  vi: `Bản dịch mô phỏng: ${title}. Nội dung gốc được giữ lại ở phía trên.`,
                }
              : {
                  en: `Simulated translation: ${title}. The original contribution remains above.`,
                  zh: `模擬翻譯：${title}。原始內容保留於上方。`,
                },
        author: 2,
        tag: "New perspective",
        language: ideaLanguage === "en" ? "EN" : ideaLanguage === "zh" ? "繁中" : "VI",
        comments: 0,
        reactions: 0,
        late: revealed,
      },
    ]);
    setTitle("");
    setDescription("");
    setAdding(false);
    if (!revealed) {
      setResponse("submitted");
      setRevealed(true);
      notify("All members responded. Ideas are now revealed.");
    } else {
      setResponse("submitted");
      notify("Response added after reveal");
    }
  };
  return (
    <div>
      <Heading
        eyebrow="CROSS-CULTURAL CRAFT CO-CREATION"
        title={L(lang, "Ideas & Perspectives", "點子與觀點")}
        subtitle={L(
          lang,
          "Share your thinking before deciding together.",
          "在共同決策前，先分享你的想法。",
        )}
        action={
          <div className="heading-actions">
            <TeamAvatars />
            <span className="idea-count">{submittedCount}/4 responded</span>
            <button className="primary" onClick={() => setAdding(true)}>
              <Icon name="plus" size={16} />
              {L(lang, "Add New Idea", "新增點子")}
            </button>
          </div>
        }
      />
      <WorkflowPath current="ideas" lang={lang} go={go} />
      <section className={`response-round ${revealed ? "revealed" : ""}`}>
        <div className="round-icon">
          <Icon name={revealed ? "users" : "clock"} />
        </div>
        <div className="round-main">
          <span>
            ROUND 02 · DESIGN DIRECTION · {revealed ? "RESPONSES REVEALED" : "IN PROGRESS"}
          </span>
          <h2>
            {revealed
              ? "The team can now discuss every response"
              : "Submit independently before the reveal"}
          </h2>
          <p>
            Responses will be revealed once all members have responded or the submission deadline
            has been reached.
          </p>
          <div className="round-progress">
            <div>
              <i style={{ width: `${(submittedCount / 4) * 100}%` }}></i>
            </div>
            <b>{submittedCount}/4 members responded</b>
            <span>
              {response
                ? "Your response is complete"
                : "1 response remaining · You have not responded"}
            </span>
          </div>
        </div>
        <div className="round-deadline">
          <span>
            <Icon name="calendar" size={14} />
            SUBMISSION DEADLINE
          </span>
          <b>May 24 · 6:00 PM</b>
          <small>{deadlineReached ? "Deadline reached" : "1 day 8 hours remaining"}</small>
          {!revealed && (
            <button
              onClick={() => {
                setDeadlineReached(true);
                setRevealed(true);
                notify("Deadline reached. Submitted responses are now revealed.");
              }}
            >
              Preview deadline reveal
            </button>
          )}
        </div>
      </section>
      {!response && !revealed && (
        <div className="response-actions">
          <div>
            <b>Your response is still private</b>
            <p>
              Submit an idea or explicitly choose no opinion. You can change your response before
              the deadline.
            </p>
          </div>
          <button className="secondary" onClick={() => setAdding(true)}>
            <Icon name="plus" size={14} />
            Submit my idea
          </button>
          <button
            className="no-opinion"
            onClick={() => {
              setResponse("none");
              setRevealed(true);
              notify("No Opinion recorded. All members have now responded.");
            }}
          >
            No Opinion for This Round
          </button>
        </div>
      )}
      {response === "none" && (
        <div className="no-opinion-status">
          <Icon name="message" size={17} />
          <div>
            <b>Your response: No Opinion for This Round</b>
            <p>
              This counts as a completed response and is not treated as agreement with any idea.
            </p>
          </div>
          {!deadlineReached && <button onClick={() => setAdding(true)}>Change my response</button>}
        </div>
      )}
      {response === "submitted" && (
        <div className="submission-confirmation" role="status">
          <span>
            <Icon name="check" size={15} />
          </span>
          <div>
            <b>{L(lang, "Your idea was submitted", "你的想法已提交", "Ý tưởng của bạn đã được gửi")}</b>
            <p>
              {L(
                lang,
                "Your original contribution is preserved and linked to this brainstorming round.",
                "你的原始內容已保留，並連結至本次腦力激盪。",
                "Nội dung gốc của bạn được giữ lại và liên kết với vòng ý tưởng này.",
              )}
            </p>
          </div>
        </div>
      )}
      {deadlineReached && !response && (
        <div className="late-response-notice">
          <Icon name="clock" size={17} />
          <div>
            <b>The original response window has closed</b>
            <p>You can still contribute. Your idea will be labeled Added After Reveal.</p>
          </div>
          <button onClick={() => setAdding(true)}>Add a late response</button>
        </div>
      )}
      <div className="idea-toolbar">
        <div className="independent-note">
          <Icon name="bulb" />
          <span>
            <b>Independent contribution is on</b>
            <small>
              {revealed
                ? "Responses are visible. New contributions will be labeled Added After Reveal."
                : "Ideas remain private until everyone responds or the deadline is reached."}
            </small>
          </span>
        </div>
        <button
          className="ai-action"
          disabled={!revealed}
          onClick={() => {
            setOrganized(true);
            notify("Ideas organized into shared themes");
          }}
        >
          <Icon name="sparkles" />
          {L(lang, "Organize Ideas with AI", "使用 AI 整理點子")}
        </button>
        <div className="view-toggle">
          <button
            className={viewMode === "board" ? "active" : ""}
            onClick={() => setViewMode("board")}
          >
            <Icon name="board" size={15} />
            Board
          </button>
          <button
            className={viewMode === "list" ? "active" : ""}
            onClick={() => setViewMode("list")}
          >
            <Icon name="list" size={15} />
            List
          </button>
        </div>
      </div>
      {organized && (
        <div className="organized-banner">
          <Icon name="sparkles" />
          <div>
            <b>AI organization complete · Simulated insight</b>
            <p>
              Three themes found: cultural identity, material technique, and contemporary function.
              No idea was ranked or removed.
            </p>
          </div>
          <button onClick={() => go("ai")}>
            View full insights <Icon name="arrow" size={15} />
          </button>
          <button onClick={() => setOrganized(false)}>
            <Icon name="x" size={15} />
          </button>
        </div>
      )}
      {revealed ? (
        <div className={`brainstorm-board ${viewMode}`}>
          <IdeaColumn
            title="Individual Perspectives"
            count={2}
            tone="green"
            onAdd={() => setAdding(true)}
          >
            {ideas.slice(0, 2).map((x, i) => (
              <IdeaCard
                key={`${x.title}-${lang}`}
                idea={x}
                index={i}
                preferredLang={lang}
                onComment={() => setCommentIdea(i)}
                onDelete={() => setIdeas(ideas.filter((_, index) => index !== i))}
                onDecision={() => {
                  go("decision");
                  notify("Idea added to the decision comparison");
                }}
                onReact={() =>
                  setIdeas(
                    ideas.map((idea, index) =>
                      index === i ? { ...idea, reactions: idea.reactions + 1 } : idea,
                    ),
                  )
                }
              />
            ))}
          </IdeaColumn>
          <IdeaColumn title="Shared Priorities" count={2} tone="blue" onAdd={() => setAdding(true)}>
            {ideas.slice(2, 4).map((x, i) => (
              <IdeaCard
                key={`${x.title}-${lang}`}
                idea={x}
                index={i + 2}
                preferredLang={lang}
                onComment={() => setCommentIdea(i + 2)}
                onDelete={() => setIdeas(ideas.filter((_, index) => index !== i + 2))}
                onDecision={() => {
                  go("decision");
                  notify("Idea added to the decision comparison");
                }}
                onReact={() =>
                  setIdeas(
                    ideas.map((idea, index) =>
                      index === i + 2 ? { ...idea, reactions: idea.reactions + 1 } : idea,
                    ),
                  )
                }
              />
            ))}
          </IdeaColumn>
          <IdeaColumn
            title="Questions to Explore"
            count={1}
            tone="sand"
            onAdd={() => setAdding(true)}
          >
            <article className="question-card">
              <span>OPEN QUESTION</span>
              <h3>How can both traditions remain distinctive in one product?</h3>
              <p>Added from the team discussion</p>
              <button onClick={() => go("ai")}>
                Explore with AI <Icon name="arrow" size={14} />
              </button>
            </article>
            {ideas.slice(4).map((x, i) => (
              <IdeaCard
                key={`${x.title}-${lang}`}
                idea={x}
                index={i + 4}
                preferredLang={lang}
                onComment={() => setCommentIdea(i + 4)}
                onDelete={() => setIdeas(ideas.filter((_, index) => index !== i + 4))}
                onDecision={() => {
                  go("decision");
                  notify("Idea added to the decision comparison");
                }}
                onReact={() =>
                  setIdeas(
                    ideas.map((idea, index) =>
                      index === i + 4 ? { ...idea, reactions: idea.reactions + 1 } : idea,
                    ),
                  )
                }
              />
            ))}
          </IdeaColumn>
        </div>
      ) : (
        <div className="sealed-responses">
          <div className="sealed-cards">
            {[0, 1, 2].map((member) => (
              <div key={member}>
                <Avatar member={member} />
                <span>
                  <b>Response submitted</b>
                  <small>Hidden until reveal</small>
                </span>
                <Icon name="check" size={15} />
              </div>
            ))}
            <div className="waiting">
              <span className="avatar sky">?</span>
              <span>
                <b>Waiting for one response</b>
                <small>Deadline: May 24 · 6:00 PM</small>
              </span>
              <Icon name="clock" size={15} />
            </div>
          </div>
          <Icon name="vote" size={24} />
          <h3>Individual responses are still private</h3>
          <p>
            Keeping responses hidden at this stage helps each member form an independent
            perspective.
          </p>
        </div>
      )}
      {adding && (
        <div className="modal-backdrop" onMouseDown={() => setAdding(false)}>
          <form
            className="modal idea-modal"
            onMouseDown={(e) => e.stopPropagation()}
            onSubmit={submit}
          >
            <button type="button" className="modal-close" onClick={() => setAdding(false)}>
              <Icon name="x" />
            </button>
            <span className="modal-kicker">INDEPENDENT CONTRIBUTION</span>
            <h2>{revealed ? "Add a response after reveal" : "Add your perspective"}</h2>
            <p>
              {revealed
                ? "Your response will remain welcome and will be labeled Added After Reveal."
                : "Your idea stays private until everyone responds or the deadline is reached. There is no voting at this stage."}
            </p>
            <label>
              Original language
              <select
                value={ideaLanguage}
                onChange={(event) => setIdeaLanguage(event.target.value as Lang)}
              >
                <option value="en">English</option>
                <option value="zh">繁體中文</option>
                <option value="vi">Tiếng Việt</option>
              </select>
            </label>
            <label>
              Idea title
              <input
                autoFocus
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What is your idea?"
              />
            </label>
            <label>
              Description
              <textarea
                required
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Explain your thinking in your preferred language..."
              ></textarea>
            </label>
            <label>
              What matters most to you?
              <input placeholder="e.g. Cultural identity, function, sustainability" />
            </label>
            <label>
              Supporting reference <span>(optional)</span>
              <input placeholder="Paste a source link" />
            </label>
            <div className="modal-actions">
              <button type="button" className="secondary" onClick={() => setAdding(false)}>
                Cancel
              </button>
              <button className="primary">Submit Idea</button>
            </div>
          </form>
        </div>
      )}
      {commentIdea !== null && (
        <CommentModal
          idea={ideas[commentIdea]}
          close={() => setCommentIdea(null)}
          add={() => {
            setIdeas(
              ideas.map((idea, index) =>
                index === commentIdea ? { ...idea, comments: idea.comments + 1 } : idea,
              ),
            );
            setCommentIdea(null);
            notify("Comment added");
          }}
        />
      )}
    </div>
  );
}
function IdeaColumn({
  title,
  count,
  tone,
  children,
  onAdd,
}: {
  title: string;
  count: number;
  tone: string;
  children: ReactNode;
  onAdd: () => void;
}) {
  return (
    <section className="idea-column">
      <div className={`column-title ${tone}`}>
        <span></span>
        <h2>{title}</h2>
        <b>{count}</b>
      </div>
      {children}
      <button className="column-add" onClick={onAdd}>
        <Icon name="plus" size={14} />
        Add a card
      </button>
    </section>
  );
}
function IdeaCard({
  idea,
  index,
  preferredLang,
  onComment,
  onReact,
  onDelete,
  onDecision,
}: {
  idea: Idea;
  index: number;
  preferredLang: Lang;
  onComment: () => void;
  onReact: () => void;
  onDelete: () => void;
  onDecision: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const [displayLanguage, setDisplayLanguage] = useState<Lang>(preferredLang);
  const [showOriginal, setShowOriginal] = useState(false);
  const [retrySuccess, setRetrySuccess] = useState(false);
  const [asking, setAsking] = useState(false);
  const [question, setQuestion] = useState("");
  const [correctionSent, setCorrectionSent] = useState(false);
  const isTranslated = displayLanguage !== idea.originalLanguage;
  const translationFailed =
    idea.translationFailureFor === displayLanguage && !retrySuccess && isTranslated;
  const displayedText = isTranslated ? idea.translations[displayLanguage] || idea.body : idea.body;
  const languageName = (language: Lang) =>
    language === "en" ? "English" : language === "zh" ? "繁體中文" : "Tiếng Việt";
  return (
    <article className="board-card">
      <div className="board-card-top">
        <Avatar member={idea.author} small />
        <span>
          <b>{team[idea.author].name}</b>
          <small>
            Original language: {languageName(idea.originalLanguage)} · 10:{32 + index} AM
          </small>
        </span>
        {isTranslated && !translationFailed && <em>AI Translated</em>}
        <button onClick={() => setMenu(!menu)}>
          <Icon name="more" size={15} />
        </button>
        {menu && (
          <div className="card-menu">
            <button
              onClick={() => {
                onComment();
                setMenu(false);
              }}
            >
              <Icon name="comment" size={13} />
              Add comment
            </button>
            <button
              onClick={() => {
                onReact();
                setMenu(false);
              }}
            >
              <Icon name="star" size={13} />
              Add reaction
            </button>
            <button
              onClick={() => {
                onDecision();
                setMenu(false);
              }}
            >
              <Icon name="vote" size={13} />
              Add to decision options
            </button>
            <button className="danger" onClick={onDelete}>
              <Icon name="x" size={13} />
              Delete idea
            </button>
          </div>
        )}
      </div>
      <h3>{idea.title}</h3>
      {translationFailed ? (
        <div className="translation-failed">
          <Icon name="translate" size={16} />
          <div>
            <b>Translation unavailable</b>
            <p>The original contribution is still available.</p>
          </div>
          <button onClick={() => setRetrySuccess(true)}>
            <Icon name="refresh" size={13} />
            Retry
          </button>
        </div>
      ) : (
        <p>{displayedText}</p>
      )}
      {showOriginal && isTranslated && (
        <div className="idea-original">
          <span>ORIGINAL · {languageName(idea.originalLanguage).toUpperCase()}</span>
          <p>{idea.body}</p>
        </div>
      )}
      <div className="card-tags">
        <span>{idea.tag}</span>
        {idea.late && <span className="late-tag">Added After Reveal</span>}
      </div>
      <div className="source-trace">
        <Icon name="link" size={12} />
        Brainstorming Round 02 · Original contribution
      </div>
      <div className="translation-controls">
        <label>
          Displaying
          <select
            value={displayLanguage}
            onChange={(event) => {
              setDisplayLanguage(event.target.value as Lang);
              setShowOriginal(false);
            }}
          >
            <option value="en">English</option>
            <option value="zh">繁體中文</option>
            <option value="vi">Tiếng Việt</option>
          </select>
        </label>
        {isTranslated && (
          <button onClick={() => setShowOriginal(!showOriginal)}>
            <Icon name="file" size={12} />
            {showOriginal ? "Hide Original" : "View Original"}
          </button>
        )}
        <button onClick={() => setAsking(!asking)}>
          <Icon name="message" size={12} />
          Report or correct translation
        </button>
      </div>
      {correctionSent && (
        <div className="translation-confirmation" role="status">
          <Icon name="check" size={14} />
          Translation feedback sent to the author and project record.
        </div>
      )}
      {asking && (
        <form
          className="translation-question"
          onSubmit={(event) => {
            event.preventDefault();
            if (!question.trim()) return;
            setAsking(false);
            setQuestion("");
          }}
        >
          <span>TRANSLATION REVIEW</span>
          <blockquote>{idea.body}</blockquote>
          <textarea
            autoFocus
            required
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Describe the inaccurate wording or suggest a better translation..."
          ></textarea>
          <div>
            <small>The original contribution will remain unchanged</small>
            <button
              onClick={() => {
                setCorrectionSent(true);
              }}
            >
              Submit correction
            </button>
          </div>
        </form>
      )}
      <div className="card-actions">
        <button onClick={onComment}>
          <Icon name="comment" size={14} />
          {idea.comments}
        </button>
        <button onClick={onReact}>♡ {idea.reactions}</button>
        <button onClick={onComment}>
          <Icon name="message" size={13} />
          Reply
        </button>
        <small>0{index + 1}</small>
      </div>
    </article>
  );
}

function LiveMeeting({
  lang,
  go,
  notify,
}: {
  lang: Lang;
  go: (view: View) => void;
  notify: (text: string) => void;
}) {
  const [active, setActive] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [captionLanguage, setCaptionLanguage] = useState<Lang>(lang);
  const [panel, setPanel] = useState("Transcript");
  const caption =
    captionLanguage === "en"
      ? "I want to preserve the traditional characteristics of weaving."
      : captionLanguage === "zh"
        ? "我希望保留傳統編織工藝的特色。"
        : "Mình muốn giữ lại nét truyền thống của nghề đan lát.";
  return (
    <div>
      <Heading
        eyebrow="CROSS-CULTURAL CRAFT CO-CREATION"
        title={L(lang, "Live Meeting", "即時會議", "Họp trực tiếp")}
        subtitle={L(
          lang,
          "Meet with bilingual captions and keep the discussion connected to your project.",
          "使用雙語字幕進行會議，並將討論內容連結至專案。",
          "Họp với phụ đề đa ngôn ngữ và kết nối nội dung với dự án.",
        )}
        action={
          <button
            className={active ? "meeting-live" : "primary"}
            onClick={() => setActive(!active)}
          >
            <span></span>
            {active ? "Meeting in progress" : "Start meeting"}
          </button>
        }
      />
      <div className="meeting-layout">
        <section className="meeting-stage">
          <div className="video-grid">
            {team.map((person, index) => (
              <div className={`video-tile ${index === 2 ? "speaking" : ""}`} key={person.name}>
                <Avatar member={index} />
                <span>{person.name}</span>
                {index === 2 && <i>Speaking</i>}
              </div>
            ))}
          </div>
          {captionsOn && (
            <div className="live-caption">
              <div>
                <Avatar member={2} small />
                <span>
                  <b>Hong Ngoc</b>
                  <small>ORIGINAL · TIẾNG VIỆT</small>
                </span>
              </div>
              <p>“Mình muốn giữ lại nét truyền thống của nghề đan lát.”</p>
              {captionLanguage !== "vi" && (
                <div className="caption-translation">
                  <span>AI TRANSLATION · {captionLanguage === "en" ? "ENGLISH" : "繁體中文"}</span>
                  <p>{caption}</p>
                </div>
              )}
            </div>
          )}
          <div className="meeting-controls">
            <button className={micOn ? "active" : ""} onClick={() => setMicOn(!micOn)}>
              <Icon name="message" size={16} />
              {micOn ? "Mic on" : "Mic off"}
            </button>
            <button
              className={captionsOn ? "active" : ""}
              onClick={() => setCaptionsOn(!captionsOn)}
            >
              <Icon name="translate" size={16} />
              Captions
            </button>
            <label>
              Display captions
              <select
                value={captionLanguage}
                onChange={(event) => setCaptionLanguage(event.target.value as Lang)}
              >
                <option value="en">English</option>
                <option value="zh">繁體中文</option>
                <option value="vi">Tiếng Việt</option>
              </select>
            </label>
            <button onClick={() => notify("Meeting link copied")}>
              <Icon name="link" size={16} />
              Invite
            </button>
            {active && (
              <button className="end-meeting" onClick={() => setActive(false)}>
                End meeting
              </button>
            )}
          </div>
        </section>
        <aside className="meeting-panel">
          <div className="meeting-panel-tabs">
            <button
              className={panel === "Transcript" ? "active" : ""}
              onClick={() => setPanel("Transcript")}
            >
              Transcript
            </button>
            <button
              className={panel === "AI Notes" ? "active" : ""}
              onClick={() => setPanel("AI Notes")}
            >
              AI Notes
            </button>
          </div>
          {panel === "Transcript" ? (
            <div className="meeting-transcript">
              <div>
                <Avatar member={2} small />
                <p>
                  <b>
                    Hong Ngoc <span>10:32</span>
                  </b>
                  Mình muốn giữ lại nét truyền thống của nghề đan lát.
                  <small>AI · I want to preserve the traditional characteristics of weaving.</small>
                </p>
              </div>
              <div>
                <Avatar member={0} small />
                <p>
                  <b>
                    Chan Hsin Tzu <span>10:34</span>
                  </b>
                  我也希望大甲藺草的編織收邊方式能被看見。
                  <small>
                    AI · I also hope the Dajia rush edge-finishing method remains visible.
                  </small>
                </p>
              </div>
              <div>
                <Avatar member={1} small />
                <p>
                  <b>
                    LAIKO CHIEN <span>10:36</span>
                  </b>
                  Could each material have a distinct functional role?
                  <small>AI · 每種材料是否能有各自明確的功能角色？</small>
                </p>
              </div>
              <button onClick={() => notify("Meeting transcript saved to Workspace")}>
                <Icon name="file" size={14} />
                Save transcript to Workspace
              </button>
            </div>
          ) : (
            <div className="meeting-ai-notes">
              <span>AI-GENERATED · REVIEW REQUIRED</span>
              <h3>Emerging discussion threads</h3>
              <ul>
                <li>Preserve recognizable characteristics of both traditions.</li>
                <li>Give bamboo and rush separate functional roles.</li>
                <li>Ask makers to validate cultural adaptations.</li>
              </ul>
              <button onClick={() => go("ai")}>
                Review in AI Insights <Icon name="arrow" size={14} />
              </button>
              <button onClick={() => go("ideas")}>
                Add as discussion prompt <Icon name="plus" size={14} />
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function AIInsights({
  lang,
  go,
  notify,
}: {
  lang: Lang;
  go: (v: View) => void;
  notify: (s: string) => void;
}) {
  const [support, setSupport] = useState(false);
  const [translated, setTranslated] = useState(false);
  const [response, setResponse] = useState("English");
  const [focus, setFocus] = useState("Common ground");
  const [replying, setReplying] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const contributions = [
    {
      name: "紅玉 Hong Ngoc",
      text: "Mình muốn giữ lại nét truyền thống của nghề đan lát.",
      translations: {
        English: "I want to preserve the traditional characteristics of weaving.",
        繁體中文: "我希望保留傳統編織工藝的特色。",
      },
      language: "Tiếng Việt",
      member: 2,
    },
    {
      name: "詹心慈 Chan Hsin Tzu",
      text: "我認為應該融入台灣大甲藺草的編織技法。",
      translations: {
        English: "I think we should incorporate Taiwanese Dajia rush-weaving techniques.",
        "Tiếng Việt": "Tôi nghĩ chúng ta nên kết hợp kỹ thuật đan cỏ Dajia của Đài Loan.",
      },
      language: "繁中",
      member: 0,
    },
    {
      name: "賴可謙 LAIKO CHIEN",
      text: "I prefer a more functional and contemporary product.",
      translations: {
        繁體中文: "我偏好更具實用性與當代感的產品。",
        "Tiếng Việt": "Tôi thích một sản phẩm có tính ứng dụng và đương đại hơn.",
      },
      language: "EN",
      member: 1,
    },
    {
      name: "黃玲 Hoang Linh",
      text: "Can we combine the traditional techniques with a modern product form?",
      translations: {
        繁體中文: "我們能否將傳統技法與現代產品形式結合？",
        "Tiếng Việt":
          "Chúng ta có thể kết hợp kỹ thuật truyền thống với hình thức sản phẩm hiện đại không?",
      },
      language: "EN",
      member: 3,
    },
  ];
  const insights = [
    ["COMMON GROUND", "All members value the preservation of traditional craftsmanship.", "green"],
    [
      "DIFFERENT PRIORITIES",
      "Members prioritize cultural identity, weaving techniques, and product functionality differently.",
      "blue",
    ],
    [
      "UNRESOLVED QUESTION",
      "How can both cultural traditions remain distinctive in one integrated design?",
      "sand",
    ],
    [
      "DISCUSSION PROMPT",
      "Which design elements should be preserved, adapted, or reinterpreted?",
      "moss",
    ],
  ];
  return (
    <div>
      <Heading
        eyebrow="CROSS-CULTURAL CRAFT CO-CREATION"
        title={L(lang, "AI Collaboration Insights", "AI 協作洞察")}
        subtitle={L(
          lang,
          "Understand your team's perspectives before making a decision.",
          "在做出決策前，理解團隊成員的觀點。",
        )}
        action={
          <div className="ai-controls">
            <label>AI output</label>
            <select value={response} onChange={(e) => setResponse(e.target.value)}>
              <option>English</option>
              <option>繁體中文</option>
              <option>Tiếng Việt</option>
            </select>
            <button className="secondary" onClick={() => notify("Insights refreshed")}>
              <Icon name="refresh" size={15} />
              Refresh
            </button>
          </div>
        }
      />
      <WorkflowPath current="ai" lang={lang} go={go} />
      <div className="simulation-note">
        <Icon name="sparkles" />
        <span>
          <b>AI-generated interpretation · Prototype simulation</b> Review and correct these
          insights before using them. Original comments are always preserved.
        </span>
      </div>
      <div className="ai-capability-bar">
        {[
          ["Common ground", "check"],
          ["Different priorities", "users"],
          ["Unresolved questions", "search"],
        ].map(([label, icon]) => (
          <button
            key={label}
            className={focus === label ? "active" : ""}
            onClick={() => setFocus(label)}
          >
            <Icon name={icon as IconName} size={14} />
            {label}
          </button>
        ))}
      </div>
      <div className="ai-focus-result">
        <span className="ai-orb">
          <Icon name="sparkles" size={16} />
        </span>
        <div>
          <small>SIMULATED AI OUTPUT · {focus.toUpperCase()}</small>
          <p>
            {focus === "Common ground"
              ? "The team wants to protect the identity of both craft traditions while creating a useful contemporary object."
              : focus === "Different priorities"
                  ? "Members differ on whether cultural preservation, material technique, or modern usefulness should lead the concept."
                  : "Who should validate adaptations, and which visual characteristics must remain unchanged?"}
          </p>
        </div>
        <button onClick={() => notify("AI output copied to project notes")}>
          <Icon name="plus" size={14} /> Add to notes
        </button>
      </div>
      <div className="insights-layout">
        <section className="discussion-stream card">
          <div className="panel-title" style={{ paddingInline: "24px" }}>
            <div>
              <h3>Discussion overview</h3>
              <p>4 contributions · Original language preserved</p>
            </div>
          </div>
          {contributions.map((contribution, i) => (
            <article className="contribution" key={contribution.name}>
              <Avatar member={contribution.member} />
              <div>
                <div>
                  <b>{contribution.name}</b>
                  <span>{contribution.language} · Original</span>
                </div>
                <p>{contribution.text}</p>
                {translated && (
                  <small className="translated-line">
                    <Icon name="translate" size={12} />
                    <span>
                      <b>Translated · {response}</b>
                      {response === contribution.language ||
                      (response === "繁體中文" && contribution.language === "繁中")
                        ? contribution.text
                        : (contribution.translations as Partial<Record<string, string>>)[response] ||
                          "Translation unavailable"}
                    </span>
                  </small>
                )}
                <button onClick={() => setReplying(replying === i ? null : i)}>Reply</button>
                {replying === i && (
                  <form
                    className="inline-reply"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (!replyText.trim()) return;
                      setReplyText("");
                      setReplying(null);
                      notify(`Reply added to ${contribution.name}'s comment`);
                    }}
                  >
                    <Avatar member={2} small />
                    <input
                      autoFocus
                      required
                      value={replyText}
                      onChange={(event) => setReplyText(event.target.value)}
                      placeholder="Continue the discussion in English or 繁體中文..."
                    />
                    <button className="primary">Reply</button>
                  </form>
                )}
              </div>
            </article>
          ))}
        </section>
        <aside className="insights-panel">
          <div className="insights-panel-head">
            <span className="ai-orb">
              <Icon name="sparkles" />
            </span>
            <div>
              <small>CO-MIND AI · SIMULATED</small>
              <h3>Collaboration insights</h3>
            </div>
          </div>
          {insights.slice(0, 3).map(([label, text, tone], i) => (
            <article className={`ai-insight-card ${tone}`} key={label}>
              <div>
                <span>{label}</span>
                {i < 3 && (
                  <small>
                    {i === 0 ? "4 comments" : i === 1 ? "3 priorities" : "Needs discussion"}
                  </small>
                )}
              </div>
              <p>
                {translated && response === "繁體中文"
                  ? i === 0
                    ? "所有成員都重視傳統工藝的保存。"
                    : i === 1
                      ? "成員對文化認同、編織技法與產品功能有不同優先順序。"
                      : i === 2
                        ? "如何在整合設計中保留兩種文化傳統的獨特性？"
                        : "哪些設計元素應被保留、調整或重新詮釋？"
                  : translated && response === "Tiếng Việt"
                    ? i === 0
                      ? "Tất cả thành viên đều coi trọng việc bảo tồn nghề thủ công truyền thống."
                      : i === 1
                        ? "Các thành viên có những ưu tiên khác nhau về bản sắc văn hóa, kỹ thuật đan và tính ứng dụng."
                        : i === 2
                          ? "Làm thế nào để thiết kế tích hợp cả hai truyền thống mà không làm mất đi nét riêng?"
                          : "Những yếu tố thiết kế nào nên được giữ lại, điều chỉnh hoặc diễn giải lại?"
                    : text}
              </p>
              <small className="insight-source">
                <Icon name="link" size={11} />
                Source · {i === 0 ? "4 original contributions" : i === 1 ? "3 member priorities" : "2 open discussion threads"}
              </small>
              <button onClick={() => setSupport(true)}>
                View supporting comments <Icon name="chevron" size={13} />
              </button>
            </article>
          ))}
          <div className="insight-actions">
            <button onClick={() => setTranslated(!translated)}>
              <Icon name="translate" />
              {translated ? "Hide translations" : "Translate Summary"}
            </button>
          </div>
          <p className="ai-guardrail">
            <Icon name="vote" size={16} />
            <span>
              AI organizes perspectives. It does not judge who is right or choose a direction.
            </span>
          </p>
          <button className="primary full" onClick={() => go("decision")}>
            Explore Trade-offs <Icon name="arrow" size={15} />
          </button>
        </aside>
      </div>
      {support && (
        <div className="modal-backdrop" onMouseDown={() => setSupport(false)}>
          <div className="modal support-modal" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSupport(false)}>
              <Icon name="x" />
            </button>
            <span className="modal-kicker">SUPPORTING EVIDENCE</span>
            <h2>Original member contributions</h2>
            <p>
              This AI interpretation is supported by the following comments. Translations are
              optional.
            </p>
            {contributions.slice(0, 3).map((contribution) => (
              <div className="support-comment" key={contribution.name}>
                <Avatar member={contribution.member} small />
                <div>
                  <b>{contribution.name}</b>
                  <p>{contribution.text}</p>
                </div>
              </div>
            ))}
            <div className="correction-box">
              <b>Is this summary inaccurate?</b>
              <button
                onClick={() => {
                  setSupport(false);
                  notify("Correction form opened");
                }}
              >
                Suggest a correction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Decision({
  lang,
  go,
  notify,
  recorded,
  setRecorded,
  memberReasons,
  addReason,
}: {
  lang: Lang;
  go: (v: View) => void;
  notify: (s: string) => void;
  recorded: boolean;
  setRecorded: (value: boolean) => void;
  memberReasons: string[];
  addReason: (reason: string) => void;
}) {
  const [selected, setSelected] = useState<number | null>(() => {
    const savedVote = window.localStorage.getItem("co-mind-vote-design-direction-hong-ngoc");
    return savedVote === "0" || savedVote === "1" || savedVote === "2" ? Number(savedVote) : null;
  });
  const [confirm, setConfirm] = useState(false);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [reason, setReason] = useState("");
  const options = [
    {
      letter: "A",
      title: "Vietnamese Craft Inspiration",
      desc: "A bamboo-led concept centered on Vietnamese weaving structures.",
      features: ["Natural bamboo frame", "Diagonal weave rhythm"],
      advantage: "Strong, legible cultural identity",
      compromise: "Limited Taiwanese craft presence",
      tone: "bamboo",
    },
    {
      letter: "B",
      title: "Taiwanese Rush-Weaving Inspiration",
      desc: "A tactile concept led by Dajia rush material and finishing.",
      features: ["Soft rush surface", "Traditional edge binding"],
      advantage: "Clear material authenticity",
      compromise: "Bamboo knowledge becomes secondary",
      tone: "rush",
    },
    {
      letter: "C",
      title: "Integrated Cultural Design",
      desc: "A modular everyday object where each tradition has a distinct role.",
      features: ["Bamboo structure", "Rush-woven touchpoints"],
      advantage: "Represents both team priorities",
      compromise: "Requires careful cultural review",
      tone: "integrated",
    },
  ];
  useEffect(() => {
    if (selected !== null) {
      window.localStorage.setItem(
        "co-mind-vote-design-direction-hong-ngoc",
        String(selected),
      );
    }
  }, [selected]);
  return (
    <div>
      <Heading
        eyebrow="CROSS-CULTURAL CRAFT CO-CREATION"
        title={L(lang, "Group Decision Space", "團隊決策空間")}
        subtitle={L(
          lang,
          "Explore alternatives, understand trade-offs, and decide together.",
          "探索替代方案、理解取捨，並共同做出決策。",
        )}
        action={
          <span className="decision-status">
            <i></i>Discussion open
          </span>
        }
      />
      <WorkflowPath current="decision" lang={lang} go={go} />
      <section className="decision-question">
        <span>DECISION QUESTION</span>
        <h2>Which design direction should our team develop?</h2>
        <div>
          <TeamAvatars />
          <small>All 4 members have shared initial preferences</small>
        </div>
      </section>
      <div className="comparison-heading">
        <h2>Alternative comparison</h2>
        <span>
          Preferences inform discussion; they do not automatically determine the decision.
        </span>
      </div>
      <div className="option-grid craft-options">
        {options.map((o, i) => (
          <article className={`option-card ${selected === i ? "selected" : ""}`} key={o.title}>
            <div className={`concept-thumb ${o.tone}`}>
              <span>OPTION {o.letter}</span>
              <div></div>
            </div>
            <div className="option-top">
              <h2>{o.title}</h2>
              <button
                className={selected === i ? "voted" : ""}
                disabled={selected !== null}
                onClick={() => {
                  if (selected !== null) return;
                  setSelected(i);
                  notify(
                    L(
                      lang,
                      `Vote submitted for Option ${o.letter}.`,
                      `已成功投票給選項 ${o.letter}。`,
                      `Đã gửi phiếu bầu cho Phương án ${o.letter}.`,
                    ),
                  );
                }}
              >
                {selected === i ? (
                  <>
                    <Icon name="check" size={13} />
                    {L(lang, "Voted", "已投票", "Đã bình chọn")}
                  </>
                ) : (
                  L(lang, "Vote", "投票", "Bình chọn")
                )}
              </button>
            </div>
            <p>{o.desc}</p>
            <div className="source-trace decision-source">
              <Icon name="link" size={12} />
              Source · Brainstorming ideas and AI perspective map
            </div>
            <h4>KEY CHARACTERISTICS</h4>
            {o.features.map((x) => (
              <div className="pro" key={x}>
                <Icon name="check" size={14} />
                {x}
              </div>
            ))}
            <h4>POTENTIAL ADVANTAGE</h4>
            <div className="pro">
              <Icon name="plus" size={14} />
              {o.advantage}
            </div>
            <h4>POTENTIAL COMPROMISE</h4>
            <div className="con">− {o.compromise}</div>
            <div className="support">
              <span>
                <Avatar member={i} small />
                <Avatar member={(i + 2) % 4} small />
              </span>
              <b>{i === 2 ? "3 members" : "1 member"} leaning here</b>
            </div>
          </article>
        ))}
      </div>
      {selected !== null && (
        <div className="vote-confirmation" role="status" aria-live="polite">
          <span>
            <Icon name="check" size={16} />
          </span>
          <div>
            <b>{L(lang, "Your vote was submitted", "你的投票已送出", "Phiếu bầu đã được gửi")}</b>
            <p>
              {L(
                lang,
                `Option ${options[selected].letter} · ${options[selected].title}. One vote is allowed per member.`,
                `選項 ${options[selected].letter} · ${options[selected].title}。每位成員只能投一票。`,
                `Phương án ${options[selected].letter} · ${options[selected].title}. Mỗi thành viên chỉ được bỏ một phiếu.`,
              )}
            </p>
          </div>
        </div>
      )}
      <section className="tradeoff-panel">
        <div className="tradeoff-head">
          <span className="ai-orb">
            <Icon name="sparkles" />
          </span>
          <div>
            <span>AI TRADE-OFF ANALYSIS · SIMULATED</span>
            <h2>Comparison, not recommendation</h2>
          </div>
          <button onClick={() => notify("Trade-off analysis refreshed")}>
            <Icon name="refresh" size={15} />
            Refresh
          </button>
        </div>
        <div className="tradeoff-grid">
          <div>
            <small>OPTION A PRIORITIZES</small>
            <b>Cultural clarity</b>
            <p>May compromise balanced representation.</p>
          </div>
          <div>
            <small>OPTION B PRIORITIZES</small>
            <b>Material authenticity</b>
            <p>May reduce bamboo craft visibility.</p>
          </div>
          <div>
            <small>OPTION C PRIORITIZES</small>
            <b>Shared representation</b>
            <p>Needs maker review to avoid superficial fusion.</p>
          </div>
          <div>
            <small>REMAINS UNRESOLVED</small>
            <b>Authorship & cultural review</b>
            <p>Who validates that adaptations are respectful?</p>
          </div>
        </div>
      </section>
      <section className="member-input card">
        <div className="panel-title">
          <div>
            <h3 style={{ paddingLeft: "24px" }}>Member input</h3>
            <p style={{ paddingLeft: "24px" }}>
              {L(lang, "Read the team’s reasons. Cast your vote above.", "閱讀團隊成員的理由，並在上方投票。", "Đọc lý do của nhóm và bỏ phiếu ở trên.")}
            </p>
          </div>
          <button className="secondary" onClick={() => setReasonOpen(!reasonOpen)}>
            <Icon name="plus" size={14} />
            Add a Reason
          </button>
        </div>
        {reasonOpen && (
          <form
            className="reason-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!reason.trim()) return;
              addReason(reason.trim());
              setReason("");
              setReasonOpen(false);
              notify(L(lang, "Reason added", "已新增理由", "Đã thêm lý do"));
            }}
          >
            <Avatar member={2} small />
            <input
              autoFocus
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain your perspective or concern..."
            />
            <button className="primary">Add reason</button>
          </form>
        )}
        {team.map((person, i) => (
          <div className="feedback-row" key={person.name}>
            <Avatar member={i} />
            <div>
              <b>{person.name}</b>
              <p>
                {i === 0
                  ? "Keep the Dajia rush edge binding visibly distinct."
                  : i === 1
                    ? "The integrated direction supports a useful modern form."
                    : i === 2
                      ? "I agree if bamboo remains structural, not decorative."
                      : "Could we test the cultural reading with both maker groups?"}
              </p>
              {i === 2 && memberReasons.map((entry, index) => (
                <p key={index}>{entry}</p>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section className="final-decision card">
        <div>
          <span className="sim-label">FINAL DECISION RECORD</span>
          <h2>Integrated Cultural Design</h2>
          <p>
            Create a modular table lamp using Vietnamese bamboo as the visible structure and Dajia
            rush weaving as a tactile, replaceable light-diffusing surface.
          </p>
          <div className="decision-record-grid">
            <div>
              <small>REASONS</small>
              <p>Balances cultural visibility, everyday function, and material integrity.</p>
            </div>
            <div>
              <small>PERSPECTIVES CONSIDERED</small>
              <p>Identity, technique, function, and respectful integration.</p>
            </div>
            <div>
              <small>WHAT CHANGED</small>
              <p>Materials now have separate roles instead of being blended.</p>
            </div>
            <div>
              <small>REMAINING CONCERN</small>
              <p>Maker review is required before final prototyping.</p>
            </div>
          </div>
        </div>
        <div className="record-box">
          {recorded ? (
            <>
              <span className="recorded">
                <Icon name="check" />
              </span>
              <h3>Decision recorded</h3>
              <p>Confirmed by all four members</p>
              <button className="primary full" onClick={() => go("tasks")}>
                Create Tasks <Icon name="arrow" size={15} />
              </button>
            </>
          ) : (
            <>
              <Icon name="vote" size={28} />
              <h3>Ready to record?</h3>
              <p>The group—not AI—confirms the final direction.</p>
              <button className="primary full" onClick={() => setConfirm(true)}>
                Record Group Decision
              </button>
            </>
          )}
        </div>
      </section>
      {confirm && (
        <div className="modal-backdrop" onMouseDown={() => setConfirm(false)}>
          <div className="modal confirmation-modal" onMouseDown={(e) => e.stopPropagation()}>
            <span className="confirm-icon">
              <Icon name="vote" />
            </span>
            <h2>Confirm group decision</h2>
            <p>
              This will save the selected direction, reasoning, member perspectives, changes, and
              remaining concerns to the project record.
            </p>
            <div className="confirmation-summary">
              <small>SELECTED DIRECTION</small>
              <b>Option C · Integrated Cultural Design</b>
              <span>
                <TeamAvatars />
                All 4 members reviewed
              </span>
            </div>
            <div className="modal-actions">
              <button className="secondary" onClick={() => setConfirm(false)}>
                Continue discussing
              </button>
              <button
                className="primary"
                onClick={() => {
                  setConfirm(false);
                  setRecorded(true);
                  notify("Group decision recorded");
                }}
              >
                Confirm & Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type Task = {
  title: string;
  member: number;
  due: string;
  priority: string;
  status: string;
  source: string;
};
function Tasks({
  lang,
  go,
  notify,
  tasks,
  setTasks,
}: {
  lang: Lang;
  go: (view: View) => void;
  notify: (s: string) => void;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}) {
  const [mode, setMode] = useState("board");
  const [taskOpen, setTaskOpen] = useState(false);
  const [memberFilter, setMemberFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sort, setSort] = useState("Default");
  const [query, setQuery] = useState("");
  const [taskMenu, setTaskMenu] = useState<string | null>(null);
  const visibleTasks = tasks
    .filter((task) => memberFilter === "All" || task.member === Number(memberFilter))
    .filter((task) => statusFilter === "All" || task.status === statusFilter)
    .filter((task) => task.title.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === "Deadline" ? a.due.localeCompare(b.due) : 0));
  const complete = tasks.filter((task) => task.status === "Completed").length;
  const inProgress = tasks.filter((task) => task.status === "In Progress").length;
  const progress = tasks.length ? Math.round((complete / tasks.length) * 100) : 0;
  const move = (title: string) =>
    setTasks(
      tasks.map((task) =>
        task.title === title
          ? { ...task, status: task.status === "To Do" ? "In Progress" : "Completed" }
          : task,
      ),
    );
  const setTaskStatus = (title: string, status: string) =>
    setTasks(tasks.map((task) => (task.title === title ? { ...task, status } : task)));
  const duplicateTask = (task: Task) =>
    setTasks([...tasks, { ...task, title: `${task.title} (copy)` }]);
  const deleteTask = (title: string) => setTasks(tasks.filter((task) => task.title !== title));

  const taskActions = (task: Task) => (
    <>
      <button onClick={() => setTaskMenu(taskMenu === task.title ? null : task.title)}>
        <Icon name="more" size={15} />
      </button>
      {taskMenu === task.title && (
        <div className="card-menu task-menu">
          {task.status !== "Completed" && (
            <button
              onClick={() => {
                move(task.title);
                setTaskMenu(null);
              }}
            >
              <Icon name="arrow" size={13} />
              Move forward
            </button>
          )}
          <button
            onClick={() => {
              duplicateTask(task);
              setTaskMenu(null);
            }}
          >
            <Icon name="file" size={13} />
            Duplicate task
          </button>
          <button
            className="danger"
            onClick={() => {
              deleteTask(task.title);
              setTaskMenu(null);
            }}
          >
            <Icon name="x" size={13} />
            Delete task
          </button>
        </div>
      )}
    </>
  );

  return (
    <div className="tasks-page">
      <Heading
        eyebrow="CROSS-CULTURAL CRAFT CO-CREATION"
        title={L(lang, "Tasks & Progress", "任務與進度")}
        subtitle={L(
          lang,
          "Turn your team's decisions into meaningful progress.",
          "將團隊決策轉化為有意義的進展。",
        )}
        action={
          <div className="heading-actions">
            <TeamAvatars />
            <button
              className="secondary"
              onClick={() =>
                notify(
                  L(
                    lang,
                    "Outcome report generated from decisions, tasks, and progress",
                    "已根據決策、任務與進度產生成果報告",
                    "Đã tạo báo cáo kết quả từ quyết định, nhiệm vụ và tiến độ",
                  ),
                )
              }
            >
              <Icon name="file" size={15} />
              {L(lang, "Generate Report", "產生報告", "Tạo báo cáo")}
            </button>
            <button className="primary" onClick={() => setTaskOpen(true)}>
              <Icon name="plus" size={16} />
              {L(lang, "Add Task", "新增任務")}
            </button>
          </div>
        }
      />
      <WorkflowPath current="tasks" lang={lang} go={go} />

      <section className="task-progress-hero">
        <div className="progress-primary">
          <span className="progress-icon">
            <Icon name="check" />
          </span>
          <div>
            <span>PROJECT PROGRESS</span>
            <h2>{progress}% complete</h2>
            <p>
              {complete} of {tasks.length} tasks completed · {inProgress} currently in progress
            </p>
          </div>
        </div>
        <div className="progress-track">
          <i style={{ width: `${progress}%` }}></i>
        </div>
        <div className="progress-stat">
          <span>
            <Icon name="file" size={15} />
            Total tasks
          </span>
          <b>{tasks.length}</b>
        </div>
        <div className="progress-stat">
          <span>
            <Icon name="clock" size={15} />
            In progress
          </span>
          <b>{inProgress}</b>
        </div>
        <div className="progress-stat">
          <span>
            <Icon name="calendar" size={15} />
            Next deadline
          </span>
          <b>May 24</b>
        </div>
        <div className="progress-stat">
          <span>
            <Icon name="users" size={15} />
            Assigned
          </span>
          <b>4 / 4</b>
        </div>
      </section>

      <section className="decision-task-link">
        <span>
          <Icon name="vote" />
        </span>
        <div>
          <small>WORK GENERATED FROM A GROUP DECISION</small>
          <h3>Integrated Cultural Design</h3>
          <p>
            Two linked tasks preserve the decision rationale, perspectives considered, and remaining
            concerns.
          </p>
        </div>
        <div className="decision-task-meta">
          <TeamAvatars />
          <b>2 linked tasks</b>
        </div>
        <button onClick={() => go("decision")}>
          View decision <Icon name="arrow" size={14} />
        </button>
      </section>

      <div className="task-command-bar">
        <div className="task-search">
          <Icon name="search" size={14} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={L(lang, "Search tasks...", "搜尋任務...")}
          />
        </div>
        <div className="task-filters">
          <select value={memberFilter} onChange={(event) => setMemberFilter(event.target.value)}>
            <option value="All">All members</option>
            {team.map((person, index) => (
              <option value={index} key={person.name}>
                {person.name}
              </option>
            ))}
          </select>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All statuses</option>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option>Default</option>
            <option>Deadline</option>
          </select>
        </div>
        <span className="filter-result">{visibleTasks.length} tasks</span>
        <div className="view-toggle">
          <button className={mode === "board" ? "active" : ""} onClick={() => setMode("board")}>
            <Icon name="board" size={15} />
            Board
          </button>
          <button className={mode === "list" ? "active" : ""} onClick={() => setMode("list")}>
            <Icon name="list" size={15} />
            List
          </button>
        </div>
      </div>

      {mode === "board" ? (
        <div className="kanban regenerated-board">
          {["To Do", "In Progress", "Completed"].map((status) => (
            <section className="kanban-column" key={status}>
              <div className="kanban-title">
                <span className={status.replace(" ", "-").toLowerCase()}></span>
                <h2>{status}</h2>
                <b>{visibleTasks.filter((task) => task.status === status).length}</b>
                <button onClick={() => setTaskOpen(true)}>
                  <Icon name="plus" size={14} />
                </button>
              </div>
              {visibleTasks
                .filter((task) => task.status === status)
                .map((task) => (
                  <article
                    className={`task-card ${task.status === "Completed" ? "is-complete" : ""}`}
                    key={task.title}
                  >
                    <div>
                      <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority}
                      </span>
                      {taskActions(task)}
                    </div>
                    <h3>{task.title}</h3>
                    <p>
                      <Icon name="link" size={13} />
                      {task.source}
                    </p>
                    <div className="task-card-footer">
                      <span className="task-assignee">
                        <Avatar member={task.member} small />
                        {team[task.member].name.split(" ")[0]}
                      </span>
                      <span>
                        <Icon name="calendar" size={13} />
                        {task.due}
                      </span>
                      {status !== "Completed" && (
                        <button onClick={() => move(task.title)} title="Move forward">
                          <Icon name="arrow" size={14} />
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              {visibleTasks.filter((task) => task.status === status).length === 0 && (
                <div className="empty-column">
                  <Icon name="check" size={18} />
                  <p>No tasks here</p>
                </div>
              )}
              <button className="column-add" onClick={() => setTaskOpen(true)}>
                <Icon name="plus" size={14} />
                Add task
              </button>
            </section>
          ))}
        </div>
      ) : (
        <div className="task-list-table">
          <div className="task-list-header">
            <span></span>
            <span>Task</span>
            <span>Assignee</span>
            <span>Due date</span>
            <span>Priority</span>
            <span>Status</span>
            <span></span>
          </div>
          {visibleTasks.map((task) => (
            <div className="task-list-row" key={task.title}>
              <button
                className={`list-check ${task.status === "Completed" ? "checked" : ""}`}
                onClick={() =>
                  setTaskStatus(task.title, task.status === "Completed" ? "To Do" : "Completed")
                }
              >
                {task.status === "Completed" && <Icon name="check" size={12} />}
              </button>
              <div>
                <b>{task.title}</b>
                <small>
                  <Icon name="link" size={11} />
                  {task.source}
                </small>
              </div>
              <span>
                <Avatar member={task.member} small />
                {team[task.member].name}
              </span>
              <span>
                <Icon name="calendar" size={13} />
                {task.due}
              </span>
              <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
              <select
                value={task.status}
                onChange={(event) => setTaskStatus(task.title, event.target.value)}
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <div className="list-actions">{taskActions(task)}</div>
            </div>
          ))}
          {visibleTasks.length === 0 && (
            <div className="empty-list">
              <Icon name="search" />
              <h3>No tasks found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
          <button className="list-add-task" onClick={() => setTaskOpen(true)}>
            <Icon name="plus" size={14} />
            Add a task
          </button>
        </div>
      )}
      {taskOpen && (
        <TaskModal
          close={() => setTaskOpen(false)}
          add={(task) => {
            setTasks([...tasks, task]);
            setTaskOpen(false);
            notify("Task created and assigned");
          }}
        />
      )}
    </div>
  );
}

function ProjectModal({
  lang,
  close,
  create,
}: {
  lang: Lang;
  close: () => void;
  create: (name: string) => void;
}) {
  const [name, setName] = useState("");
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <form
        className="modal"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          create(name);
        }}
      >
        <button type="button" className="modal-close" onClick={close}>
          <Icon name="x" />
        </button>
        <span className="project-icon large">N</span>
        <h2>{L(lang, "Create a new project", "建立新專案")}</h2>
        <p>
          {L(
            lang,
            "Give your team a shared space to research, discuss, and decide.",
            "為團隊建立研究、討論與決策的共享空間。",
          )}
        </p>
        <label>
          {L(lang, "Project name", "專案名稱")}
          <input
            required
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Cross-Cultural Design Project"
          />
        </label>
        <label>
          {L(lang, "Project type", "專案類型")}
          <select>
            <option>University group project</option>
            <option>Research project</option>
            <option>Design project</option>
          </select>
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            {L(lang, "Cancel", "取消")}
          </button>
          <button className="primary">
            {L(lang, "Create project", "建立專案")} <Icon name="arrow" size={15} />
          </button>
        </div>
      </form>
    </div>
  );
}

function InviteModal({
  lang,
  close,
  invite,
}: {
  lang: Lang;
  close: () => void;
  invite: (email: string) => void;
}) {
  const [email, setEmail] = useState("");
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <form
        className="modal"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          invite(email);
        }}
      >
        <button type="button" className="modal-close" onClick={close}>
          <Icon name="x" />
        </button>
        <span className="project-icon large">
          <Icon name="users" size={18} />
        </span>
        <h2>{L(lang, "Invite a team member", "邀請團隊成員")}</h2>
        <p>
          {L(
            lang,
            "Invite someone to contribute in their preferred language.",
            "邀請成員使用偏好的語言參與協作。",
          )}
        </p>
        <label>
          Email address
          <input
            required
            type="email"
            autoFocus
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@university.edu"
          />
        </label>
        <label>
          Permission
          <select>
            <option>Can edit</option>
            <option>Can comment</option>
            <option>Can view</option>
          </select>
        </label>
        <label>
          Preferred interface language
          <select>
            <option>English</option>
            <option>繁體中文</option>
          </select>
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Cancel
          </button>
          <button className="primary">Send invitation</button>
        </div>
      </form>
    </div>
  );
}

function RecordModal({
  lang,
  close,
  add,
}: {
  lang: Lang;
  close: () => void;
  add: (record: Omit<WorkspaceRecord, "id">) => void;
}) {
  const [type, setType] = useState<WorkspaceRecord["type"]>("Note");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [due, setDue] = useState("");
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <form
        className="modal"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          add({ type, title, detail, due });
        }}
      >
        <button type="button" className="modal-close" onClick={close}>
          <Icon name="x" />
        </button>
        <span className="project-icon large">
          <Icon name="file" size={18} />
        </span>
        <h2>{L(lang, "Add to the shared workspace", "新增至共享工作空間")}</h2>
        <p>
          {L(
            lang,
            "Create a page, research reference, shared note, meeting record, or comment.",
            "建立頁面、研究資料、共享筆記、會議紀錄或留言。",
          )}
        </p>
        <label>
          Record type
          <select
            value={type}
            onChange={(event) => setType(event.target.value as WorkspaceRecord["type"])}
          >
            <option>Page</option>
            <option>Reference</option>
            <option>Note</option>
            <option>Meeting</option>
            <option>Comment</option>
          </select>
        </label>
        <label>
          Title
          <input
            required
            autoFocus
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Record title"
          />
        </label>
        <label>
          Details
          <textarea
            required
            value={detail}
            onChange={(event) => setDetail(event.target.value)}
            placeholder="Add context, notes, or a source URL..."
          />
        </label>
        <label>
          Deadline or meeting date <span>(optional)</span>
          <input type="date" value={due} onChange={(event) => setDue(event.target.value)} />
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Cancel
          </button>
          <button className="primary">Add to workspace</button>
        </div>
      </form>
    </div>
  );
}

function CommentModal({ idea, close, add }: { idea: Idea; close: () => void; add: () => void }) {
  const [comment, setComment] = useState("");
  const [showTranslation, setShowTranslation] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState<Lang>(
    idea.originalLanguage === "en" ? "zh" : "en",
  );
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <form
        className="modal comment-modal"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
      >
        <button type="button" className="modal-close" onClick={close}>
          <Icon name="x" />
        </button>
        <span className="modal-kicker">IDEA DISCUSSION</span>
        <h2>{idea.title}</h2>
        <p>Comments preserve their original language. Optional translations appear separately.</p>
        <div className="existing-comment">
          <Avatar member={idea.author} small />
          <p>
            <b>{team[idea.author].name}</b>
            <br />
            {idea.body}
          </p>
        </div>
        <button
          type="button"
          className="comment-translate"
          onClick={() => setShowTranslation(!showTranslation)}
        >
          <Icon name="translate" size={14} />
          {showTranslation ? "Hide translation" : "Show translation"}
        </button>
        <select
          className="comment-language-select"
          value={targetLanguage}
          onChange={(event) => {
            setTargetLanguage(event.target.value as Lang);
            setShowTranslation(true);
          }}
        >
          <option value="en">English</option>
          <option value="zh">繁體中文</option>
          <option value="vi">Tiếng Việt</option>
        </select>
        {showTranslation && (
          <div className="comment-translation">
            <span>
              TRANSLATED ·{" "}
              {targetLanguage === "en"
                ? "ENGLISH"
                : targetLanguage === "zh"
                  ? "繁體中文"
                  : "TIẾNG VIỆT"}
            </span>
            <p>
              {targetLanguage === idea.originalLanguage
                ? idea.body
                : idea.translations[targetLanguage] || "Translation unavailable"}
            </p>
            <small>Original contribution remains visible above</small>
          </div>
        )}
        <label>
          Add a comment
          <textarea
            required
            autoFocus
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Respond in English or 繁體中文..."
          />
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Cancel
          </button>
          <button className="primary">Post comment</button>
        </div>
      </form>
    </div>
  );
}

function TaskModal({ close, add }: { close: () => void; add: (task: Task) => void }) {
  const [title, setTitle] = useState("");
  const [member, setMember] = useState("0");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("To Do");
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <form
        className="modal"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          add({
            title,
            member: Number(member),
            due: due || "No date",
            priority,
            status,
            source: "Manually created task",
          });
        }}
      >
        <button type="button" className="modal-close" onClick={close}>
          <Icon name="x" />
        </button>
        <span className="project-icon large">
          <Icon name="check" size={18} />
        </span>
        <h2>Create a task</h2>
        <p>Assign clear responsibility and connect work to a deadline.</p>
        <label>
          Task title
          <input
            required
            autoFocus
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to be done?"
          />
        </label>
        <div className="form-grid">
          <label>
            Assignee
            <select value={member} onChange={(event) => setMember(event.target.value)}>
              {team.map((person, index) => (
                <option value={index} key={person.name}>
                  {person.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Due date
            <input type="date" value={due} onChange={(event) => setDue(event.target.value)} />
          </label>
        </div>
        <div className="form-grid">
          <label>
            Priority
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
          <label>
            Status
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={close}>
            Cancel
          </button>
          <button className="primary">Create task</button>
        </div>
      </form>
    </div>
  );
}

function SettingsModal({
  lang,
  setLanguage,
  close,
  notify,
}: {
  lang: Lang;
  setLanguage: (language: Lang) => void;
  close: () => void;
  notify: (text: string) => void;
}) {
  const [translations, setTranslations] = useState(true);
  const [originals, setOriginals] = useState(true);
  const [notifications, setNotifications] = useState(true);
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="modal settings-modal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={close}>
          <Icon name="x" />
        </button>
        <span className="modal-kicker">MY PREFERENCES</span>
        <h2>{L(lang, "Settings", "設定")}</h2>
        <p>
          These preferences apply only to your account and do not change other members’ experience.
        </p>
        <div className="setting-row">
          <div>
            <b>Interface language</b>
            <small>Menus, buttons, and navigation</small>
          </div>
          <select value={lang} onChange={(event) => setLanguage(event.target.value as Lang)}>
            <option value="en">English</option>
            <option value="zh">繁體中文</option>
            <option value="vi">Tiếng Việt</option>
          </select>
        </div>
        <div className="setting-row">
          <div>
            <b>AI response language</b>
            <small>Independent from the interface language</small>
          </div>
          <select>
            <option>English</option>
            <option>繁體中文</option>
            <option>Tiếng Việt</option>
          </select>
        </div>
        <div className="setting-row">
          <div>
            <b>Show optional translations</b>
            <small>Display translations beside original text</small>
          </div>
          <button
            className={`switch ${translations ? "on" : ""}`}
            onClick={() => setTranslations(!translations)}
          >
            <i></i>
          </button>
        </div>
        <div className="setting-row">
          <div>
            <b>Always preserve original</b>
            <small>Never replace a member’s original contribution</small>
          </div>
          <button
            className={`switch ${originals ? "on" : ""}`}
            onClick={() => setOriginals(!originals)}
          >
            <i></i>
          </button>
        </div>
        <div className="setting-row">
          <div>
            <b>Activity notifications</b>
            <small>Decisions, comments, mentions, and deadlines</small>
          </div>
          <button
            className={`switch ${notifications ? "on" : ""}`}
            onClick={() => setNotifications(!notifications)}
          >
            <i></i>
          </button>
        </div>
        <div className="modal-actions">
          <button className="secondary" onClick={close}>
            Cancel
          </button>
          <button
            className="primary"
            onClick={() => {
              close();
              notify("Preferences saved");
            }}
          >
            Save preferences
          </button>
        </div>
      </div>
    </div>
  );
}

export default CoMindApp;
