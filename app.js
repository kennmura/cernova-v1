const app = document.getElementById("app");

// Public navigation. Add or reorder items here to change the product shell.
const navItems = [
  ["For Students", "/students"],
  ["For Professionals", "/professionals"],
  ["Coffee Chats", "/chats"],
  ["Q-Scores", "/q-score"],
  ["About", "/about"]
];

const dashboardLinks = {
  // Dashboard sidebars are role-specific, but all use the same shell and visual system.
  student: [
    ["Dashboard", "/student/dashboard"],
    ["Profile", "/student/profile"],
    ["Q-Scores", "/student/q-scores"],
    ["Reliability", "/student/reliability"],
    ["Applications", "/student/applications"],
    ["Coffee Chats", "/chats"]
  ],
  pro: [
    ["Dashboard", "/pro/dashboard"],
    ["Create Chat", "/pro/chats/new"],
    ["Applicants", "/pro/chats/asset-management/applicants"],
    ["Watchlist", "/pro/watchlist"],
    ["Referrals", "/pro/referrals"],
    ["Private Notes", "/pro/notes"]
  ],
  admin: [
    ["Dashboard", "/admin"],
    ["Verifications", "/admin/verifications"],
    ["Reports", "/admin/reports"],
    ["Domains", "/admin/domains"],
    ["Metrics", "/admin/metrics"]
  ]
};

const students = [
  // Demo student data comes directly from the specs and powers profiles, applicant review, search, and watchlists.
  {
    id: "kenshin-m",
    name: "Kenshin M.",
    initials: "KM",
    path: "Asset Management / Quant Finance",
    reliability: 98,
    qScore: 84,
    qLabel: "Investment Banking",
    tier: "Interview Ready",
    gpa: "Verified GPA",
    coursework: "Verified Coursework",
    project: "Volatility Forecasting & Risk Modeling",
    certification: "Bloomberg Market Concepts",
    badges: ["Student-Athlete", "Leadership", "Verified"]
  },
  {
    id: "maya-r",
    name: "Maya R.",
    initials: "MR",
    path: "Investment Banking",
    reliability: 96,
    qScore: 79,
    qLabel: "IB",
    tier: "Strong",
    gpa: "Verified GPA",
    coursework: "Accounting, Valuation",
    project: "DCF Model for Specialty Retail",
    certification: "Wall Street Prep",
    badges: ["Verified", "Project Reviewed"]
  },
  {
    id: "daniel-k",
    name: "Daniel K.",
    initials: "DK",
    path: "Wealth Management",
    reliability: 100,
    qScore: 82,
    qLabel: "WM",
    tier: "Interview Ready",
    gpa: "Verified GPA",
    coursework: "Portfolio Theory",
    project: "Client Portfolio Review",
    certification: "Excel Financial Modeling",
    badges: ["Verified", "Community Builder"]
  },
  {
    id: "aisha-t",
    name: "Aisha T.",
    initials: "AT",
    path: "Quant Finance",
    reliability: 94,
    qScore: 88,
    qLabel: "Quant",
    tier: "Exceptional",
    gpa: "Verified GPA",
    coursework: "Statistics, Python",
    project: "Time Series Volatility Model",
    certification: "Python for Finance",
    badges: ["Verified", "Technical Depth"]
  }
];

const professionals = [
  // Demo professional supply for the first Boston finance launch.
  {
    id: "sarah-m",
    name: "Sarah M.",
    title: "Portfolio Analyst",
    company: "Boston Asset Management Firm",
    focus: "Asset Management",
    followups: "Yes",
    referrals: "Sometimes"
  },
  {
    id: "michael-r",
    name: "Michael R.",
    title: "Investment Banking Associate",
    company: "Boutique Investment Bank",
    focus: "Investment Banking",
    followups: "Yes",
    referrals: "Yes"
  },
  {
    id: "priya-s",
    name: "Priya S.",
    title: "Private Equity Vice President",
    company: "Lower Middle Market PE Fund",
    focus: "Private Equity",
    followups: "Selectively",
    referrals: "Yes"
  },
  {
    id: "james-t",
    name: "James T.",
    title: "Municipal Bond Analyst",
    company: "Public Finance Advisory Firm",
    focus: "Fixed Income",
    followups: "Yes",
    referrals: "No"
  }
];

