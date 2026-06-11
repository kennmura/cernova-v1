require("dotenv").config();

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(ROOT, "data");
const DB_FILE = process.env.CERNOVA_DB || path.join(DATA_DIR, "cernova.json");
const BODY_LIMIT = 1024 * 1024;

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

console.log("Supabase configured:", Boolean(supabase));

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function now() {
  return new Date().toISOString();
}

function makeId(prefix) {
  return `${prefix}_${crypto.randomBytes(6).toString("hex")}`;
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function validEmail(email) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email || ""));
}

function listFrom(value) {
  const raw = Array.isArray(value)
    ? value.flatMap(item => String(item || "").split(","))
    : String(value || "").split(",");
  return [...new Set(raw.map(item => String(item).trim()).filter(Boolean))];
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(String(password), salt, 100000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!password || !stored || !stored.includes(":")) return false;
  const [salt, expected] = stored.split(":");
  const actual = crypto.pbkdf2Sync(String(password), salt, 100000, 32, "sha256").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
}

function seedData() {
  const createdAt = now();
  return {
    schemaVersion: 1,
    createdAt,
    updatedAt: createdAt,
    waitlist: [],
    users: [
      {
        id: "usr_kenshin",
        role: "student",
        email: "kenshin@brandeis.edu",
        emailVerified: true,
        profileId: "stu_kenshin",
        createdAt
      },
      {
        id: "usr_james",
        role: "professional",
        email: "james.mitchell@goldmansachs.com",
        emailVerified: true,
        profileId: "pro_james",
        createdAt
      }
    ],
    students: [
      {
        id: "stu_kenshin",
        userId: "usr_kenshin",
        name: "Kenshin M.",
        preferredName: "Kenshin",
        school: "Brandeis University",
        schoolEmail: "kenshin@brandeis.edu",
        backupEmail: "",
        major: "Economics / Computer Science",
        graduationYear: "2026",
        location: "Boston, MA",
        careerInterests: ["Asset Management", "Quant Finance"],
        shortBio: "Finance and data-focused student building verified credibility.",
        reliabilityScore: 98,
        verifiedProfileScore: 84,
        verifiedGpa: "3.87",
        verifiedCoursework: ["Financial Modeling", "Corporate Finance", "Accounting"],
        qScores: [
          {
            category: "Investment Banking",
            score: 84,
            tier: "Interview Ready",
            lastUpdated: createdAt,
            history: [61, 68, 75, 84]
          }
        ],
        certifications: ["Bloomberg Market Concepts", "Wall Street Prep"],
        projects: ["Volatility Forecasting & Risk Modeling", "DCF Model"],
        badges: ["Student-Athlete", "Leadership", "Verified GPA"],
        transcriptStatus: "verified",
        resumeUploaded: true,
        publicProfileEnabled: true
      },
      {
        id: "stu_marcus",
        name: "Marcus L.",
        school: "Boston University",
        careerInterests: ["Investment Banking"],
        reliabilityScore: 98,
        verifiedProfileScore: 82,
        verifiedGpa: "3.87",
        verifiedCoursework: ["Financial Modeling", "Corporate Finance", "Accounting"],
        qScores: [{ category: "Investment Banking", score: 84, tier: "Interview Ready", lastUpdated: createdAt, history: [70, 76, 84] }],
        certifications: ["Bloomberg Market Concepts", "Wall Street Prep"],
        projects: ["Apple DCF Model", "Goldman Sachs Stock Pitch", "LBO Case Study"],
        badges: ["Varsity Athlete", "Verified GPA", "Certification Verified"],
        shortBio: "Prepared IB candidate with modeling projects.",
        transcriptStatus: "verified",
        resumeUploaded: true,
        publicProfileEnabled: false
      },
      {
        id: "stu_priya",
        name: "Priya S.",
        school: "Northeastern University",
        careerInterests: ["Asset Management"],
        reliabilityScore: 100,
        verifiedProfileScore: 91,
        verifiedGpa: "3.92",
        verifiedCoursework: ["Portfolio Theory", "Derivatives", "Econometrics"],
        qScores: [{ category: "Asset Management", score: 91, tier: "Exceptional", lastUpdated: createdAt, history: [77, 84, 91] }],
        certifications: ["CFA Investment Foundations", "Bloomberg Market Concepts"],
        projects: ["Semiconductor Sector Analysis", "Portfolio Optimization Model", "Macro Trends Report"],
        badges: ["Top 10% Q-Score", "Verified GPA", "Research Experience"],
        shortBio: "Buy-side focused student with investment writing experience.",
        transcriptStatus: "verified",
        resumeUploaded: true,
        publicProfileEnabled: false
      },
      {
        id: "stu_jordan",
        name: "Jordan T.",
        school: "Bentley University",
        careerInterests: ["Private Equity"],
        reliabilityScore: 95,
        verifiedProfileScore: 78,
        verifiedGpa: "3.72",
        verifiedCoursework: ["Financial Statement Analysis", "Valuation", "Strategy"],
        qScores: [{ category: "Private Equity", score: 76, tier: "Strong", lastUpdated: createdAt, history: [64, 72, 76] }],
        certifications: ["Wall Street Prep", "Excel Certification"],
        projects: ["Retail LBO Model", "Healthcare Industry Report", "DCF Sensitivity Analysis"],
        badges: ["Verified GPA", "Founder"],
        shortBio: "PE-focused candidate with LBO project work.",
        transcriptStatus: "verified",
        resumeUploaded: true,
        publicProfileEnabled: false
      },
      {
        id: "stu_aisha",
        name: "Aisha R.",
        school: "UMass Boston",
        careerInterests: ["Sales & Trading"],
        reliabilityScore: 92,
        verifiedProfileScore: 79,
        verifiedGpa: "3.65",
        verifiedCoursework: ["Derivatives", "Risk Management", "Quantitative Methods"],
        qScores: [{ category: "Sales & Trading", score: 79, tier: "Strong", lastUpdated: createdAt, history: [69, 73, 79] }],
        certifications: ["FINRA SIE", "Bloomberg Market Concepts"],
        projects: ["Fixed Income Duration Analysis", "Options Strategy Backtest", "Equities Portfolio Report"],
        badges: ["Student-Athlete", "Verified GPA"],
        shortBio: "Markets-focused student with portfolio experience.",
        transcriptStatus: "verified",
        resumeUploaded: true,
        publicProfileEnabled: false
      }
    ],
    professionals: [
      {
        id: "pro_james",
        userId: "usr_james",
        name: "James Mitchell",
        company: "Goldman Sachs",
        title: "VP, Investment Banking",
        industry: "Finance",
        roleCategory: "Investment Banking",
        careerAreas: ["Investment Banking", "Private Equity"],
        workLocation: "Boston, MA",
        companyEmail: "james.mitchell@goldmansachs.com",
        linkedIn: "",
          undergraduateSchool: "Boston College",
          graduateSchool: "Harvard Business School",
          graduateDegree: "MBA",
        highSchool: "Lexington High School",
        openToReferrals: true,
        openToFollowups: true,
        foundingProfessional: true,
        reliabilityScore: 99,
        chatsHosted: 2,
        studentsHelped: 18,
        status: "approved",
        badges: ["Founding Professional", "Repeat Host", "Talent Scout"]
      },
      {
        id: "pro_sarah",
        name: "Sarah Reyes",
        company: "Wellington Management",
        title: "Portfolio Manager",
        industry: "Finance",
        roleCategory: "Asset Management",
        careerAreas: ["Asset Management", "Wealth Management"],
        workLocation: "Boston, MA",
        companyEmail: "sarah.reyes@wellington.com",
          undergraduateSchool: "Brandeis University",
          graduateSchool: "",
          graduateDegree: "",
        highSchool: "",
        openToReferrals: true,
        openToFollowups: true,
        foundingProfessional: true,
        reliabilityScore: 100,
        chatsHosted: 1,
        studentsHelped: 7,
        status: "approved",
        badges: ["Founding Professional"]
      }
    ],
    chats: [
      {
        id: "chat_ib_101",
        slug: "ib-101",
        hostProfessionalId: "pro_james",
        title: "Investment Banking 101: Breaking In from Non-Target Schools",
        industry: "Finance",
        careerPath: "Investment Banking",
        qScoreCategory: "Investment Banking",
        date: "2026-06-14",
        time: "15:00",
        durationMinutes: 30,
        format: "1-on-1",
        location: "Back Bay, Boston",
        locationVisibility: "hidden_until_accepted",
        maxStudents: 2,
        unlimitedSpots: false,
        selectionMode: "handpick",
        minQScore: 70,
        alumSchoolFilter: "",
        highSchoolFilter: "",
        description: "How I evaluate resumes, coffee chats, and non-target candidate preparation.",
        preparation: "Bring your 60-second career story and two specific questions.",
        followupsPossible: true,
        referralsPossible: true,
        pitchEnabled: true,
        status: "open",
        createdAt
      },
      {
        id: "chat_am_buy_side",
        slug: "buy-side-careers",
        hostProfessionalId: "pro_sarah",
        title: "Buy-Side Careers: From Analyst to PM",
        industry: "Finance",
        careerPath: "Asset Management",
        qScoreCategory: "Asset Management",
        date: "2026-06-15",
        time: "12:00",
        durationMinutes: 30,
        format: "Small Group",
        location: "Virtual link",
        locationVisibility: "hidden_until_accepted",
        maxStudents: 3,
        unlimitedSpots: false,
        selectionMode: "handpick",
        minQScore: 70,
        alumSchoolFilter: "",
        highSchoolFilter: "",
        description: "How portfolio teams work and what skills matter.",
        preparation: "Bring one investment question.",
        followupsPossible: true,
        referralsPossible: true,
        pitchEnabled: true,
        status: "open",
        createdAt
      },
      {
        id: "chat_pe_path",
        slug: "pe-nontraditional",
        hostProfessionalId: "pro_james",
        title: "Breaking Into Private Equity Without a Bulge Bracket IB Background",
        industry: "Finance",
        careerPath: "Private Equity",
        qScoreCategory: "Private Equity",
        date: "2026-06-19",
        time: "17:30",
        durationMinutes: 30,
        format: "1-on-1",
        location: "Copley Square, Boston",
        locationVisibility: "hidden_until_accepted",
        maxStudents: 1,
        unlimitedSpots: false,
        selectionMode: "handpick",
        minQScore: 65,
        alumSchoolFilter: "",
        highSchoolFilter: "",
        description: "Non-traditional PE paths and what matters on the buy side.",
        preparation: "Prepare a deal question.",
        followupsPossible: true,
        referralsPossible: false,
        pitchEnabled: true,
        status: "open",
        createdAt
      },
      {
        id: "chat_quant_non_cs",
        slug: "quant-non-cs",
        hostProfessionalId: "pro_james",
        title: "Quant Finance for Non-CS Majors: What Actually Matters",
        industry: "Finance",
        careerPath: "Quant Finance",
        qScoreCategory: "Quant Finance",
        date: "2026-06-20",
        time: "14:00",
        durationMinutes: 45,
        format: "Virtual Chat",
        location: "Virtual link",
        locationVisibility: "hidden_until_accepted",
        maxStudents: 5,
        unlimitedSpots: false,
        selectionMode: "handpick",
        minQScore: 65,
        alumSchoolFilter: "",
        highSchoolFilter: "",
        description: "How to build quant skills from scratch.",
        preparation: "Review probability and Python basics.",
        followupsPossible: true,
        referralsPossible: false,
        pitchEnabled: true,
        status: "open",
        createdAt
      }
    ],
    applications: [
      {
        id: "app_marcus_ib",
        chatId: "chat_ib_101",
        studentId: "stu_marcus",
        status: "under_review",
        pitch: "I have been studying IB technicals for 6 months and completed a DCF model for Apple.",
        question: "What matters most in a first coffee chat?",
        qScoreAttached: { category: "Investment Banking", score: 84, tier: "Interview Ready" },
        createdAt
      },
      {
        id: "app_priya_ib",
        chatId: "chat_ib_101",
        studentId: "stu_priya",
        status: "under_review",
        pitch: "I am a buy-side focused student hoping to understand how banking skills transfer to investing.",
        question: "How did you sharpen valuation judgment?",
        qScoreAttached: { category: "Asset Management", score: 91, tier: "Exceptional" },
        createdAt
      },
      {
        id: "app_jordan_ib",
        chatId: "chat_ib_101",
        studentId: "stu_jordan",
        status: "under_review",
        pitch: "Built three LBO models and want to improve my transaction framing.",
        question: "What should I fix first in my pitch?",
        qScoreAttached: { category: "Private Equity", score: 76, tier: "Strong" },
        createdAt
      },
      {
        id: "app_aisha_ib",
        chatId: "chat_ib_101",
        studentId: "stu_aisha",
        status: "under_review",
        pitch: "Interested in markets and want to learn how banking teams evaluate market context.",
        question: "How much markets knowledge should IB candidates show?",
        qScoreAttached: { category: "Sales & Trading", score: 79, tier: "Strong" },
        createdAt
      }
    ],
    watchlist: [
      {
        id: "watch_james_marcus",
        professionalId: "pro_james",
        studentId: "stu_marcus",
        note: "Strong market knowledge. Potential fit for summer analyst position.",
        createdAt
      }
    ],
    notes: [
      {
        id: "note_james_marcus",
        professionalId: "pro_james",
        studentId: "stu_marcus",
        note: "Strong market knowledge. Follow up in fall.",
        sharedInReferral: false,
        createdAt
      }
    ],
    referrals: [],
    followups: [],
    checkins: [],
    feedback: [],
    notifications: [],
    adminFlags: [
      {
        id: "flag_demo_domain",
        type: "domain",
        subjectId: "pro_james",
        reason: "Demo company domain reviewed",
        status: "closed",
        createdAt
      }
    ]
  };
}

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(seedData(), null, 2));
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function writeDb(db) {
  db.updatedAt = now();
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

function withDb(mutator) {
  const db = readDb();
  const result = mutator(db);
  writeDb(db);
  return result;
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function sendText(res, status, body, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function error(res, status, message, details) {
  sendJson(res, status, { ok: false, error: message, details });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => {
      raw += chunk;
      if (raw.length > BODY_LIMIT) {
        reject(Object.assign(new Error("Request body too large"), { status: 413 }));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function findStudent(db, id) {
  return db.students.find(student => student.id === id);
}

function findProfessional(db, id) {
  return db.professionals.find(pro => pro.id === id);
}

function findChat(db, idOrSlug) {
  return db.chats.find(chat => chat.id === idOrSlug || chat.slug === idOrSlug);
}

function qScoreFor(student, category) {
  return (student.qScores || []).find(score => score.category === category) || (student.qScores || [])[0] || null;
}

function watchlistEntry(db, professionalId, studentId) {
  return db.watchlist.find(entry => entry.professionalId === professionalId && entry.studentId === studentId);
}

function canRevealSchool(chat, professional, student, application) {
  if (!student) return false;
  if (application && ["accepted", "completed"].includes(application.status)) return true;
  if (!chat || !professional) return false;
  const allowedSchools = [professional.undergraduateSchool, professional.graduateSchool].filter(Boolean);
  return Boolean(chat.alumSchoolFilter && allowedSchools.includes(chat.alumSchoolFilter) && student.school === chat.alumSchoolFilter);
}

function publicStudent(student, options = {}) {
  const score = qScoreFor(student, options.qScoreCategory);
  return {
    id: student.id,
    name: student.name,
    school: options.revealSchool ? student.school : null,
    schoolHidden: !options.revealSchool,
    careerInterests: student.careerInterests || [],
    reliabilityScore: student.reliabilityScore,
    verifiedProfileScore: student.verifiedProfileScore,
    verifiedGpa: student.verifiedGpa,
    verifiedCoursework: student.verifiedCoursework || [],
    qScore: score,
    certifications: student.certifications || [],
    projects: student.projects || [],
    badges: student.badges || [],
    shortBio: student.shortBio,
    resumeUploaded: Boolean(student.resumeUploaded),
    transcriptStatus: student.transcriptStatus || "self_reported"
  };
}

function publicProfessional(professional) {
  if (!professional) return null;
  return {
    id: professional.id,
    name: professional.name,
    company: professional.company,
    title: professional.title,
    industry: professional.industry,
    roleCategory: professional.roleCategory,
    careerAreas: professional.careerAreas || [],
    workLocation: professional.workLocation,
    undergraduateSchool: professional.undergraduateSchool || "",
    graduateSchool: professional.graduateSchool || "",
    graduateDegree: professional.graduateDegree || "",
    highSchool: professional.highSchool || "",
    openToReferrals: professional.openToReferrals,
    openToFollowups: professional.openToFollowups,
    foundingProfessional: professional.foundingProfessional,
    reliabilityScore: professional.reliabilityScore,
    chatsHosted: professional.chatsHosted,
    studentsHelped: professional.studentsHelped,
    status: professional.status,
    badges: professional.badges || []
  };
}

function publicChat(db, chat, options = {}) {
  const host = findProfessional(db, chat.hostProfessionalId);
  const applications = db.applications.filter(app => app.chatId === chat.id);
  const accepted = applications.filter(app => app.status === "accepted" || app.status === "completed").length;
  const revealLocation = options.revealLocation || chat.locationVisibility === "public";
  return {
    ...chat,
    host: publicProfessional(host),
    location: revealLocation ? chat.location : "Hidden until accepted",
    locationHidden: !revealLocation,
    applicationCount: applications.length,
    acceptedCount: accepted,
    spotsRemaining: chat.unlimitedSpots ? null : Math.max(Number(chat.maxStudents || 0) - accepted, 0)
  };
}

function applicantPayload(db, application, professionalId) {
  const chat = findChat(db, application.chatId);
  const professional = findProfessional(db, professionalId || chat.hostProfessionalId);
  const student = findStudent(db, application.studentId);
  const revealSchool = canRevealSchool(chat, professional, student, application);
  return {
    ...application,
    student: publicStudent(student, { revealSchool, qScoreCategory: chat.qScoreCategory }),
    onWatchlist: Boolean(watchlistEntry(db, professional.id, student.id))
  };
}

function safeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

function profileIdForSupabaseUser(role, id) {
  return `${role === "professional" ? "pro" : "stu"}_${String(id || "").replace(/[^a-zA-Z0-9]/g, "").slice(0, 18)}`;
}

function supabaseSessionPayload(authUser, role, fallback = {}) {
  const metadata = authUser && authUser.user_metadata ? authUser.user_metadata : {};
  const profileId = metadata.profileId || profileIdForSupabaseUser(role, authUser && authUser.id);
  const email = normalizeEmail(authUser && authUser.email);
  const firstName = metadata.firstName || fallback.firstName || "";
  const lastName = metadata.lastName || fallback.lastName || "";
  const fullName = [firstName, lastName].filter(Boolean).join(" ") || metadata.name || email.split("@")[0];
  const user = {
    id: authUser && authUser.id,
    role,
    email,
    emailVerified: Boolean(authUser && authUser.email_confirmed_at),
    profileId,
    createdAt: authUser && authUser.created_at,
    provider: "supabase"
  };

  if (role === "student") {
    return {
      ok: true,
      user,
      profile: {
        id: profileId,
        name: fullName,
        school: metadata.school || fallback.school || "",
        schoolHidden: false,
        careerInterests: listFrom(metadata.careerInterests || fallback.careerInterests),
        reliabilityScore: 100,
        verifiedProfileScore: 25,
        verifiedGpa: metadata.verifiedGpa || "",
        verifiedCoursework: listFrom(metadata.verifiedCoursework || []),
        qScore: null,
        certifications: listFrom(metadata.certifications || []),
        projects: listFrom(metadata.projects || []),
        badges: listFrom(metadata.badges || ["Profile Created"]),
        shortBio: metadata.shortBio || fallback.shortBio || "",
        resumeUploaded: false,
        transcriptStatus: "self_reported"
      }
    };
  }

  return {
    ok: true,
    user,
    profile: {
      id: profileId,
      name: fullName,
      company: metadata.company || fallback.company || "",
      title: metadata.title || fallback.title || "",
      industry: metadata.industry || fallback.industry || "Finance",
      roleCategory: metadata.roleCategory || fallback.roleCategory || "",
      careerAreas: listFrom(metadata.careerAreas || fallback.careerAreas),
      workLocation: metadata.workLocation || fallback.workLocation || "Boston, MA",
      undergraduateSchool: metadata.undergraduateSchool || fallback.undergraduateSchool || "",
      graduateSchool: metadata.graduateSchool || fallback.graduateSchool || "",
      graduateDegree: metadata.graduateDegree || fallback.graduateDegree || "",
      highSchool: metadata.highSchool || fallback.highSchool || "",
      openToReferrals: Boolean(metadata.openToReferrals || fallback.openToReferrals),
      openToFollowups: metadata.openToFollowups !== undefined ? Boolean(metadata.openToFollowups) : Boolean(fallback.openToFollowups),
      foundingProfessional: Boolean(metadata.foundingProfessional || fallback.foundingProfessional),
      reliabilityScore: 100,
      chatsHosted: 0,
      studentsHelped: 0,
      status: "needs_review",
      badges: listFrom(metadata.badges || ["Profile Created"])
    }
  };
}

function sessionPayload(db, user) {
  const profile = user.role === "student"
    ? publicStudent(findStudent(db, user.profileId), { revealSchool: true })
    : publicProfessional(findProfessional(db, user.profileId));
  return { ok: true, user: safeUser(user), profile };
}

function createNotification(db, userId, title, message, meta = {}) {
  if (!userId) return null;
  const notification = {
    id: makeId("ntf"),
    userId,
    title,
    message,
    meta,
    read: false,
    createdAt: now()
  };
  db.notifications.push(notification);
  return notification;
}

function userForProfile(db, profileId) {
  return db.users.find(user => user.profileId === profileId);
}

function locationLooksUnsafe(location) {
  const text = String(location || "").toLowerCase();
  return /\b(home|apartment|private residence|my place|house)\b/.test(text);
}

function adjustReliability(db, userId, status) {
  const user = db.users.find(item => item.id === userId);
  if (!user) return;
  const deltaByStatus = {
    completed: 1,
    late: -3,
    canceled_late: -5,
    no_show: -15
  };
  const delta = deltaByStatus[status] || 0;
  if (!delta) return;
  const collection = user.role === "student" ? db.students : db.professionals;
  const profile = collection.find(item => item.id === user.profileId);
  if (profile) profile.reliabilityScore = Math.max(0, Math.min(100, Number(profile.reliabilityScore || 100) + delta));
}

async function handleApi(req, res, url) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    res.end();
    return;
  }

  const method = req.method;
  const pathname = url.pathname;
  const body = ["POST", "PATCH", "PUT"].includes(method) ? await readBody(req) : {};

  if (method === "GET" && pathname === "/api/health") {
    const db = readDb();
    sendJson(res, 200, { ok: true, service: "cernova-api", updatedAt: db.updatedAt });
    return;
  }

  if (method === "GET" && pathname === "/api/demo/state") {
    const db = readDb();
    sendJson(res, 200, {
      ok: true,
      counts: {
        users: db.users.length,
        students: db.students.length,
        professionals: db.professionals.length,
        chats: db.chats.length,
        applications: db.applications.length,
        watchlist: db.watchlist.length,
        referrals: db.referrals.length
      }
    });
    return;
  }

if (method === "POST" && pathname === "/api/waitlist") {
  const name = String(body.name || "").trim();
  const email = normalizeEmail(body.email);
  const careerSelections = listFrom(body.interests || body.careerSelections || body.careerInterest || body.interest);
  const accountType = body.type === "professional" ? "professional" : "student";
  const schoolOrCompany = String(body.org || "").trim();
  const careerInterest = careerSelections.join(", ");

  if (!name || !validEmail(email)) {
    sendJson(res, 400, {
      ok: false,
      error: "Name and valid email are required"
    });
    return;
  }

  // If Supabase is configured, save the waitlist entry there.
  if (supabase) {
    const { error: insertError } = await supabase
      .from("waitlist_entries")
      .insert({
        name,
        email,
        account_type: accountType,
        school_or_company: schoolOrCompany,
        career_selections: careerSelections,
        career_interest: careerInterest
      });

    if (insertError) {
      if (insertError.code === "23505") {
        sendJson(res, 409, {
          ok: false,
          error: "duplicate"
        });
        return;
      }

      sendJson(res, 500, {
        ok: false,
        error: "Database insert failed",
        details: insertError.message
      });
      return;
    }

    sendJson(res, 201, {
      ok: true,
      count: null,
      entry: {
        id: null,
        count: null,
        name,
        email,
        accountType,
        schoolOrCompany,
        careerSelections,
        careerInterest,
        createdAt: now()
      }
    });
    return;
  }

  // Fallback: if Supabase is not configured, save to local JSON.
  const result = withDb(db => {
    if (db.waitlist.some(entry => normalizeEmail(entry.email) === email)) {
      return {
        status: 409,
        payload: {
          ok: false,
          error: "duplicate"
        }
      };
    }

    const entry = {
      id: makeId("wait"),
      count: db.waitlist.length + 1,
      name,
      email,
      accountType,
      schoolOrCompany,
      careerSelections,
      careerInterest,
      createdAt: now()
    };

    db.waitlist.push(entry);

    return {
      status: 201,
      payload: {
        ok: true,
        count: entry.count,
        entry
      }
    };
  });

  sendJson(res, result.status, result.payload);
  return;
}

  if (method === "POST" && pathname === "/api/auth/signup") {
    const email = normalizeEmail(body.email);
    const role = body.role === "professional" ? "professional" : "student";
    if (!validEmail(email)) {
      sendJson(res, 400, { ok: false, error: "Valid email is required" });
      return;
    }
    if (supabase) {
      const profileId = profileIdForSupabaseUser(role, email);
      const metadata = {
        provider: "supabase",
        role,
        profileId,
        firstName: String(body.firstName || "").trim(),
        lastName: String(body.lastName || "").trim(),
        school: String(body.school || "").trim(),
        major: String(body.major || "").trim(),
        graduationYear: String(body.graduationYear || "").trim(),
        location: String(body.location || "Boston, MA").trim(),
        careerInterests: listFrom(body.careerInterests || body.careerInterest),
        shortBio: String(body.shortBio || "").trim(),
        company: String(body.company || "").trim(),
        title: String(body.title || "").trim(),
        industry: String(body.industry || "Finance").trim(),
        roleCategory: String(body.roleCategory || "").trim(),
        careerAreas: listFrom(body.careerAreas || body.roleCategory),
        workLocation: String(body.workLocation || "Boston, MA").trim(),
        undergraduateSchool: String(body.undergraduateSchool || "").trim(),
        graduateSchool: body.attendedGraduateSchool ? String(body.graduateSchool || "").trim() : "",
        graduateDegree: body.attendedGraduateSchool ? String(body.graduateDegree || "").trim() : "",
        highSchool: String(body.highSchool || "").trim(),
        openToReferrals: Boolean(body.openToReferrals),
        openToFollowups: Boolean(body.openToFollowups)
      };
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password: String(body.password || ""),
        options: { data: metadata }
      });

      if (signUpError) {
        const status = /registered|exists|duplicate/i.test(signUpError.message) ? 409 : 400;
        sendJson(res, status, { ok: false, error: signUpError.message });
        return;
      }

      sendJson(res, 201, supabaseSessionPayload(data.user, role, metadata));
      return;
    }

    const result = withDb(db => {
      if (db.users.some(user => normalizeEmail(user.email) === email)) {
        return { status: 409, payload: { ok: false, error: "Email already exists" } };
      }
      const user = {
        id: makeId("usr"),
        role,
        email,
        emailVerified: false,
        passwordHash: body.password ? hashPassword(body.password) : undefined,
        profileId: "",
        createdAt: now()
      };
      if (role === "student") {
        const careerInterests = listFrom(body.careerInterests || body.careerInterest);
        const student = {
          id: makeId("stu"),
          userId: user.id,
          name: [body.firstName, body.lastName].filter(Boolean).join(" ") || email.split("@")[0],
          preferredName: body.firstName || "",
          school: String(body.school || "").trim(),
          schoolEmail: email,
          backupEmail: String(body.backupEmail || "").trim(),
          major: String(body.major || "").trim(),
          graduationYear: String(body.graduationYear || "").trim(),
          location: String(body.location || "Boston, MA").trim(),
          careerInterests,
          shortBio: String(body.shortBio || "").trim(),
          reliabilityScore: 100,
          verifiedProfileScore: 25,
          verifiedGpa: "",
          verifiedCoursework: [],
          qScores: [],
          certifications: [],
          projects: [],
          badges: ["Profile Created"],
          transcriptStatus: "self_reported",
          resumeUploaded: false,
          publicProfileEnabled: false
        };
        user.profileId = student.id;
        db.students.push(student);
      } else {
        const careerAreas = listFrom(body.careerAreas || body.roleCategory);
        const professional = {
          id: makeId("pro"),
          userId: user.id,
          name: [body.firstName, body.lastName].filter(Boolean).join(" ") || email.split("@")[0],
          company: String(body.company || "").trim(),
          title: String(body.title || "").trim(),
          industry: String(body.industry || "Finance").trim(),
          roleCategory: String(body.roleCategory || careerAreas[0] || "").trim(),
          careerAreas,
          workLocation: String(body.workLocation || "Boston, MA").trim(),
          companyEmail: email,
          linkedIn: String(body.linkedIn || "").trim(),
          undergraduateSchool: String(body.undergraduateSchool || "").trim(),
          graduateSchool: body.attendedGraduateSchool ? String(body.graduateSchool || "").trim() : "",
          graduateDegree: body.attendedGraduateSchool ? String(body.graduateDegree || "").trim() : "",
          highSchool: String(body.highSchool || "").trim(),
          openToReferrals: Boolean(body.openToReferrals),
          openToFollowups: Boolean(body.openToFollowups),
          foundingProfessional: Boolean(body.foundingProfessional),
          reliabilityScore: 100,
          chatsHosted: 0,
          studentsHelped: 0,
          status: email.includes("@") && !/(gmail|yahoo|hotmail|icloud)\.com$/.test(email.split("@")[1]) ? "approved" : "needs_review",
          badges: ["Profile Created"]
        };
        user.profileId = professional.id;
        db.professionals.push(professional);
      }
      db.users.push(user);
      return { status: 201, payload: sessionPayload(db, user) };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "POST" && pathname === "/api/auth/login") {
    const email = normalizeEmail(body.email);
    const role = body.role === "professional" ? "professional" : "student";
    if (!validEmail(email)) {
      sendJson(res, 400, { ok: false, error: "Valid email is required" });
      return;
    }
    if (supabase) {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: String(body.password || "")
      });

      if (signInError) {
        sendJson(res, 401, { ok: false, error: signInError.message || "Invalid credentials" });
        return;
      }

      const userRole = data.user && data.user.user_metadata && data.user.user_metadata.role
        ? data.user.user_metadata.role
        : role;
      sendJson(res, 200, supabaseSessionPayload(data.user, userRole));
      return;
    }

    const result = withDb(db => {
      let user = db.users.find(item => normalizeEmail(item.email) === email);
      if (user && user.passwordHash && body.password && !verifyPassword(body.password, user.passwordHash)) {
        return { status: 401, payload: { ok: false, error: "Invalid credentials" } };
      }
      if (!user) {
        const created = handleDemoAccount(db, role, email);
        user = created.user;
      }
      return { status: 200, payload: sessionPayload(db, user) };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "GET" && pathname === "/api/chats") {
    const db = readDb();
    const career = url.searchParams.get("career");
    const format = url.searchParams.get("format");
    let chats = db.chats.filter(chat => chat.status !== "archived");
    if (career) chats = chats.filter(chat => chat.careerPath === career || chat.qScoreCategory === career);
    if (format) chats = chats.filter(chat => chat.format === format);
    sendJson(res, 200, { ok: true, chats: chats.map(chat => publicChat(db, chat)) });
    return;
  }

  if (method === "POST" && pathname === "/api/chats") {
    const result = withDb(db => {
      const professionalId = body.professionalId || "pro_james";
      const professional = findProfessional(db, professionalId);
      if (!professional) return { status: 404, payload: { ok: false, error: "Professional not found" } };
      if (!String(body.title || "").trim()) return { status: 400, payload: { ok: false, error: "Chat title is required" } };
      if (locationLooksUnsafe(body.location)) return { status: 400, payload: { ok: false, error: "Private homes or unclear private locations are not allowed" } };
      const chat = {
        id: makeId("chat"),
        slug: String(body.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || makeId("chat"),
        hostProfessionalId: professionalId,
        title: String(body.title).trim(),
        industry: String(body.industry || "Finance").trim(),
        careerPath: String(body.careerPath || "").trim(),
        qScoreCategory: String(body.qScoreCategory || body.careerPath || "").trim(),
        date: String(body.date || "").trim(),
        time: String(body.time || "").trim(),
        durationMinutes: Number(body.durationMinutes || 30),
        format: String(body.format || "1-on-1").trim(),
        location: String(body.location || "").trim(),
        locationVisibility: body.locationVisibility === "public" ? "public" : "hidden_until_accepted",
        maxStudents: Math.max(1, Number(body.maxStudents || 1)),
        unlimitedSpots: Boolean(body.unlimitedSpots),
        selectionMode: body.selectionMode === "first_come" ? "first_come" : "handpick",
        minQScore: body.minQScore === "" || body.minQScore == null ? null : Number(body.minQScore),
        alumSchoolFilter: String(body.alumSchoolFilter || "").trim(),
        highSchoolFilter: String(body.highSchoolFilter || "").trim(),
        description: String(body.description || "").trim(),
        preparation: String(body.preparation || "").trim(),
        followupsPossible: Boolean(body.followupsPossible),
        referralsPossible: Boolean(body.referralsPossible),
        pitchEnabled: body.pitchEnabled !== false,
        status: "open",
        createdAt: now()
      };
      db.chats.push(chat);
      professional.chatsHosted = Number(professional.chatsHosted || 0) + 1;
      db.users.filter(user => user.role === "student").forEach(user => {
        createNotification(db, user.id, "New coffee chat", `${professional.name} posted ${chat.title}.`, { chatId: chat.id });
      });
      return { status: 201, payload: { ok: true, chat: publicChat(db, chat) } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  const chatApplicationMatch = pathname.match(/^\/api\/chats\/([^/]+)\/applications$/);
  if (method === "POST" && chatApplicationMatch) {
    const chatKey = chatApplicationMatch[1];
    const result = withDb(db => {
      const chat = findChat(db, chatKey);
      if (!chat) return { status: 404, payload: { ok: false, error: "Chat not found" } };
      const studentId = body.studentId || "stu_kenshin";
      const student = findStudent(db, studentId);
      if (!student) return { status: 404, payload: { ok: false, error: "Student not found" } };
      if (db.applications.some(app => app.chatId === chat.id && app.studentId === studentId)) {
        return { status: 409, payload: { ok: false, error: "Application already submitted" } };
      }
      const pitch = String(body.pitch || "I am interested in this chat and prepared to come with specific questions.").trim();
      if (pitch.length > 300) return { status: 400, payload: { ok: false, error: "Pitch must be 300 characters or less" } };
      const application = {
        id: makeId("app"),
        chatId: chat.id,
        studentId,
        status: chat.selectionMode === "first_come" ? "accepted" : "under_review",
        pitch,
        question: String(body.question || "").trim(),
        qScoreAttached: qScoreFor(student, chat.qScoreCategory),
        projectsAttached: (student.projects || []).slice(0, 3),
        certificationsAttached: (student.certifications || []).slice(0, 3),
        createdAt: now()
      };
      db.applications.push(application);
      const hostUser = userForProfile(db, chat.hostProfessionalId);
      createNotification(db, hostUser && hostUser.id, "New applicant", `${student.name} applied to ${chat.title}.`, { chatId: chat.id, applicationId: application.id });
      return { status: 201, payload: { ok: true, application: applicantPayload(db, application, chat.hostProfessionalId) } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  const applicantListMatch = pathname.match(/^\/api\/chats\/([^/]+)\/applicants$/);
  if (method === "GET" && applicantListMatch) {
    const db = readDb();
    const chat = findChat(db, applicantListMatch[1]);
    if (!chat) return error(res, 404, "Chat not found");
    const professionalId = url.searchParams.get("professionalId") || chat.hostProfessionalId;
    const sort = url.searchParams.get("sort") || "qscore";
    const applicants = db.applications
      .filter(app => app.chatId === chat.id)
      .map(app => applicantPayload(db, app, professionalId));
    applicants.sort((a, b) => sortApplicants(a, b, sort));
    sendJson(res, 200, { ok: true, applicants });
    return;
  }

  const applicationStatusMatch = pathname.match(/^\/api\/applications\/([^/]+)$/);
  if (method === "PATCH" && applicationStatusMatch) {
    const result = withDb(db => {
      const application = db.applications.find(app => app.id === applicationStatusMatch[1]);
      if (!application) return { status: 404, payload: { ok: false, error: "Application not found" } };
      const allowed = ["under_review", "accepted", "declined", "waitlisted", "completed"];
      if (!allowed.includes(body.status)) return { status: 400, payload: { ok: false, error: "Invalid application status" } };
      application.status = body.status;
      application.updatedAt = now();
      const chat = findChat(db, application.chatId);
      const studentUser = userForProfile(db, application.studentId);
      if (body.status === "accepted") {
        createNotification(db, studentUser && studentUser.id, "Application accepted", `You were accepted to ${chat.title}. Location is now available.`, { chatId: chat.id, location: chat.location });
      }
      if (body.status === "declined") {
        createNotification(db, studentUser && studentUser.id, "Application update", `Your application to ${chat.title} was not selected.`, { chatId: chat.id });
      }
      return { status: 200, payload: { ok: true, application: applicantPayload(db, application, chat.hostProfessionalId) } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "POST" && pathname === "/api/watchlist") {
    const result = withDb(db => {
      const professionalId = body.professionalId || "pro_james";
      const studentId = body.studentId;
      if (!findProfessional(db, professionalId) || !findStudent(db, studentId)) {
        return { status: 404, payload: { ok: false, error: "Professional or student not found" } };
      }
      let entry = watchlistEntry(db, professionalId, studentId);
      if (entry) {
        entry.note = body.note || entry.note;
        entry.updatedAt = now();
      } else {
        entry = {
          id: makeId("watch"),
          professionalId,
          studentId,
          note: String(body.note || "").trim(),
          createdAt: now()
        };
        db.watchlist.push(entry);
      }
      return { status: 200, payload: { ok: true, entry } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  const watchlistMatch = pathname.match(/^\/api\/professionals\/([^/]+)\/watchlist$/);
  if (method === "GET" && watchlistMatch) {
    const db = readDb();
    const professionalId = watchlistMatch[1];
    const entries = db.watchlist
      .filter(entry => entry.professionalId === professionalId)
      .map(entry => ({ ...entry, student: publicStudent(findStudent(db, entry.studentId), { revealSchool: false }) }));
    sendJson(res, 200, { ok: true, watchlist: entries });
    return;
  }

  if (method === "POST" && pathname === "/api/notes") {
    const result = withDb(db => {
      const professionalId = body.professionalId || "pro_james";
      const studentId = body.studentId;
      const noteText = String(body.note || "").trim();
      if (!noteText) return { status: 400, payload: { ok: false, error: "Note is required" } };
      if (!findProfessional(db, professionalId) || !findStudent(db, studentId)) {
        return { status: 404, payload: { ok: false, error: "Professional or student not found" } };
      }
      const note = {
        id: makeId("note"),
        professionalId,
        studentId,
        note: noteText,
        sharedInReferral: Boolean(body.sharedInReferral),
        createdAt: now()
      };
      db.notes.push(note);
      return { status: 201, payload: { ok: true, note } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "POST" && pathname === "/api/referrals") {
    const result = withDb(db => {
      const fromProfessionalId = body.fromProfessionalId || "pro_james";
      const studentId = body.studentId;
      if (!findProfessional(db, fromProfessionalId) || !findStudent(db, studentId)) {
        return { status: 404, payload: { ok: false, error: "Professional or student not found" } };
      }
      const referral = {
        id: makeId("ref"),
        fromProfessionalId,
        toProfessionalId: body.toProfessionalId || "",
        toProfessionalEmail: normalizeEmail(body.toProfessionalEmail || ""),
        studentId,
        note: String(body.note || "").trim(),
        reason: String(body.reason || "").trim(),
        highlights: body.highlights || [],
        status: "sent",
        createdAt: now()
      };
      db.referrals.push(referral);
      const studentUser = userForProfile(db, studentId);
      createNotification(db, studentUser && studentUser.id, "Professional referral", "A professional referral was created from your profile.", { referralId: referral.id });
      return { status: 201, payload: { ok: true, referral } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "POST" && pathname === "/api/followups") {
    const result = withDb(db => {
      const followup = {
        id: makeId("fol"),
        professionalId: body.professionalId || "pro_james",
        studentId: body.studentId,
        chatId: body.chatId || "",
        channel: body.channel || "platform",
        note: String(body.note || "").trim(),
        status: "invited",
        createdAt: now()
      };
      if (!findProfessional(db, followup.professionalId) || !findStudent(db, followup.studentId)) {
        return { status: 404, payload: { ok: false, error: "Professional or student not found" } };
      }
      db.followups.push(followup);
      const studentUser = userForProfile(db, followup.studentId);
      createNotification(db, studentUser && studentUser.id, "Follow-up invite", "A professional invited you to a follow-up chat.", { followupId: followup.id });
      return { status: 201, payload: { ok: true, followup } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "POST" && pathname === "/api/checkins") {
    const result = withDb(db => {
      const checkin = {
        id: makeId("chk"),
        chatId: body.chatId,
        userId: body.userId,
        status: body.status || "completed",
        method: body.method || "manual",
        createdAt: now()
      };
      if (!findChat(db, checkin.chatId)) return { status: 404, payload: { ok: false, error: "Chat not found" } };
      if (!db.users.find(user => user.id === checkin.userId)) return { status: 404, payload: { ok: false, error: "User not found" } };
      db.checkins.push(checkin);
      adjustReliability(db, checkin.userId, checkin.status);
      return { status: 201, payload: { ok: true, checkin } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "POST" && pathname === "/api/feedback") {
    const result = withDb(db => {
      const feedback = {
        id: makeId("fb"),
        chatId: body.chatId,
        fromUserId: body.fromUserId,
        toUserId: body.toUserId,
        categories: body.categories || {},
        privateComment: String(body.privateComment || "").trim(),
        reportType: body.reportType || "",
        createdAt: now()
      };
      db.feedback.push(feedback);
      if (feedback.reportType) {
        db.adminFlags.push({
          id: makeId("flag"),
          type: "safety_report",
          subjectId: feedback.toUserId,
          reason: feedback.reportType,
          status: "needs_review",
          createdAt: now()
        });
      }
      return { status: 201, payload: { ok: true, feedback } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  const notificationsMatch = pathname.match(/^\/api\/users\/([^/]+)\/notifications$/);
  if (method === "GET" && notificationsMatch) {
    const db = readDb();
    const notifications = db.notifications
      .filter(notification => notification.userId === notificationsMatch[1])
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    sendJson(res, 200, { ok: true, notifications });
    return;
  }

  const studentMatch = pathname.match(/^\/api\/students\/([^/]+)$/);
  if (method === "GET" && studentMatch) {
    const db = readDb();
    const student = findStudent(db, studentMatch[1]);
    if (!student) return error(res, 404, "Student not found");
    sendJson(res, 200, { ok: true, student: publicStudent(student, { revealSchool: url.searchParams.get("revealSchool") === "true" }) });
    return;
  }

  const transcriptMatch = pathname.match(/^\/api\/students\/([^/]+)\/verifications\/transcript$/);
  if (method === "POST" && transcriptMatch) {
    const result = withDb(db => {
      const student = findStudent(db, transcriptMatch[1]);
      if (!student) return { status: 404, payload: { ok: false, error: "Student not found" } };
      student.verifiedGpa = String(body.gpa || student.verifiedGpa || "").trim();
      student.verifiedCoursework = Array.isArray(body.coursework) ? body.coursework.map(String) : student.verifiedCoursework;
      student.transcriptStatus = "verified";
      student.verifiedProfileScore = Math.min(100, Number(student.verifiedProfileScore || 0) + 20);
      return { status: 200, payload: { ok: true, student: publicStudent(student, { revealSchool: true }) } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  const projectMatch = pathname.match(/^\/api\/students\/([^/]+)\/projects$/);
  if (method === "POST" && projectMatch) {
    const result = withDb(db => {
      const student = findStudent(db, projectMatch[1]);
      if (!student) return { status: 404, payload: { ok: false, error: "Student not found" } };
      const title = String(body.title || "").trim();
      if (!title) return { status: 400, payload: { ok: false, error: "Project title is required" } };
      student.projects = student.projects || [];
      student.projects.push(title);
      student.verifiedProfileScore = Math.min(100, Number(student.verifiedProfileScore || 0) + 5);
      return { status: 201, payload: { ok: true, projects: student.projects } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  const certificationMatch = pathname.match(/^\/api\/students\/([^/]+)\/certifications$/);
  if (method === "POST" && certificationMatch) {
    const result = withDb(db => {
      const student = findStudent(db, certificationMatch[1]);
      if (!student) return { status: 404, payload: { ok: false, error: "Student not found" } };
      const title = String(body.title || "").trim();
      if (!title) return { status: 400, payload: { ok: false, error: "Certification title is required" } };
      student.certifications = student.certifications || [];
      student.certifications.push(title);
      student.verifiedProfileScore = Math.min(100, Number(student.verifiedProfileScore || 0) + 5);
      return { status: 201, payload: { ok: true, certifications: student.certifications } };
    });
    sendJson(res, result.status, result.payload);
    return;
  }

  if (method === "GET" && pathname === "/api/admin/metrics") {
    const db = readDb();
    sendJson(res, 200, { ok: true, metrics: metrics(db) });
    return;
  }

  if (method === "GET" && pathname === "/api/admin/flags") {
    const db = readDb();
    sendJson(res, 200, { ok: true, flags: db.adminFlags });
    return;
  }

  error(res, 404, "API route not found");
}

function handleDemoAccount(db, role, email) {
  const user = {
    id: makeId("usr"),
    role,
    email,
    emailVerified: false,
    profileId: "",
    createdAt: now()
  };
  const local = email.split("@")[0].replace(/[._-]+/g, " ");
  const name = local.replace(/\b\w/g, char => char.toUpperCase());
  if (role === "student") {
    const student = {
      id: makeId("stu"),
      userId: user.id,
      name,
      preferredName: name.split(" ")[0],
      school: "",
      schoolEmail: email,
      backupEmail: "",
      major: "",
      graduationYear: "",
      location: "Boston, MA",
      careerInterests: [],
      shortBio: "",
      reliabilityScore: 100,
      verifiedProfileScore: 20,
      verifiedGpa: "",
      verifiedCoursework: [],
      qScores: [],
      certifications: [],
      projects: [],
      badges: ["Profile Created"],
      transcriptStatus: "self_reported",
      resumeUploaded: false,
      publicProfileEnabled: false
    };
    user.profileId = student.id;
    db.students.push(student);
  } else {
    const professional = {
      id: makeId("pro"),
      userId: user.id,
      name,
      company: "",
      title: "",
      industry: "Finance",
      roleCategory: "",
      careerAreas: [],
      workLocation: "Boston, MA",
      companyEmail: email,
      linkedIn: "",
      undergraduateSchool: "",
      graduateSchool: "",
      graduateDegree: "",
      highSchool: "",
      openToReferrals: false,
      openToFollowups: true,
      foundingProfessional: false,
      reliabilityScore: 100,
      chatsHosted: 0,
      studentsHelped: 0,
      status: "needs_review",
      badges: ["Profile Created"]
    };
    user.profileId = professional.id;
    db.professionals.push(professional);
  }
  db.users.push(user);
  return { user };
}

function sortApplicants(a, b, sort) {
  const scoreA = a.student.qScore ? Number(a.student.qScore.score || 0) : 0;
  const scoreB = b.student.qScore ? Number(b.student.qScore.score || 0) : 0;
  if (sort === "reliability") return Number(b.student.reliabilityScore || 0) - Number(a.student.reliabilityScore || 0);
  if (sort === "gpa") return Number(b.student.verifiedGpa || 0) - Number(a.student.verifiedGpa || 0);
  if (sort === "watchlist") return Number(b.onWatchlist) - Number(a.onWatchlist);
  if (sort === "created") return b.createdAt.localeCompare(a.createdAt);
  return scoreB - scoreA;
}

function metrics(db) {
  const completed = db.applications.filter(app => app.status === "completed").length;
  const accepted = db.applications.filter(app => ["accepted", "completed"].includes(app.status)).length;
  const studentNoShows = db.checkins.filter(check => check.status === "no_show" && (db.users.find(user => user.id === check.userId) || {}).role === "student").length;
  const professionalNoShows = db.checkins.filter(check => check.status === "no_show" && (db.users.find(user => user.id === check.userId) || {}).role === "professional").length;
  const proChatCounts = db.chats.reduce((acc, chat) => {
    acc[chat.hostProfessionalId] = (acc[chat.hostProfessionalId] || 0) + 1;
    return acc;
  }, {});
  return {
    northStar: {
      completedCoffeeChats: completed,
      target: 100
    },
    activeStudents: db.students.length,
    activeProfessionals: db.professionals.filter(pro => pro.status === "approved").length,
    coffeeChatPostsCreated: db.chats.length,
    studentApplications: db.applications.length,
    applicationToAcceptanceRate: db.applications.length ? accepted / db.applications.length : 0,
    coffeeChatCompletionRate: accepted ? completed / accepted : 0,
    studentNoShowRate: db.checkins.length ? studentNoShows / db.checkins.length : 0,
    professionalNoShowRate: db.checkins.length ? professionalNoShows / db.checkins.length : 0,
    repeatProfessionalRate: db.professionals.length
      ? Object.values(proChatCounts).filter(count => count > 1).length / db.professionals.length
      : 0,
    studentsAddedToTalentWatchlists: new Set(db.watchlist.map(entry => entry.studentId)).size,
    followUpChatsCreated: db.followups.length,
    professionalReferrals: db.referrals.length,
    adminFlagsOpen: db.adminFlags.filter(flag => flag.status !== "closed").length
  };
}

function serveStatic(req, res, url) {
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    sendText(res, 400, "Bad request");
    return;
  }

  if (pathname === "/") pathname = "/index.html";
  const filePath = path.resolve(ROOT, `.${pathname}`);
  const relative = path.relative(ROOT, filePath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    sendText(res, 403, "Forbidden");
    return;
  }
  const parts = relative.split(path.sep);
  if (parts.includes(".git") || parts.includes("data") || parts.includes("node_modules") || parts.some(part => part === ".env")) {
    sendText(res, 404, "Not found");
    return;
  }
  fs.readFile(filePath, (err, contents) => {
    if (err) {
      sendText(res, 404, "Not found");
      return;
    }
    const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-store"
    });
    res.end(contents);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    serveStatic(req, res, url);
  } catch (err) {
    const status = err.status || 500;
    error(res, status, status === 500 ? "Server error" : err.message);
  }
});

ensureDb();
server.listen(PORT, () => {
  console.log(`Cernova running at http://localhost:${PORT}`);
});
