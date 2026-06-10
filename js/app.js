// ============================
// CERNOVA — APP STATE & ROUTER
// ============================

const API = {
  async request(path, options = {}) {
    const res = await fetch(path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  },

  get(path) {
    return this.request(path);
  },

  post(path, body) {
    return this.request(path, { method: 'POST', body: JSON.stringify(body || {}) });
  },

  patch(path, body) {
    return this.request(path, { method: 'PATCH', body: JSON.stringify(body || {}) });
  }
};

const App = {
  currentPage: 'landing',
  currentUser: null, // null = logged out, { type: 'student' | 'professional' }
  onboardingStep: 1,
  onboardingType: null,
  selectedApplicant: null,
  activeProfileTab: 'overview',

  pages: ['landing', 'signup', 'student-dashboard', 'professional-dashboard',
          'chat-feed', 'chat-detail', 'student-profile', 'professional-profile',
          'applicant-review', 'create-chat', 'watchlist', 'my-chats'],

  init() {
    this.currentPage = null;
    this.renderNav();
    this.navigate('landing');
    window.addEventListener('scroll', () => this.handleScroll());
  },

  navigate(page, data = {}) {
    if (this.currentPage === page && !data.force) return;
    this.currentPage = page;

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show target page
    const target = document.getElementById(`page-${page}`);
    if (target) {
      target.classList.add('active');
      window.scrollTo(0, 0);
    }

    // Re-render dynamic parts
    this.renderNav();
    this.updateSidebarActive(page);

    if (page === 'applicant-review') {
      setTimeout(() => this.selectApplicant(0), 50);
    }
  },

  setUser(type, session = null) {
    const profileId = session?.user?.profileId || (type === 'student' ? 'stu_kenshin' : 'pro_james');
    this.currentUser = { type, profileId, user: session?.user || null, profile: session?.profile || null };
    this.renderNav();
    if (type === 'student') {
      this.navigate('student-dashboard');
    } else {
      this.navigate('professional-dashboard');
    }
  },

  logout() {
    this.currentUser = null;
    this.renderNav();
    this.navigate('landing');
  },

  renderNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    const isLanding = this.currentPage === 'landing';
    const isLoggedIn = !!this.currentUser;

    nav.className = `nav${isLanding ? ' nav-landing' : ''}`;

    if (isLoggedIn) {
      const u = this.currentUser;
      const isStudent = u.type === 'student';
      nav.innerHTML = `
        <div class="nav-inner">
          <a class="nav-logo" onclick="App.navigate('${isStudent ? 'student-dashboard' : 'professional-dashboard'}')">
            CERN<span>O</span>VA
          </a>
          <div class="nav-links">
            <button class="nav-link ${this.currentPage === 'chat-feed' ? 'active' : ''}"
              onclick="App.navigate('chat-feed')">Chats</button>
            ${isStudent ? `
              <button class="nav-link ${this.currentPage === 'student-profile' ? 'active' : ''}"
                onclick="App.navigate('student-profile')">My Profile</button>
            ` : `
              <button class="nav-link ${['my-chats','create-chat'].includes(this.currentPage) ? 'active' : ''}"
                onclick="App.navigate('my-chats')">My Chats</button>
              <button class="nav-link ${this.currentPage === 'watchlist' ? 'active' : ''}"
                onclick="App.navigate('watchlist')">Talent Watchlist</button>
              <button class="nav-link ${this.currentPage === 'professional-profile' ? 'active' : ''}"
                onclick="App.navigate('professional-profile')">Profile</button>
            `}
          </div>
          <div class="nav-right">
            <button class="nav-notif" title="Notifications">
              🔔
              <span class="nav-notif-dot"></span>
            </button>
            <div class="nav-user" onclick="App.showUserMenu()">
              <div class="avatar avatar-sm" style="background:var(--blue-light);color:var(--blue)">
                ${isStudent ? 'KM' : 'JM'}
              </div>
              <span class="nav-user-name">${isStudent ? 'Kenshin M.' : 'James M.'}</span>
            </div>
          </div>
        </div>`;
    } else {
      nav.innerHTML = `
        <div class="nav-inner">
          <a class="nav-logo" onclick="App.navigate('landing')">CERN<span>O</span>VA</a>
          <div class="nav-links">
            <button class="nav-link" onclick="App.scrollTo('schools')">Schools</button>
            <button class="nav-link" onclick="App.scrollTo('how-it-works')">How it works</button>
            <button class="nav-link" onclick="App.scrollTo('features')">Features</button>
          </div>
          <div class="nav-right">
            <div class="nav-cta-group">
              <button class="btn btn-ghost" onclick="openSignin()">Sign in</button>
              <button class="btn btn-primary btn-sm" onclick="openWaitlist()">Join Waitlist</button>
            </div>
          </div>
        </div>`;
    }
  },

  updateSidebarActive(page) {
    document.querySelectorAll('.sidebar-link').forEach(el => {
      el.classList.remove('active');
      if (el.dataset.page === page) el.classList.add('active');
    });
  },

  handleScroll() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    if (this.currentPage === 'landing') {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
  },

  scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  },

  showUserMenu() {
    showModal('user-menu-modal');
  },

  selectApplicant(idx) {
    this.selectedApplicant = idx;
    document.querySelectorAll('.applicant-item').forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });
    const detail = document.getElementById('applicant-detail-panel');
    if (detail) {
      const applicants = getDemoApplicants();
      if (applicants[idx]) renderApplicantDetail(applicants[idx]);
    }
  },

  setProfileTab(tab) {
    this.activeProfileTab = tab;
    document.querySelectorAll('.profile-tab').forEach(el => {
      el.classList.toggle('active', el.dataset.tab === tab);
    });
    document.querySelectorAll('.profile-tab-pane').forEach(el => {
      el.style.display = el.dataset.tab === tab ? 'block' : 'none';
    });
  },

  setOnboardingStep(step) {
    this.onboardingStep = step;
    const dots = document.querySelectorAll('.step-dot');
    dots.forEach((d, i) => {
      d.classList.remove('active', 'done');
      if (i + 1 === step) d.classList.add('active');
      else if (i + 1 < step) d.classList.add('done');
    });
    document.querySelectorAll('.onboarding-step-pane').forEach(el => {
      el.style.display = parseInt(el.dataset.step) === step ? 'block' : 'none';
    });
  },

  setOnboardingType(type) {
    this.onboardingType = type;
    document.querySelectorAll('.user-type-btn').forEach(el => {
      el.classList.toggle('selected', el.dataset.type === type);
    });
    const stepTitle = document.getElementById('onboarding-step3-title');
    const careerSub = document.getElementById('onboarding-career-sub');
    const studentFields = document.getElementById('onboarding-student-fields');
    const professionalFields = document.getElementById('onboarding-professional-fields');
    if (stepTitle) stepTitle.textContent = type === 'professional' ? 'Professional Profile' : 'Your Background';
    if (careerSub) {
      careerSub.textContent = type === 'professional'
        ? 'Set up how students will understand your background and what you can help with.'
        : "Help professionals understand where you're headed.";
    }
    if (studentFields) studentFields.style.display = type === 'professional' ? 'none' : 'flex';
    if (professionalFields) professionalFields.style.display = type === 'professional' ? 'flex' : 'none';
  }
};