const chats = [
  // Coffee chats are the north-star behavior, so cards and details reuse this structured object.
  {
    id: "asset-management",
    title: "Asset Management Coffee Chat",
    host: professionals[0],
    format: "Small Group",
    date: "Thu, June 12",
    time: "4:30 PM",
    duration: "30 min",
    category: "Asset Management",
    qScore: "Asset Management",
    spots: "2 of 5 spots remaining",
    applicants: 14,
    location: "Hidden until accepted",
    selection: "Handpick",
    prep: "Bring one stock or fund question and one example of investment writing.",
    followup: "Follow-ups possible"
  },
  {
    id: "pe-deal-review",
    title: "Private Equity Deal Review",
    host: professionals[2],
    format: "Small Group",
    date: "Wed, June 11",
    time: "3:30 PM",
    duration: "30 min",
    category: "Private Equity",
    qScore: "Private Equity",
    spots: "3 of 6 spots remaining",
    applicants: 11,
    location: "Hidden until accepted",
    selection: "Handpick",
    prep: "Review one business model and prepare a question about deal screening.",
    followup: "Selective follow-ups possible"
  },
  {
    id: "boutique-ib",
    title: "Breaking Into Boutique Investment Banking",
    host: professionals[1],
    format: "1-on-1",
    date: "Fri, June 13",
    time: "10:00 AM",
    duration: "25 min",
    category: "Investment Banking",
    qScore: "Investment Banking",
    spots: "2 spots",
    applicants: 22,
    location: "Hidden until accepted",
    selection: "Handpick",
    prep: "Prepare a 60-second story and one technical area you are improving.",
    followup: "Referral possible"
  },
  {
    id: "quant-office-hours",
    title: "Quant Finance Office Hours",
    host: { name: "Avery L.", title: "Quant Researcher", company: "Systematic Strategies Desk" },
    format: "Virtual",
    date: "Mon, June 16",
    time: "5:00 PM",
    duration: "45 min",
    category: "Quant Finance",
    qScore: "Quant Finance",
    spots: "Unlimited",
    applicants: 31,
    location: "Link revealed before event",
    selection: "First come",
    prep: "Review probability, Python data work, and one market intuition question.",
    followup: "Follow-ups selectively"
  },
  {
    id: "muni-bonds",
    title: "Municipal Bonds and Public Finance",
    host: professionals[3],
    format: "Small Group",
    date: "Fri, June 13",
    time: "2:00 PM",
    duration: "35 min",
    category: "Fixed Income",
    qScore: "Wealth Management / Fixed Income",
    spots: "6 spots",
    applicants: 9,
    location: "Public location",
    selection: "Handpick",
    prep: "Read one recent municipal bond headline and bring a public finance question.",
    followup: "Advice follow-ups possible"
  }
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function currentPath() {
  return window.location.pathname;
}

function link(label, href, className = "") {
  const active = href === currentPath() || (href !== "/" && currentPath().startsWith(href));
  return `<a class="${className} ${active ? "active" : ""}" href="${href}" data-link>${label}</a>`;
}

function sectionHeader(title) {
  return `<div class="section-header">${title}</div>`;
}

function scoreBadge(label, score, tier) {
  return `
    <div class="score-badge">
      <div class="score-label">${label}</div>
      <div class="score-number">${score}</div>
      <div class="score-tier">${tier}</div>
    </div>
  `;
}

function labels(items) {
  return `<div class="meta-row">${items.map((item) => `<span class="label">${item}</span>`).join("")}</div>`;
}

function publicShell(content) {
  // Modern public shell: sticky product nav, rounded CTA, no client-side aggregate stats.
  return `
    <header class="top-nav">
      <div class="top-nav-inner">
        <a class="brand-lockup" href="/" data-link>
          <span class="brand-mark">C</span>
          <span class="brand-text">Cernova</span>
        </a>
        <nav class="primary-nav">${navItems.map(([label, href]) => link(label, href)).join("")}</nav>
        <div class="utility-links">
          ${link("Sign In", "/student/dashboard")}
          <a class="button primary" href="/onboarding/student" data-link>Join Now</a>
        </div>
      </div>
    </header>
    <main class="page-container">${content}</main>
    ${notificationButton()}
    <footer class="footer">
      <div class="footer-inner">
        <span>Cernova</span>
        <span>Credibility-first discovery for ambitious students and professionals.</span>
      </div>
    </footer>
  `;
}

function dashboardShell(role, title, subtitle, content, actions = "") {
  // Product shell: one workspace component for student, professional, and admin surfaces.
  const links = dashboardLinks[role] || dashboardLinks.student;
  return `
    <div class="dashboard-shell">
      <aside class="sidebar">
        <a href="/" data-link class="sidebar-brand">
          <span class="brand-mark">C</span>
          <span class="brand-text">Cernova</span>
        </a>
        <nav class="side-nav">${links.map(([label, href]) => link(label, href)).join("")}</nav>
      </aside>
      <main class="workspace">
        <div class="dashboard-topbar">
          <input class="command-input" aria-label="Search" value="Search chats, students, referrals..." />
          <div class="actions">
            <a class="button" href="/student/profile" data-link>Profile</a>
          </div>
        </div>
        <div class="workspace-header">
          <div>
            <p class="eyebrow">${role === "admin" ? "Platform Operations" : role === "pro" ? "Professional Workspace" : "Student Workspace"}</p>
            <h2>${title}</h2>
            <p class="deck">${subtitle}</p>
          </div>
          <div class="actions">${actions}</div>
        </div>
        ${content}
        ${notificationButton()}
      </main>
    </div>
  `;
}

function notificationButton() {
  // Floating notification entry point; keeps alerts accessible without making them top-page navigation.
  return `<a class="notification-fab" href="/notifications" data-link aria-label="Open notifications"><span>!</span></a>`;
}

function chatCard(chat) {
  // Shared marketplace card used on the homepage, chat feed, and create-chat preview.
  return `
    <article class="chat-card">
      <div>
        <p class="eyebrow">${chat.category}</p>
        <h3>${chat.title}</h3>
        <p class="meta">Hosted by ${chat.host.name}, ${chat.host.title}, ${chat.host.company}</p>
        ${labels([chat.format, chat.date, chat.time, chat.location, `Suggested Q-Score: ${chat.qScore}`])}
        <p>${chat.prep}</p>
      </div>
      <div>
        ${scoreBadge("Applicants", chat.applicants, chat.spots)}
        <div style="height: 10px"></div>
        <a class="button primary" href="/chats/${chat.id}" data-link>View Chat</a>
      </div>
    </article>
  `;
}

function studentCard(student) {
  return `
    <article class="student-card">
      <div class="profile-header">
        <div class="avatar">${student.initials}</div>
        <div>
          <h3>${student.name}</h3>
          <p class="meta">${student.path}</p>
        </div>
      </div>
      <div class="meta-row">
        ${scoreBadge("Q-Score", student.qScore, student.tier)}
        ${scoreBadge("Reliability", student.reliability, "Trusted")}
      </div>
      ${labels([student.gpa, student.coursework, ...student.badges])}
      <p><strong>Top project:</strong> ${student.project}</p>
      <p><strong>Certification:</strong> ${student.certification}</p>
      <a class="button" href="/students/${student.id}" data-link>Open Profile</a>
    </article>
  `;
}

function homePage() {
  // Homepage is intentionally direct: recent coffee chat posts first, no slogan-style hero copy.
  return publicShell(`
    <section class="home-grid">
      <div>
        <div class="section-header">
          <p class="eyebrow">Recent posts</p>
          <h2>Recent coffee chat posts</h2>
        </div>
        <div class="chat-list">${chats.slice(0, 5).map(chatCard).join("")}</div>
      </div>
      <aside class="hero-panel home-actions">
        <div class="brand-lockup">
          <span class="brand-mark">C</span>
          <span class="brand-text">Cernova</span>
        </div>
        <div class="button-row">
          <a class="button primary" href="/onboarding/student" data-link>Join as Student</a>
          <a class="button founder" href="/founding-professionals" data-link>Become a Founding Professional</a>
        </div>
        <div class="section">
          ${studentCard(students[0])}
        </div>
      </aside>
    </section>
    <section class="section grid-2">
      <div class="panel">
        <p class="eyebrow">For students</p>
        <h2>Turn preparation into a profile professionals can trust.</h2>
        <p>Show verified coursework, projects, certifications, reliability, and career-specific readiness without depending on school prestige first.</p>
        <a class="button primary" href="/students" data-link>Create student profile</a>
      </div>
      <div class="panel">
        <p class="eyebrow">For professionals</p>
        <h2>Host focused chats and discover prepared talent.</h2>
        <p>Review applicants, save students to a watchlist, write private notes, and create warm referrals when someone stands out.</p>
        <a class="button" href="/professionals" data-link>Explore professional tools</a>
      </div>
    </section>
  `);
}

function editorialPage(kind) {
  const pages = {
    "/about": ["About Cernova", "A credibility-first talent discovery platform for overlooked Boston students.", "Cernova starts with finance, economics, and business students in Boston. It combines verified profiles, Q-Scores, coffee chats, Talent Watchlists, and professional referrals into one serious access layer."],
    "/students": ["For Students", "Build a verified credibility profile and compete on substance first.", "Students can verify GPA and coursework, add projects and certifications, take career-path Q-Scores, apply to chats, check in, receive feedback, and build a reliability history."],
    "/professionals": ["For Professionals", "Meet prepared students without sorting first by school prestige.", "Professionals host coffee chats, review school-blind applicants, save promising students, write private notes, create follow-up chats, and refer students to trusted peers."],
    "/founding-professionals": ["Founding Professionals", "The first ask is small: host one 30-minute coffee chat.", "Cernova is recruiting 50 Boston finance professionals to create the first supply base for overlooked students. The product works when credible professionals post real access."],
    "/q-score": ["Q-Scores", "Career-path readiness signals that reward preparation and improvement.", "Q-Scores can cover investment banking, asset management, private equity, quant finance, wealth management, corporate finance, and sales and trading. The tier is more prominent than the raw number."],
    "/credibility": ["Credibility", "School-blind discovery makes verified substance the first screen.", "Professionals see reliability, Q-Scores, verified GPA, coursework, projects, certifications, badges, and fit before school is revealed after the coffee chat."]
  };
  const [title, deck, body] = pages[kind] || pages["/about"];
  return publicShell(`
    <section class="hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">Cernova Briefing</p>
        <h1>${title}</h1>
        <p class="deck">${deck}</p>
        <p>${body}</p>
        <div class="button-row">
          <a class="button primary" href="/chats" data-link>Browse Chats</a>
          <a class="button" href="/student/dashboard" data-link>View Demo Dashboard</a>
        </div>
      </div>
      <aside class="hero-panel">
        <p class="eyebrow">Credibility preview</p>
        ${studentCard(students[0])}
      </aside>
    </section>
    <section class="section">
      <div class="section-header">
        <p class="eyebrow">System pillars</p>
        <h2>Modern workflows around verified signals.</h2>
      </div>
      <div class="feature-grid">
        <div class="panel"><h3>Verified Profile</h3><p>Academic, project, certification, and involvement signals.</p></div>
        <div class="panel"><h3>School-Blind Review</h3><p>Evaluation starts with substance, readiness, and reliability.</p></div>
        <div class="panel"><h3>Professional Referrals</h3><p>Warm introductions move strong students beyond one chat.</p></div>
      </div>
    </section>
  `);
}

function chatsPage() {
  return publicShell(`
    <div class="layout-with-filters">
      <aside class="rail">
        ${sectionHeader("Filters")}
        ${["Career Path", "Industry", "Format", "Date", "Q-Score Category", "Selection Mode"].map((field) => `
          <label class="filter-group"><span class="field-label">${field}</span><select><option>All</option><option>Asset Management</option><option>Investment Banking</option></select></label>
        `).join("")}
      </aside>
      <section>
        ${sectionHeader("Coffee Chat Feed")}
        <div class="chat-list">${chats.map(chatCard).join("")}</div>
      </section>
      <aside class="rail">
        ${sectionHeader("Application Guidance")}
        <p>Keep the 300-character pitch specific. Reference your Q-Score, one relevant project, and one concrete question.</p>
        ${labels(["Reliability Matters", "School Hidden", "Location Protected"])}
      </aside>
    </div>
  `);
}

function chatDetail(id) {
  const chat = chats.find((item) => item.id === id) || chats[0];
  return publicShell(`
    <section class="hero-panel">
      <p class="eyebrow">${chat.category}</p>
      <h1>${chat.title}</h1>
      <p class="deck">Hosted by ${chat.host.name}, ${chat.host.title}, ${chat.host.company}</p>
      ${labels([chat.format, chat.date, chat.time, chat.duration, chat.location, chat.selection])}
    </section>
    <div class="section grid-2">
      <div class="panel">
        ${sectionHeader("Who Should Apply")}
        <p>Students exploring ${chat.category} who can show preparation through verified coursework, projects, certifications, or a relevant Q-Score.</p>
        <p><strong>Suggested Q-Score:</strong> ${chat.qScore}</p>
      </div>
      <div class="panel">
        ${sectionHeader("What To Prepare")}
        <p>${chat.prep}</p>
        <p><strong>Follow-up/referral possibility:</strong> ${chat.followup}</p>
      </div>
      <div class="panel">
        ${sectionHeader("Location Rules")}
        <p>${chat.location}. In-person chats can happen in cafes, libraries, campus buildings, company offices, hotel lobbies, public coworking spaces, or event venues. Private homes are not allowed.</p>
      </div>
      <div class="panel">
        ${sectionHeader("Selection Process")}
        <p>${chat.selection}. Professionals review school-blind credibility signals before accepting students.</p>
      </div>
    </div>
    <div class="section">
      <a class="button primary" href="/chats/${chat.id}/apply" data-link>Apply With Profile Snapshot</a>
    </div>
  `);
}

function applyPage(id) {
  const chat = chats.find((item) => item.id === id) || chats[0];
  const student = students[0];
  return publicShell(`
    <div class="grid-2">
      <section class="form-panel">
        ${sectionHeader("Student Application")}
        <h2>${chat.title}</h2>
        <p class="deck">Submit a short pitch. Cernova auto-attaches your relevant credibility snapshot.</p>
        <label class="filter-group"><span class="field-label">300-character pitch</span><textarea maxlength="300">I am focused on asset management and recently built a volatility forecasting project. I would value your perspective on turning investment research into stronger portfolio decisions.</textarea></label>
        <label class="filter-group"><span class="field-label">Optional question</span><input value="What makes a junior candidate useful in a small investment team?" /></label>
        <button class="button primary">Submit Application</button>
      </section>
      <aside class="panel">
        ${sectionHeader("Professional Preview")}
        ${studentCard(student)}
      </aside>
    </div>
  `);
}

function onboarding(role) {
  // Student and professional onboarding share one pattern with role-specific fields and trust notes.
  const studentSteps = ["Account", "School Email", "Academic Profile", "Resume Upload", "Transcript Upload", "Projects", "Certifications", "Activities", "Career Interests", "Photo and Bio", "Review"];
  const proSteps = ["Account", "Company Email", "Company and Role", "Undergraduate School", "Graduate School", "High School", "Helping Areas", "Referral Preferences", "Review"];
  const steps = role === "professional" ? proSteps : studentSteps;
  const title = role === "professional" ? "Professional Onboarding" : "Student Onboarding";
  return publicShell(`
    <div class="onboarding-grid">
      <aside class="rail progress-rail">
        ${sectionHeader("Progress")}
        ${steps.map((step, index) => `<div class="step ${index === 2 ? "active" : ""}"><span class="step-number">${index + 1}</span><span>${step}</span></div>`).join("")}
      </aside>
      <section class="form-panel">
        <p class="eyebrow">Verification Workflow</p>
        <h2>${title}</h2>
        <p class="deck">${role === "professional" ? "Verify legitimacy with company email and structured professional background." : "Build a credible profile without making school prestige the main signal."}</p>
        <div class="form-grid">
          <label class="filter-group"><span class="field-label">Full name</span><input value="${role === "professional" ? "Sarah M." : "Kenshin M."}" /></label>
          <label class="filter-group"><span class="field-label">${role === "professional" ? "Company email" : "School email"}</span><input value="${role === "professional" ? "sarah@firm.com" : "kenshin@school.edu"}" /></label>
          <label class="filter-group"><span class="field-label">${role === "professional" ? "Company" : "Career path"}</span><input value="${role === "professional" ? "Boston Asset Management Firm" : "Asset Management / Quant Finance"}" /></label>
          <label class="filter-group"><span class="field-label">${role === "professional" ? "Title" : "Graduation year"}</span><input value="${role === "professional" ? "Portfolio Analyst" : "2027"}" /></label>
          <label class="filter-group span-2"><span class="field-label">${role === "professional" ? "Did you attend graduate school?" : "Transcript privacy"}</span><select><option>${role === "professional" ? "No" : "Use transcript only to verify GPA and coursework"}</option><option>Yes</option></select></label>
          <div class="upload-zone span-2">Upload zone: resume, transcript, project, or certification proof</div>
        </div>
      </section>
      <aside class="rail">
        ${sectionHeader("Trust Note")}
        <p>${role === "professional" ? "Graduate school fields stay hidden unless the professional answers yes." : "Professionals never see the full transcript, only verified GPA and relevant coursework."}</p>
      </aside>
    </div>
  `);
}

function studentDashboard() {
  return dashboardShell("student", "Good evening, Kenshin.", "Your profile is 82% complete. School is hidden by default in professional review.", `
    <div class="grid-3">
      <div class="panel">${scoreBadge("Profile", 78, "Strong")}<p class="small">Resume proof still needs review.</p></div>
      <div class="panel">${scoreBadge("Reliability", 98, "Trusted")}<p class="small">Recent check-ins are in good standing.</p></div>
      <div class="panel">${scoreBadge("IB Q-Score", 84, "Interview Ready")}<p class="small">Retake opens next week.</p></div>
    </div>
    <div class="section dashboard-grid">
      <section class="panel">
        ${sectionHeader("Command Center")}
        <div class="grid-2">
          <div><h3>Upcoming Chats</h3><p>Asset Management Coffee Chat, Municipal Bonds & Public Finance.</p></div>
          <div><h3>Applications</h3><p>2 accepted, 1 waitlisted, 2 under review.</p></div>
          <div><h3>Q-Score Retake</h3><p>Investment Banking retake available Monday.</p></div>
          <div><h3>Projects Under Review</h3><p>Risk modeling file needs one supporting note.</p></div>
        </div>
      </section>
      <aside class="rail">
        ${sectionHeader("Recommended Chats")}
        <ul class="list">${chats.slice(0, 3).map((chat) => `<li>${chat.title}<br><span class="small">${chat.date} | ${chat.format}</span></li>`).join("")}</ul>
      </aside>
    </div>
  `);
}

function studentProfilePage() {
  return dashboardShell("student", "Student Profile", "Preview and edit the profile professionals see before school is revealed.", schoolBlindProfileContent(students[0]));
}

function schoolBlindProfile(id) {
  const student = students.find((item) => item.id === id) || students[0];
  return publicShell(schoolBlindProfileContent(student));
}

function schoolBlindProfileContent(student) {
  // The professional-facing profile intentionally leads with credibility signals, not school.
  return `
    <section class="profile-grid">
      <aside class="panel">
        <div class="profile-header">
          <div class="avatar">${student.initials}</div>
          <div><h3>${student.name}</h3><p class="meta">${student.path}</p></div>
        </div>
        <p><span class="status-pill info">School hidden until chat completion</span></p>
        ${scoreBadge(student.qLabel, student.qScore, student.tier)}
        <div style="height: 12px"></div>
        ${scoreBadge("Reliability", student.reliability, "Trusted")}
      </aside>
      <section class="panel">
        <div class="tabs">${["Overview", "Resume", "Projects", "Certifications", "Q-Score", "Reliability"].map((tab, i) => `<span class="tab ${i === 0 ? "active" : ""}">${tab}</span>`).join("")}</div>
        <h2>${student.name}</h2>
        <p class="deck">Aspiring ${student.path}. Evaluation starts with verified signals, preparation, and reliability.</p>
        ${labels([student.gpa, student.coursework, ...student.badges])}
        <div class="grid-2 section">
          <div><h3>Top Project</h3><p>${student.project}. AI-reviewed for skills shown, technical depth, and professional relevance.</p></div>
          <div><h3>Certification</h3><p>${student.certification}. Issuer and date marked for verification.</p></div>
          <div><h3>Career Interests</h3><p>Portfolio construction, risk modeling, public markets, investment writing.</p></div>
          <div><h3>Improvement History</h3><p>Q-Score moved from 61 to 84 across four weekly attempts.</p></div>
        </div>
      </section>
    </section>
  `;
}

function qScoresPage() {
  return dashboardShell("student", "Q-Scores", "Career-path readiness signals with history, tier, and retake status.", `
    <div class="grid-3">
      ${[
        ["Investment Banking", 84, "Interview Ready"],
        ["Asset Management", 81, "Strong"],
        ["Quant Finance", 76, "Strong"],
        ["Corporate Finance", 69, "Prepared"],
        ["Private Equity", 62, "Developing"],
        ["Wealth Management", 82, "Interview Ready"]
      ].map(([label, score, tier]) => `<div class="panel">${scoreBadge(label, score, tier)}<p class="small">Last updated June 8, 2026. Retake available Monday.</p></div>`).join("")}
    </div>
    <section class="section panel">
      ${sectionHeader("Investment Banking Breakdown")}
      ${labels(["Accounting 82", "Valuation 86", "DCF 88", "Comps 80", "Market Awareness 84", "Communication 87"])}
      <div class="timeline section">
        ${[["May 10", 61, "Developing"], ["May 17", 68, "Prepared"], ["May 24", 75, "Strong"], ["May 31", 84, "Interview Ready"]].map(([date, score, tier]) => `<div class="timeline-row"><span>${date}</span><strong>${score}</strong><span>${tier}</span></div>`).join("")}
      </div>
    </section>
  `);
}

function reliabilityPage() {
  return dashboardShell("student", "Reliability", "A professional trust signal based on attendance, check-ins, and respectful behavior.", `
    <div class="grid-3">
      <div class="panel">${scoreBadge("Reliability", 98, "Trusted")}<p class="small">Current trust signal shown to professionals.</p></div>
      <div class="panel"><h3>Attendance record</h3><p>Recent chats are confirmed through the check-in flow.</p></div>
      <div class="panel"><h3>Constructive history</h3><p>Reliability is framed as a professional trust signal, not a punishment screen.</p></div>
    </div>
    <section class="section panel">
      ${sectionHeader("Check-In History")}
      <div class="timeline">
        ${["Asset Management Coffee Chat", "Finance Club Office Hours", "Boutique Banking Prep", "Quant Research Office Hours"].map((name) => `<div class="timeline-row"><span>Completed</span><strong>${name}</strong><span class="status-pill success">Confirmed</span></div>`).join("")}
      </div>
    </section>
  `);
}

function applicationsPage() {
  return dashboardShell("student", "Applications", "Submitted, accepted, waitlisted, and declined coffee chat applications.", `
    <div class="table-wrap">
      <table><thead><tr><th>Chat</th><th>Status</th><th>Pitch Signal</th><th>Location</th></tr></thead><tbody>
        ${chats.map((chat, i) => `<tr><td>${chat.title}</td><td><span class="status-pill ${i < 2 ? "success" : i === 2 ? "warning" : "info"}">${i < 2 ? "Accepted" : i === 2 ? "Waitlisted" : "Under Review"}</span></td><td>${chat.qScore} Q-Score attached</td><td>${i < 2 ? "Revealed" : chat.location}</td></tr>`).join("")}
      </tbody></table>
    </div>
  `);
}

function proDashboard() {
  return dashboardShell("pro", "Professional Dashboard", "Host chats, review applicants, save talent, write notes, and create referrals.", `
    <div class="section dashboard-grid">
      <section class="panel">
        ${sectionHeader("New Applicants")}
        <div class="grid-2">${students.slice(0, 4).map(studentCard).join("")}</div>
      </section>
      <aside class="rail">
        ${sectionHeader("Upcoming Chats")}
        <ul class="list">${chats.map((chat) => `<li>${chat.title}<br><span class="small">${chat.date}, ${chat.time} | ${chat.applicants} applicants</span></li>`).join("")}</ul>
      </aside>
    </div>
  `, `<a class="button primary" href="/pro/chats/new" data-link>Create Chat</a>`);
}

function createChatPage() {
  return dashboardShell("pro", "Create Coffee Chat", "A structured posting flow with a live preview card.", `
    <div class="onboarding-grid">
      <aside class="rail progress-rail">${sectionHeader("Steps")}${["Basics", "Date and Time", "Format and Location", "Spots", "Eligibility", "Q-Score", "Description", "Review"].map((s, i) => `<div class="step ${i === 0 ? "active" : ""}"><span class="step-number">${i + 1}</span><span>${s}</span></div>`).join("")}</aside>
      <section class="form-panel">
        <div class="form-grid">
          <label class="filter-group span-2"><span class="field-label">Chat title</span><input value="Asset Management Coffee Chat" /></label>
          <label class="filter-group"><span class="field-label">Industry/category</span><select><option>Asset Management</option><option>Investment Banking</option></select></label>
          <label class="filter-group"><span class="field-label">Career path</span><select><option>Asset Management</option><option>Quant Finance</option></select></label>
          <label class="filter-group"><span class="field-label">Location visibility</span><select><option>Hidden until accepted</option><option>Public</option></select></label>
          <label class="filter-group"><span class="field-label">Selection mode</span><select><option>Handpick</option><option>First come, first served</option></select></label>
          <label class="filter-group span-2"><span class="field-label">What students should prepare</span><textarea>Bring one stock or fund question and one example of investment writing.</textarea></label>
        </div>
      </section>
      <aside>${chatCard(chats[0])}</aside>
    </div>
  `);
}

function applicantReview() {
  // This is the core school-blind review surface: list, dossier, decision panel.
  return dashboardShell("pro", "Applicant Review", "Review credibility first. School is hidden until after the chat.", `
    <div class="review-grid">
      <aside class="rail">
        ${sectionHeader("Applicants")}
        <ul class="list">${students.map((student) => `<li><strong>${student.name}</strong><br><span class="small">${student.path} | Q ${student.qScore} | R ${student.reliability}</span></li>`).join("")}</ul>
      </aside>
      <section class="panel">
        ${sectionHeader("Profile Snapshot")}
        ${schoolBlindProfileContent(students[0])}
      </section>
      <aside class="decision-panel">
        ${sectionHeader("Decision")}
        <div class="button-row"><button class="button primary">Accept</button><button class="button">Waitlist</button><button class="button danger">Decline</button></div>
        <label class="filter-group section"><span class="field-label">Private note</span><textarea>Strong market knowledge. Worth reconnecting in the fall.</textarea></label>
        <button class="button">Add to Watchlist</button>
        <button class="button">Refer to Professional</button>
      </aside>
    </div>
  `);
}

function watchlistPage() {
  return dashboardShell("pro", "Talent Watchlist", "Saved students, notes, Q-Score movement, and referral potential.", `
    <div class="table-wrap">
      <table><thead><tr><th>Student</th><th>Career Path</th><th>Reliability</th><th>Q-Score</th><th>Last Interaction</th><th>Referral Status</th></tr></thead><tbody>
        ${students.map((student, i) => `<tr><td>${student.name}</td><td>${student.path}</td><td>${student.reliability}</td><td>${student.qScore} / ${student.tier}</td><td>${i + 2} days ago</td><td>${i === 0 ? "Draft referral" : "Watching"}</td></tr>`).join("")}
      </tbody></table>
    </div>
  `);
}

function referralsPage(newReferral = false) {
  return dashboardShell("pro", newReferral ? "New Referral" : "Professional Referrals", "Warm introductions based on specific credibility reasons.", newReferral ? `
    <section class="form-panel">
      <div class="form-grid">
        <label class="filter-group"><span class="field-label">Select student</span><select><option>Kenshin M.</option><option>Maya R.</option></select></label>
        <label class="filter-group"><span class="field-label">Receiving professional</span><select><option>Michael R.</option><option>Priya S.</option></select></label>
        <label class="filter-group span-2"><span class="field-label">Short note</span><textarea>Kenshin showed strong investment writing and a clear improvement path.</textarea></label>
        <label class="filter-group span-2"><span class="field-label">Why worth meeting</span><textarea>Verified coursework, 84 IB Q-Score, volatility forecasting project, 98 reliability.</textarea></label>
      </div>
      <button class="button primary">Create Referral Draft</button>
    </section>
  ` : `
    <div class="grid-3">
      ${students.slice(0, 3).map((student) => `<div class="panel"><h3>${student.name}</h3><p>${student.project}</p>${labels(["Draft", student.tier, `Reliability ${student.reliability}`])}</div>`).join("")}
    </div>
  `);
}

function proNotesPage() {
  return dashboardShell("pro", "Private Notes", "Notes stay private unless intentionally shared in a referral.", `
    <div class="grid-2">
      ${students.map((student) => `<div class="panel"><h3>${student.name}</h3><p>Strong market knowledge. Needs one more technical practice session. Potential fit for fall follow-up.</p>${labels(["Private", "Not Shared"])}</div>`).join("")}
    </div>
  `);
}

function proProfile() {
  return publicShell(`
    <section class="profile-grid">
      <aside class="panel">
        <div class="avatar">SM</div>
        <h3>Sarah M.</h3>
        <p>Portfolio Analyst<br>Boston Asset Management Firm</p>
        ${labels(["Founding Professional", "Repeat Host", "Talent Scout"])}
      </aside>
      <section class="panel">
        <h1>Professional Profile</h1>
        <p class="deck">Open to follow-ups and selective referrals for prepared students.</p>
        <div class="grid-3">
          <div class="panel"><h3>Hosts focused chats</h3><p>Creates structured coffee chat opportunities for prepared students.</p></div>
          <div class="panel"><h3>Saves promising talent</h3><p>Uses a private watchlist to track students worth reconnecting with.</p></div>
          <div class="panel"><h3>Creates warm referrals</h3><p>Shares specific credibility reasons when referring a student.</p></div>
        </div>
      </section>
    </section>
  `);
}

function adminPage(type = "dashboard") {
  const title = {
    dashboard: "Admin Dashboard",
    verifications: "Verification Queue",
    reports: "Reports",
    domains: "Domain Management",
    metrics: "Platform Metrics"
  }[type];
  return dashboardShell("admin", title, "Structured review queues for verification, safety, domains, and platform health.", `
    ${type === "metrics" ? `<div class="panel"><h3>Metrics are managed server-side</h3><p>This frontend keeps operational counts out of the client. The page is ready for authenticated backend data when you connect it.</p></div>` : ""}
    <div class="table-wrap">
      <table><thead><tr><th>Queue</th><th>Signal</th><th>Status</th><th>Owner</th></tr></thead><tbody>
        ${[
          ["Suspicious transcript", "GPA extraction mismatch", "Needs Review", "Admin"],
          ["Company domain", "Boutique firm domain pending", "AI-Reviewed", "Ops"],
          ["Certification", "Certificate ID unclear", "Needs Review", "Admin"],
          ["Safety report", "Location concern resolved", "Closed", "Trust"]
        ].map((row) => `<tr>${row.map((cell, i) => `<td>${i === 2 ? `<span class="status-pill ${cell === "Closed" ? "success" : "warning"}">${cell}</span>` : cell}</td>`).join("")}</tr>`).join("")}
      </tbody></table>
    </div>
  `);
}

function notificationsPage() {
  return publicShell(`
    <section class="hero-panel">
      <p class="eyebrow">Workflow Alerts</p>
      <h1>Notifications</h1>
      <p class="deck">Compact alerts for chat, application, verification, Q-Score, and referral events.</p>
    </section>
    <div class="section panel">
      <ul class="list">
        <li><strong>Application accepted:</strong> Asset Management Coffee Chat. Location revealed.</li>
        <li><strong>Q-Score retake:</strong> Investment Banking retake available Monday.</li>
        <li><strong>Project verified:</strong> Volatility Forecasting & Risk Modeling.</li>
        <li><strong>Referral received:</strong> Sarah M. referred you to Michael R.</li>
      </ul>
    </div>
  `);
}

function searchPage() {
  return publicShell(`
    <section class="hero-panel">
      <p class="eyebrow">Command Search</p>
      <h1>Search Cernova</h1>
      <p class="deck">Find chats, students, professionals, referrals, and workflow records depending on role.</p>
      <input value="asset management" aria-label="Search" />
    </section>
    <section class="section grid-3">
      <div class="panel"><h3>Chats</h3><p>Asset Management Coffee Chat</p></div>
      <div class="panel"><h3>Students</h3><p>Kenshin M. | Q 84 | Reliability 98 | School hidden</p></div>
      <div class="panel"><h3>Professionals</h3><p>Sarah M. | Portfolio Analyst</p></div>
    </section>
  `);
}

function notFound() {
  return publicShell(`<div class="empty-state"><h2>Route in progress</h2><p>This V1 route is scaffolded but not yet specialized.</p><a class="button primary" href="/" data-link>Return Home</a></div>`);
}

function render() {
  // Simple route table. For a framework migration, these branches become page files one-for-one.
  const path = currentPath();
  let html;

  if (path === "/") html = homePage();
  else if (["/about", "/students", "/professionals", "/founding-professionals", "/q-score", "/credibility"].includes(path)) html = editorialPage(path);
  else if (path === "/chats") html = chatsPage();
  else if (path.match(/^\/chats\/[^/]+\/apply$/)) html = applyPage(path.split("/")[2]);
  else if (path.match(/^\/chats\/[^/]+$/)) html = chatDetail(path.split("/")[2]);
  else if (path === "/onboarding/student") html = onboarding("student");
  else if (path === "/onboarding/professional") html = onboarding("professional");
  else if (path === "/student/dashboard") html = studentDashboard();
  else if (path === "/student/profile") html = studentProfilePage();
  else if (path === "/student/q-scores") html = qScoresPage();
  else if (path === "/student/reliability") html = reliabilityPage();
  else if (path === "/student/applications") html = applicationsPage();
  else if (path.match(/^\/students\/[^/]+$/)) html = schoolBlindProfile(path.split("/")[2]);
  else if (path === "/pro/dashboard") html = proDashboard();
  else if (path === "/pro/chats/new") html = createChatPage();
  else if (path.match(/^\/pro\/chats\/[^/]+\/applicants$/)) html = applicantReview();
  else if (path.match(/^\/pro\/chats\/[^/]+$/)) html = applicantReview();
  else if (path === "/pro/watchlist") html = watchlistPage();
  else if (path === "/pro/referrals") html = referralsPage(false);
  else if (path === "/pro/referrals/new") html = referralsPage(true);
  else if (path === "/pro/notes") html = proNotesPage();
  else if (path.match(/^\/professionals\/[^/]+$/)) html = proProfile();
  else if (path === "/admin") html = adminPage("dashboard");
  else if (path === "/admin/verifications") html = adminPage("verifications");
  else if (path === "/admin/reports") html = adminPage("reports");
  else if (path === "/admin/domains") html = adminPage("domains");
  else if (path === "/admin/metrics") html = adminPage("metrics");
  else if (path === "/notifications") html = notificationsPage();
  else if (path === "/search") html = searchPage();
  else html = notFound();

  app.innerHTML = html;
  document.title = "Cernova";
  window.scrollTo(0, 0);
}

document.addEventListener("click", (event) => {
  const anchor = event.target.closest("a[data-link]");
  if (!anchor) return;
  const url = new URL(anchor.href);
  if (url.origin !== window.location.origin) return;
  event.preventDefault();
  window.history.pushState({}, "", url.pathname);
  render();
});

window.addEventListener("popstate", render);
render();
