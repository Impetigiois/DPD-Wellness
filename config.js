/* =====================================================================
   DPD Wellness — Agency Configuration
   ---------------------------------------------------------------------
   Edit THIS FILE to customize the app. No other code changes needed.
   After editing, bump CACHE_VERSION in sw.js so installed apps update.
   ===================================================================== */

window.APP_CONFIG = {
  agencyName: "DPD Wellness",
  agencyTagline: "Officer & Family Wellness Program",

  // Destination for "Send to Wellness Email" on the Wellness Points tab
  wellnessEmail: "wellness@agencydomain.org",

  // Home tab featured video (shows every day under the Pillar of the Day).
  // Set to null to hide. Per-pillar videos go in pillars.js.
  featuredVideo: { title: "DPD Wellness: overall", url: "https://youtube.com/shorts/X0CinhAyrcI" },

  // Support tab video for someone at a low point (set to null to hide)
  lowPointVideo: { title: "At a low point? Watch this", url: "https://youtube.com/shorts/XnjiprcNurg" },

  // Weekly activity tracker defaults (each officer can change their own goal)
  // 150 min/week of moderate activity is the CDC adult guideline.
  weeklyGoalMinutes: 150,
  weeklyGoalDays: 4,

  // Home tab "Quick links" (internal sites open in the browser; city login applies)
  quickLinks: [
    { name: "TeleStaff", detail: "Schedules & shift info", url: "https://dpdtelestaff.denvergov.org/login", icon: "📅" },
    { name: "Axon", detail: "Evidence search", url: "https://evidence.usa.axon.com/axon/evidence-search", icon: "📷" },
    { name: "Wellness site", detail: "DPDWeb resources", url: "https://denvercity.sharepoint.com/sites/dpd/Pages/Wellness.aspx", icon: "💙" },
    { name: "Peer support site", detail: "Brochure & roster", url: "https://denvercity.sharepoint.com/sites/dpd/SitePages/Peer%20Support.aspx", icon: "🤝" }
  ],

  // ---------------------------------------------------------------
  // Peer Support Team (placeholders — replace with real advisors)
  // phone/sms: digits only, include country code for best results
  // ---------------------------------------------------------------
  peerSupport: [
    { name: "Sgt. Alex Rivera",   role: "Peer Support Coordinator", phone: "+13035550101", note: "Days · Critical incidents" },
    { name: "Ofc. Jordan Kim",    role: "Peer Advisor",             phone: "+13035550102", note: "Swing shift · Family stress" },
    { name: "Det. Morgan Hayes",  role: "Peer Advisor",             phone: "+13035550103", note: "Graveyard · Substance & sleep" },
    { name: "Ret. Lt. Casey Brooks", role: "Retiree Peer Advisor",  phone: "+13035550104", note: "Retirement transition" }
  ],

  // ---------------------------------------------------------------
  // Clinical counseling partners
  // ---------------------------------------------------------------
  counseling: [
    {
      name: "Nicoletti-Flater Associates",
      desc: "Police & public-safety psychology specialists. Individual, couples and family counseling; critical incident support.",
      phone: "+13039891617", display: "303-989-1617",
      url: "https://nicolettiflater.com/",
      address: "3900 S. Wadsworth Blvd, Suite 370, Lakewood, CO 80235",
      badges: ["100% Confidential", "Free for Officers & Immediate Family"]
    },
    {
      name: "Code-4 Counseling",
      desc: "First-responder clinicians (many with lived experience). In-person/virtual therapy, EMDR, crisis intervention.",
      phone: "+13033512445", display: "303-351-2445",
      url: "https://www.code4counseling.com/",
      address: "Greenwood Village · Lakewood · Colorado Springs",
      badges: ["100% Confidential", "Free for Officers & Immediate Family"]
    }
  ],

  // ---------------------------------------------------------------
  // Health-plan behavioral health lines (verify against your plan /
  // the number on the back of your member ID card each plan year)
  // ---------------------------------------------------------------
  healthPlans: [
    {
      plan: "UnitedHealthcare",
      color: "#3b82f6",
      lines: [
        { label: "Behavioral Health / Mental Health", detail: "Call the Behavioral Health number printed on the back of your UHC member ID card for in-network therapists and prior authorization.", phone: null },
        { label: "Optum Behavioral Care (UHC's behavioral partner)", detail: "Schedule therapy or psychiatry", phone: "+18776220013", display: "1-877-622-0013" },
        { label: "UHC Member Services (24/7)", detail: "General member help", phone: "+18005235800", display: "1-800-523-5800" }
      ],
      links: [
        { label: "Find a provider — liveandworkwell.com", url: "https://www.liveandworkwell.com/" },
        { label: "UHC Mental Health resources", url: "https://www.uhc.com/health-and-wellness/mental-health" }
      ]
    },
    {
      plan: "Kaiser Permanente (Colorado)",
      color: "#22c55e",
      lines: [
        { label: "Behavioral Health — Advice & Appointments", detail: "Self-referral; no PCP referral needed", phone: "+13034717700", display: "303-471-7700" },
        { label: "24/7 Advice & Care Line", detail: "Nurse advice, after-hours help", phone: "+13033384545", display: "303-338-4545" },
        { label: "Colorado Long Distance", detail: "Outside the metro area", phone: "+18002181059", display: "1-800-218-1059" }
      ],
      links: [
        { label: "KP Colorado — Get care", url: "https://healthy.kaiserpermanente.org/colorado/get-care" }
      ]
    }
  ],

  crisisLines: [
    { name: "988 Suicide & Crisis Lifeline", desc: "Call or text 24/7. Press 1 for Veterans.", phone: "988", sms: "988", display: "988" },
    { name: "Copline", desc: "Confidential line answered by retired officers. 24/7.", phone: "+18002675463", display: "1-800-COPLINE", url: "https://copline.org/" },
    { name: "Colorado Crisis Services", desc: "Call 24/7 or text TALK to 38255.", phone: "+18444938255", sms: "38255", smsBody: "TALK", display: "1-844-493-8255" }
  ],

  // ---------------------------------------------------------------
  // Events. Recurring rules keep the calendar fresh automatically.
  //   recur: { nth: 1-4 or -1 (last), weekday: 0=Sun..6=Sat }
  //   or   date: "YYYY-MM-DD" for one-time events
  //   start/end: "HH:MM" 24h local time
  // ---------------------------------------------------------------
  communityEvents: [
    { title: "Monthly Peer Coffee", icon: "☕", recur: { nth: 1, weekday: 3 }, start: "07:30", end: "08:30", location: "District 3 Community Room", desc: "Informal coffee with the Peer Support Team. All shifts welcome — no agenda, no paperwork." },
    { title: "Fitness Challenge Kickoff", icon: "🏋️", recur: { nth: 2, weekday: 1 }, start: "17:00", end: "18:00", location: "Academy Gym", desc: "Monthly team challenge. Log your workouts in the Wellness Points tab for credit." },
    { title: "5K Charity Run", icon: "🏃", recur: { nth: 3, weekday: 6 }, start: "08:00", end: "10:00", location: "Washington Park, Denver", desc: "Run, walk or ruck. Families and K9s welcome. Counts as an Organized Race." },
    { title: "Family BBQ", icon: "🍔", recur: { nth: -1, weekday: 0 }, start: "12:00", end: "15:00", location: "FOP Lodge Pavilion", desc: "Bring the family. Spouse support resources and counselors on site." },
    { title: "Graveyard Shift Wellness Huddle", icon: "🌙", recur: { nth: 2, weekday: 4 }, start: "05:30", end: "06:15", location: "Virtual (Teams)", desc: "Sleep, nutrition and decompression check-in built for night watch." }
  ],

  retirementEvents: [
    { title: "Pre-Retirement Planning Seminar", icon: "📋", recur: { nth: 2, weekday: 2 }, start: "13:00", end: "16:00", location: "HQ Training Room B", desc: "Pension options, DROP, retiree health and the timeline. Spouses strongly encouraged." },
    { title: "Pension & Financial Q&A (FPPA)", icon: "💵", recur: { nth: 4, weekday: 3 }, start: "10:00", end: "11:30", location: "Virtual", desc: "Ask benefits staff and a fee-only planner your questions. Bring your benefit estimate." },
    { title: "Retiree Breakfast", icon: "🍳", recur: { nth: 1, weekday: 5 }, start: "08:00", end: "09:30", location: "Retired Officers Assoc. Hall", desc: "Monthly retiree meetup. Active officers within 5 years of retirement are welcome." },
    { title: "LEOSA / HR-218 Qualification Day", icon: "🎯", recur: { nth: 3, weekday: 2 }, start: "09:00", end: "12:00", location: "Agency Range", desc: "Annual retired-officer firearms qualification for LEOSA carry credentials." },
    { title: "Second-Career Workshop", icon: "🧭", recur: { nth: 3, weekday: 4 }, start: "18:00", end: "19:30", location: "Virtual", desc: "Translating police skills into investigations, security, training, teaching and consulting." }
  ],

  // ---------------------------------------------------------------
  // Retirement connections (verify / replace with agency contacts)
  // ---------------------------------------------------------------
  retirementConnections: [
    { name: "FPPA — Fire & Police Pension Association of Colorado", desc: "Pension, DROP, benefit estimates, survivor options.", url: "https://www.fppaco.org/", phone: null },
    { name: "Agency HR — Retirement Desk", desc: "Separation paperwork, leave payouts, retiree ID.", phone: "+13035550110", display: "303-555-0110 (placeholder)" },
    { name: "Retiree Health Benefits", desc: "Retiree medical, dental, and Medicare transition at 65.", phone: "+13035550111", display: "303-555-0111 (placeholder)" },
    { name: "Retired Officers Association", desc: "Social events, mentorship and retiree advocacy.", phone: "+13035550112", display: "303-555-0112 (placeholder)" },
    { name: "Medicare.gov", desc: "Enrollment windows, Parts A/B/D, supplement plans.", url: "https://www.medicare.gov/" },
    { name: "Social Security (my Social Security)", desc: "Earnings record, WEP/GPO status, benefit estimates.", url: "https://www.ssa.gov/myaccount/" }
  ],

  retireeMentors: [
    { name: "Ret. Sgt. Pat Delgado", years: "28 yrs · Patrol & SWAT", focus: "Pension choices, staying active", phone: "+13035550120" },
    { name: "Ret. Det. Lee Thompson", years: "25 yrs · Investigations", focus: "Second career in investigations", phone: "+13035550121" },
    { name: "Ret. Cmdr. Sam Ortiz", years: "31 yrs · Command staff", focus: "Identity after the badge, family", phone: "+13035550122" }
  ]
};