// ============================
// SIGN IN
// ============================
let signinType = 'student';
function openSignin() { showModal('signin-modal'); }
function setSigninType(type) {
  signinType = type;
  document.querySelectorAll('.si-type-btn').forEach(b => {
    b.classList.toggle('selected', b.dataset.type === type);
  });
}
async function submitSignin() {
  const email = document.getElementById('si-email').value.trim();
  const password = document.getElementById('si-password').value;
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    showToast('Please enter a valid email', 'error');
    return;
  }
  try {
    const session = await API.post('/api/auth/login', { email, password, role: signinType });
    closeModal('signin-modal');
    App.setUser(signinType, session);
    document.getElementById('si-email').value = '';
    document.getElementById('si-password').value = '';
  } catch (err) {
    showToast(err.message || 'Sign in failed', 'error');
  }
}

// ============================
// CHAT FEED FILTERS
// ============================
function filterChats() {
  const career = document.getElementById('filter-career')?.value || 'all';
  const format = document.getElementById('filter-format')?.value || 'all';
  const day = document.getElementById('filter-day')?.value || 'all';

  const cards = document.querySelectorAll('#chat-feed-list .chat-card');
  let visible = 0;

  cards.forEach(card => {
    const cCareer = card.dataset.career || '';
    const cFormat = card.dataset.format || '';
    const cDay = card.dataset.day || '';

    const careerOk = career === 'all' || cCareer === career;
    const formatOk = format === 'all' ||
      (format === 'virtual' && cFormat.includes('virtual')) ||
      (format === 'group' && cFormat.includes('group')) ||
      (format === '1-on-1' && cFormat.includes('1-on-1'));
    // "This week" includes today and tomorrow
    const dayOk = day === 'all' ||
      cDay === day ||
      (day === 'week' && ['today', 'tomorrow', 'week'].includes(cDay));

    const show = careerOk && formatOk && dayOk;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  const empty = document.getElementById('filter-empty');
  if (empty) empty.style.display = visible === 0 ? 'block' : 'none';
}

function currentStudentId() {
  return App.currentUser?.type === 'student' ? App.currentUser.profileId : 'stu_kenshin';
}

function currentProfessionalId() {
  return App.currentUser?.type === 'professional' ? App.currentUser.profileId : 'pro_james';
}

async function submitChatApplication(chatId, event) {
  if (event) event.stopPropagation();
  try {
    await API.post(`/api/chats/${chatId}/applications`, {
      studentId: currentStudentId(),
      pitch: 'I am interested in this chat and prepared to come with specific questions.'
    });
    showToast('Application submitted!', 'success');
  } catch (err) {
    showToast(err.message || 'Application failed', 'error');
  }
}

async function submitChatPost() {
  const payload = {
    professionalId: currentProfessionalId(),
    title: document.getElementById('chat-title')?.value,
    industry: document.getElementById('chat-industry')?.value,
    careerPath: document.getElementById('chat-career-path')?.value,
    qScoreCategory: document.getElementById('chat-qscore-category')?.value || document.getElementById('chat-career-path')?.value,
    format: document.getElementById('chat-format')?.value,
    date: document.getElementById('chat-date')?.value,
    time: document.getElementById('chat-time')?.value,
    durationMinutes: parseInt(document.getElementById('chat-duration')?.value, 10) || 30,
    maxStudents: parseInt(document.getElementById('chat-max-students')?.value, 10) || 2,
    unlimitedSpots: document.getElementById('chat-unlimited-spots')?.checked || false,
    location: document.getElementById('chat-location')?.value,
    locationVisibility: document.getElementById('chat-location-visibility')?.value || 'hidden_until_accepted',
    selectionMode: document.getElementById('chat-selection-mode')?.value || 'handpick',
    description: document.getElementById('chat-description')?.value,
    preparation: document.getElementById('chat-preparation')?.value,
    minQScore: document.getElementById('chat-min-qscore')?.value,
    alumSchoolFilter: document.getElementById('chat-alum-school-filter')?.value,
    highSchoolFilter: document.getElementById('chat-high-school-filter')?.value,
    followupsPossible: document.getElementById('chat-followups')?.checked || false,
    referralsPossible: document.getElementById('chat-referrals')?.checked || false,
    pitchEnabled: document.getElementById('chat-pitch-enabled')?.checked !== false
  };

  try {
    await API.post('/api/chats', payload);
    showToast('Chat posted successfully! Students can now apply.', 'success');
    App.navigate('my-chats');
  } catch (err) {
    showToast(err.message || 'Could not post chat', 'error');
  }
}

async function acceptApplicant(applicant) {
  try {
    await API.patch(`/api/applications/${applicant.applicationId}`, { status: 'accepted' });
    showToast(`${applicant.name} accepted! Location will be revealed.`, 'success');
  } catch (err) {
    showToast(err.message || 'Could not accept applicant', 'error');
  }
}

async function declineApplicant(applicant) {
  try {
    await API.patch(`/api/applications/${applicant.applicationId}`, { status: 'declined' });
    showToast(`${applicant.name} declined`);
  } catch (err) {
    showToast(err.message || 'Could not decline applicant', 'error');
  }
}

async function saveApplicant(applicant) {
  try {
    await API.post('/api/watchlist', {
      professionalId: currentProfessionalId(),
      studentId: applicant.studentId,
      note: `${applicant.name} looked promising from applicant review.`
    });
    showToast(`${applicant.name} added to Watchlist`, 'success');
  } catch (err) {
    showToast(err.message || 'Could not save applicant', 'error');
  }
}

async function savePrivateNote(applicant) {
  try {
    await API.post('/api/notes', {
      professionalId: currentProfessionalId(),
      studentId: applicant.studentId,
      note: `Follow up with ${applicant.name}. Strong profile signal from review.`
    });
    showToast(`Note saved for ${applicant.name}`, 'success');
  } catch (err) {
    showToast(err.message || 'Could not save note', 'error');
  }
}

async function referStudent(studentId, name) {
  try {
    await API.post('/api/referrals', {
      fromProfessionalId: currentProfessionalId(),
      studentId,
      note: `${name} is worth meeting.`,
      reason: 'Strong verified profile and relevant career fit.'
    });
    showToast(`Referral sent for ${name}`, 'success');
  } catch (err) {
    showToast(err.message || 'Could not send referral', 'error');
  }
}

async function inviteFollowup(studentId) {
  try {
    await API.post('/api/followups', {
      professionalId: currentProfessionalId(),
      studentId,
      channel: 'platform',
      note: 'Invite to a follow-up coffee chat.'
    });
    showToast('Chat invite sent', 'success');
  } catch (err) {
    showToast(err.message || 'Could not send invite', 'error');
  }
}


function showModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
}

// ============================
// TOAST
// ============================
function showToast(msg, type = '') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', '': 'ℹ' };
  const icon = document.createElement('span');
  icon.textContent = icons[type] || icons[''];
  toast.appendChild(icon);
  toast.appendChild(document.createTextNode(` ${msg}`));
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ============================
// DEMO DATA
// ============================
function getDemoApplicants() {
  return [
    {
      id: 'marcus-l',
      studentId: 'stu_marcus',
      applicationId: 'app_marcus_ib',
      chatId: 'chat_ib_101',
      name: 'Marcus L.',
      initials: 'ML',
      career: 'Investment Banking',
      reliability: 98,
      qscore: 84,
      qscoreTier: 'Interview Ready',
      gpa: '3.87',
      courses: ['Financial Modeling', 'Corp Finance', 'Accounting'],
      certs: ['Bloomberg Market Concepts', 'Wall Street Prep'],
      pitch: 'I\'ve been studying IB technicals for 6 months and completed a DCF model for Apple as part of my finance club. I\'m passionate about M&A advisory.',
      badges: ['🏆 Varsity Athlete', '✅ Verified GPA', '📜 Certification Verified'],
      projects: ['Apple DCF Model', 'Goldman Sachs Stock Pitch', 'LBO Case Study']
    },
    {
      id: 'priya-s',
      studentId: 'stu_priya',
      applicationId: 'app_priya_ib',
      chatId: 'chat_ib_101',
      name: 'Priya S.',
      initials: 'PS',
      career: 'Asset Management',
      reliability: 100,
      qscore: 91,
      qscoreTier: 'Exceptional',
      gpa: '3.92',
      courses: ['Portfolio Theory', 'Derivatives', 'Econometrics'],
      certs: ['CFA Investment Foundations', 'Bloomberg Market Concepts'],
      pitch: 'Top performer in my investment club, pitched a long/short thesis on semiconductor industry. Looking to break into buy-side.',
      badges: ['⭐ Top 10% Q-Score', '✅ Verified GPA', '🔬 Research Experience'],
      projects: ['Semiconductor Sector Analysis', 'Portfolio Optimization Model', 'Macro Trends Report']
    },
    {
      id: 'jordan-t',
      studentId: 'stu_jordan',
      applicationId: 'app_jordan_ib',
      chatId: 'chat_ib_101',
      name: 'Jordan T.',
      initials: 'JT',
      career: 'Private Equity',
      reliability: 95,
      qscore: 76,
      qscoreTier: 'Strong',
      gpa: '3.72',
      courses: ['Financial Statement Analysis', 'Valuation', 'Strategy'],
      certs: ['Wall Street Prep', 'Excel Certification'],
      pitch: 'Built 3 LBO models from scratch as part of a PE-focused bootcamp. Interned at a boutique M&A advisory last summer.',
      badges: ['✅ Verified GPA', '💼 Founder'],
      projects: ['Retail LBO Model', 'Healthcare Industry Report', 'DCF Sensitivity Analysis']
    },
    {
      id: 'aisha-r',
      studentId: 'stu_aisha',
      applicationId: 'app_aisha_ib',
      chatId: 'chat_ib_101',
      name: 'Aisha R.',
      initials: 'AR',
      career: 'Sales & Trading',
      reliability: 92,
      qscore: 79,
      qscoreTier: 'Strong',
      gpa: '3.65',
      courses: ['Derivatives', 'Risk Management', 'Quantitative Methods'],
      certs: ['FINRA SIE', 'Bloomberg Market Concepts'],
      pitch: 'Passionate about fixed income markets. Track record managing a student-run $50K equities portfolio with 12% YTD return.',
      badges: ['🏆 Student-Athlete', '✅ Verified GPA'],
      projects: ['Fixed Income Duration Analysis', 'Options Strategy Backtest', 'Equities Portfolio Report']
    }
  ];
}

function renderApplicantDetail(a) {
  const panel = document.getElementById('applicant-detail-panel');
  if (!panel) return;
  panel.innerHTML = `
    <div class="applicant-detail-header">
      <div class="avatar avatar-lg" style="background:var(--blue-light);color:var(--blue);margin:0 auto 12px">
        ${a.initials}
      </div>
      <div style="font-size:20px;font-weight:800">${a.name}</div>
      <div style="font-size:13px;color:var(--slate);margin-top:4px">${a.career}</div>
      <div class="applicant-detail-school-hide">
        🔒 School hidden until after chat
      </div>
    </div>
    <div class="applicant-detail-body">
      <div class="detail-row">
        <span class="detail-lbl">Q-Score (${a.career.split(' ').slice(-1)[0]})</span>
        <span class="detail-val" style="color:var(--blue)">${a.qscore} · ${a.qscoreTier}</span>
      </div>
      <div class="detail-row">
        <span class="detail-lbl">Reliability Score</span>
        <span class="detail-val" style="color:var(--green)">${a.reliability}/100</span>
      </div>
      <div class="detail-row">
        <span class="detail-lbl">Verified GPA</span>
        <span class="detail-val">${a.gpa}</span>
      </div>
      <div style="padding-top:14px">
        <div class="detail-lbl" style="margin-bottom:8px">Pitch</div>
        <p style="font-size:13px;color:var(--slate-dark);line-height:1.6;font-style:italic">"${a.pitch}"</p>
      </div>
      <div style="padding-top:14px">
        <div class="detail-lbl" style="margin-bottom:8px">Verified Courses</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${a.courses.map(c => `<span class="tag">${c}</span>`).join('')}
        </div>
      </div>
      <div style="padding-top:14px">
        <div class="detail-lbl" style="margin-bottom:8px">Certifications</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${a.certs.map(c => `<span class="badge badge-green">✓ ${c}</span>`).join('')}
        </div>
      </div>
      <div style="padding-top:14px">
        <div class="detail-lbl" style="margin-bottom:8px">Projects</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${a.projects.map(p => `
            <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--slate-dark)">
              <span>📄</span> ${p}
            </div>`).join('')}
        </div>
      </div>
      <div style="padding-top:14px">
        <div class="detail-lbl" style="margin-bottom:8px">Badges</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${a.badges.map(b => `<span class="badge badge-surface">${b}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="applicant-actions">
      <button class="btn btn-primary" style="width:100%" onclick="acceptApplicant(getDemoApplicants().find(item => item.id === '${a.id}'))">
        ✓ Accept
      </button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button class="btn btn-outline btn-sm" style="width:100%" onclick="saveApplicant(getDemoApplicants().find(item => item.id === '${a.id}'))">
          🔖 Watchlist
        </button>
        <button class="btn btn-ghost btn-sm" style="width:100%" onclick="declineApplicant(getDemoApplicants().find(item => item.id === '${a.id}'))">
          Decline
        </button>
      </div>
      <button class="btn btn-outline btn-sm" style="width:100%;color:var(--slate);border-color:var(--border)" onclick="savePrivateNote(getDemoApplicants().find(item => item.id === '${a.id}'))">
        📝 Add Private Note
      </button>
    </div>
  `;
}

// ============================
// ONBOARDING LOGIC
// ============================
function collectOnboardingPayload() {
  const basic = document.querySelector('[data-step="2"]');
  const basicFields = basic ? basic.querySelectorAll('input') : [];
  const email = basicFields[2]?.value?.trim();
  const emailDomain = email && email.includes('@') ? email.split('@')[1] : '';
  const role = App.onboardingType || 'student';
  const studentCareerSelect = document.getElementById('student-careers');
  const professionalCareerSelect = document.getElementById('professional-careers');
  const studentCareers = getSelectedValues(studentCareerSelect);
  const professionalCareers = getSelectedValues(professionalCareerSelect);
  const hasGraduateSchool = document.getElementById('pro-has-grad')?.checked || false;
  const base = {
    role,
    firstName: basicFields[0]?.value?.trim(),
    lastName: basicFields[1]?.value?.trim(),
    email,
    password: basicFields[3]?.value,
    workLocation: 'Boston, MA',
    openToFollowups: true,
    openToReferrals: true
  };
  if (role === 'professional') {
    return {
      ...base,
      company: document.getElementById('pro-company')?.value?.trim() || emailDomain.split('.')[0],
      title: document.getElementById('pro-title')?.value?.trim(),
      careerAreas: professionalCareers,
      roleCategory: professionalCareers[0] || '',
      workLocation: document.getElementById('pro-work-location')?.value?.trim() || 'Boston, MA',
      undergraduateSchool: document.getElementById('pro-undergrad')?.value?.trim(),
      attendedGraduateSchool: hasGraduateSchool,
      graduateSchool: hasGraduateSchool ? document.getElementById('pro-grad-school')?.value?.trim() : '',
      graduateDegree: hasGraduateSchool ? document.getElementById('pro-grad-degree')?.value : '',
      linkedIn: document.getElementById('pro-linkedin')?.value?.trim(),
      highSchool: document.getElementById('pro-high-school')?.value?.trim()
    };
  }
  return {
    ...base,
    school: emailDomain.split('.')[0],
    major: document.getElementById('student-major')?.value?.trim(),
    graduationYear: document.getElementById('student-grad-year')?.value,
    careerInterests: studentCareers
  };
}

function getSelectedValues(select) {
  if (!select) return [];
  return Array.from(select.options)
    .filter(option => option.selected)
    .map(option => option.value || option.textContent)
    .map(value => String(value).trim())
    .filter(Boolean);
}

function enableClickToToggleMultiSelect(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.addEventListener("mousedown", event => {
    const option = event.target;

    if (option.tagName !== "OPTION") return;

    event.preventDefault();

    option.selected = !option.selected;

    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

function enhanceMultiSelect(selectId) {
  const select = document.getElementById(selectId);
  if (!select || select.dataset.enhanced === 'true') return;

  select.dataset.enhanced = 'true';
  select.classList.add('multi-select-source');

  const grid = document.createElement('div');
  grid.className = 'multi-choice-grid';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', select.getAttribute('aria-label') || 'Select options');

  Array.from(select.options).forEach(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'multi-choice-option';
    button.textContent = option.textContent;
    button.setAttribute('aria-pressed', option.selected ? 'true' : 'false');
    button.classList.toggle('is-selected', option.selected);

    button.addEventListener('click', () => {
      option.selected = !option.selected;
      button.classList.toggle('is-selected', option.selected);
      button.setAttribute('aria-pressed', option.selected ? 'true' : 'false');
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });

    grid.appendChild(button);
  });

  select.insertAdjacentElement('afterend', grid);
}

document.addEventListener("DOMContentLoaded", () => {
  enableClickToToggleMultiSelect("wl-interest");
  enableClickToToggleMultiSelect("student-careers");
  enableClickToToggleMultiSelect("professional-careers");
  enhanceMultiSelect("wl-interest");
  enhanceMultiSelect("student-careers");
  enhanceMultiSelect("professional-careers");
});

function toggleProfessionalGraduateFields() {
  const hasGraduateSchool = document.getElementById('pro-has-grad')?.checked || false;
  const fields = document.getElementById('pro-grad-fields');
  if (fields) fields.style.display = hasGraduateSchool ? 'flex' : 'none';
}

async function nextOnboardingStep() {
  const maxSteps = App.onboardingType === 'student' ? 4 : 3;
  if (App.onboardingStep < maxSteps) {
    App.setOnboardingStep(App.onboardingStep + 1);
  } else {
    try {
      const session = await API.post('/api/auth/signup', collectOnboardingPayload());
      App.setUser(App.onboardingType, session);
      showToast('Welcome to Cernova!', 'success');
    } catch (err) {
      showToast(err.message || 'Could not create account', 'error');
    }
  }
}

function prevOnboardingStep() {
  if (App.onboardingStep > 1) {
    App.setOnboardingStep(App.onboardingStep - 1);
  }
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) closeAllModals();
});

// Init on load
document.addEventListener('DOMContentLoaded', () => App.init());
