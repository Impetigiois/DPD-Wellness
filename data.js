/* Static content & libraries used by app.js */

/* ---------------- Exercise library ----------------
   axial:true = spinal loading; skipped for Low-Back Friendly plans */
window.EXERCISES = {
  gym: {
    squat:  [{ n: "Back Squat", axial: true }, { n: "Front Squat", axial: true }, { n: "Goblet Squat" }, { n: "Leg Press" }, { n: "Belt Squat" }, { n: "Safety-Bar Box Squat", axial: true }],
    hinge:  [{ n: "Trap-Bar Deadlift", axial: true }, { n: "Romanian Deadlift", axial: true }, { n: "Barbell Hip Thrust" }, { n: "Cable Pull-Through" }, { n: "Conventional Deadlift", axial: true }, { n: "Seated Leg Curl" }],
    hpush:  [{ n: "Bench Press" }, { n: "Incline Dumbbell Press" }, { n: "Weighted Push-Up" }, { n: "Machine Chest Press" }],
    hpull:  [{ n: "Chest-Supported Row" }, { n: "Seated Cable Row" }, { n: "One-Arm Dumbbell Row" }, { n: "Barbell Bent-Over Row", axial: true }],
    vpush:  [{ n: "Standing Overhead Press", axial: true }, { n: "Landmine Press" }, { n: "Seated Dumbbell Shoulder Press" }, { n: "Half-Kneeling Cable Press" }],
    vpull:  [{ n: "Pull-Up" }, { n: "Lat Pulldown" }, { n: "Chin-Up" }, { n: "Neutral-Grip Pulldown" }],
    single: [{ n: "Rear-Foot-Elevated Split Squat" }, { n: "Walking Lunge" }, { n: "Dumbbell Step-Up" }, { n: "Reverse Lunge" }],
    core:   [{ n: "Pallof Press" }, { n: "Dead Bug" }, { n: "Side Plank" }, { n: "Ab Wheel Rollout" }, { n: "Bird Dog" }],
    carry:  [{ n: "Farmer Carry" }, { n: "Suitcase Carry" }, { n: "Front-Rack Kettlebell Carry" }],
    power:  [{ n: "Box Jump" }, { n: "Med Ball Chest Pass" }, { n: "Kettlebell Swing", axial: true }, { n: "Broad Jump" }]
  },
  minimal: {
    squat:  [{ n: "Goblet Squat" }, { n: "Dumbbell Front Squat", axial: true }, { n: "Kettlebell Box Squat" }, { n: "Heels-Elevated Goblet Squat" }],
    hinge:  [{ n: "Dumbbell Romanian Deadlift", axial: true }, { n: "Kettlebell Deadlift", axial: true }, { n: "Dumbbell Hip Thrust" }, { n: "Band Pull-Through" }, { n: "Single-Leg Dumbbell RDL" }],
    hpush:  [{ n: "Dumbbell Floor Press" }, { n: "Dumbbell Bench Press" }, { n: "Deficit Push-Up" }],
    hpull:  [{ n: "One-Arm Dumbbell Row" }, { n: "Chest-Supported Dumbbell Row" }, { n: "Band Row" }],
    vpush:  [{ n: "Half-Kneeling Dumbbell Press" }, { n: "Seated Dumbbell Press" }, { n: "Landmine Press" }],
    vpull:  [{ n: "Pull-Up" }, { n: "Chin-Up" }, { n: "Band-Assisted Pull-Up" }],
    single: [{ n: "Dumbbell Split Squat" }, { n: "Dumbbell Step-Up" }, { n: "Dumbbell Reverse Lunge" }],
    core:   [{ n: "Dead Bug" }, { n: "Side Plank" }, { n: "Band Pallof Press" }, { n: "Bird Dog" }],
    carry:  [{ n: "Dumbbell Farmer Carry" }, { n: "Kettlebell Suitcase Carry" }],
    power:  [{ n: "Kettlebell Swing", axial: true }, { n: "Jump Squat" }, { n: "Dumbbell Push Press", axial: true }, { n: "Broad Jump" }]
  },
  bw: {
    squat:  [{ n: "Tempo Air Squat (3s down)" }, { n: "Cossack Squat" }, { n: "Pistol Squat to Box" }, { n: "Wall Sit" }],
    hinge:  [{ n: "Single-Leg Glute Bridge" }, { n: "Assisted Nordic Hamstring Curl" }, { n: "Glute Bridge March" }, { n: "Bodyweight Single-Leg RDL" }],
    hpush:  [{ n: "Push-Up" }, { n: "Decline Push-Up" }, { n: "Archer Push-Up" }, { n: "Diamond Push-Up" }],
    hpull:  [{ n: "Inverted Row (bar or sturdy table)" }, { n: "Towel Door Row" }, { n: "Prone Y-T-W Raise" }],
    vpush:  [{ n: "Pike Push-Up" }, { n: "Feet-Elevated Pike Push-Up" }, { n: "Wall Handstand Hold" }],
    vpull:  [{ n: "Pull-Up (or Towel Door Row)" }, { n: "Chin-Up" }, { n: "Negative Pull-Up (5s lower)" }],
    single: [{ n: "Bulgarian Split Squat" }, { n: "Reverse Lunge" }, { n: "Step-Up (bench or curb)" }, { n: "Skater Squat" }],
    core:   [{ n: "Dead Bug" }, { n: "Side Plank" }, { n: "Hollow Hold" }, { n: "Bird Dog" }],
    carry:  [{ n: "Bear Crawl" }, { n: "Loaded Backpack Carry" }],
    power:  [{ n: "Broad Jump" }, { n: "Squat Jump" }, { n: "Plyo Push-Up" }, { n: "Burpee" }]
  }
};

window.FINISHERS = {
  gym:     ["Sled Push 6 × 20 m (walk back recovery)", "Assault Bike 8 × 15 s all-out / 45 s easy", "Rower 500 m × 4 (2 min rest)", "Dummy / Sled Drag 4 × 30 m"],
  minimal: ["EMOM 12: odd = 15 KB swings, even = 10 burpees", "Farmer Carry + Sprint medley: 40 m carry, 40 m sprint × 5", "DB Thruster 10 / Burpee 10 × 4 rounds", "Jump rope 10 × 30 s / 30 s rest"],
  bw:      ["Sprint 8 × 20 s / 40 s walk", "300-yard Shuttle (25 yd × 12) × 2, 5 min rest", "Burpee ladder 1-10 (walk 20 m between)", "Stair or hill repeats × 8"]
};

window.RUNS = {
  easy:      { name: "Easy Run + Strides",   rows: [["Easy run (Zone 2, conversational)", "30–40 min", "—"], ["Strides (smooth, fast, relaxed)", "6 × 20 s", "40 s walk"]] },
  intervals: { name: "Interval Session",     rows: [["Warm-up jog + drills", "10 min", "—"], ["400 m @ 5K pace", "6–8 reps", "90 s jog"], ["Cool-down jog", "10 min", "—"]] },
  tempo:     { name: "Tempo Run",            rows: [["Warm-up jog", "10 min", "—"], ["Tempo (comfortably hard, ~7/10)", "20–25 min", "—"], ["Cool-down jog", "10 min", "—"]] },
  long:      { name: "Long Run",             rows: [["Long easy run (add 5 min/week, cap +10%)", "45–75 min", "—"], ["Mobility: calves, hips, T-spine", "10 min", "—"]] }
};

/* ---------------- Retirement checklist ---------------- */
window.RETIRE_CHECKLIST = [
  { stage: "5+ Years Out", items: [
    ["r5-1", "Request an official pension benefit estimate (FPPA / plan administrator)"],
    ["r5-2", "Max out 457(b) deferred comp; use catch-up contributions after 50"],
    ["r5-3", "Build an emergency fund of 6–12 months of expenses"],
    ["r5-4", "Pay down high-interest debt; plan to retire mortgage or car loans"],
    ["r5-5", "Check your Social Security record & WEP/GPO impact at ssa.gov"],
    ["r5-6", "Start a hobby, certification or degree you can carry past the badge"],
    ["r5-7", "Annual physical + baseline cardiac and cancer screenings"]
  ]},
  { stage: "2–3 Years Out", items: [
    ["r2-1", "Meet a fee-only fiduciary financial planner (not commission-based)"],
    ["r2-2", "Understand DROP eligibility, deadlines and lump-sum options"],
    ["r2-3", "Compare retiree health options & costs through age 65"],
    ["r2-4", "Practice living on your projected retirement income for 6 months"],
    ["r2-5", "Talk with your spouse/partner about expectations: time, money, location"],
    ["r2-6", "Explore second-career interests; informational interviews with retirees"],
    ["r2-7", "Get any service-connected injuries documented and evaluated"]
  ]},
  { stage: "12 Months Out", items: [
    ["r1-1", "Choose your pension payout & survivor benefit option"],
    ["r1-2", "Confirm sick/vacation leave payout rules and timing"],
    ["r1-3", "Schedule a Pre-Retirement Planning Seminar (Retire tab → Calendar)"],
    ["r1-4", "Update will, beneficiaries, power of attorney, medical directive"],
    ["r1-5", "Plan your health, dental and vision coverage start dates — no gaps"],
    ["r1-6", "Talk with Peer Support or a retiree mentor about the transition"]
  ]},
  { stage: "Final 90 Days", items: [
    ["r90-1", "Submit retirement application & separation paperwork to HR"],
    ["r90-2", "Request retired ID card and LEOSA / HR-218 credentials"],
    ["r90-3", "Arrange return of equipment; buy back your duty weapon/badge if allowed"],
    ["r90-4", "Download personal files; update personal email/phone with agency contacts"],
    ["r90-5", "Plan a retirement send-off — let your squad celebrate you"],
    ["r90-6", "Schedule a confidential counseling check-in for your first 90 days out"]
  ]},
  { stage: "First Year Retired", items: [
    ["ry-1", "Build a weekly routine (wake time, training, purpose, people)"],
    ["ry-2", "Join the Retired Officers Association & monthly Retiree Breakfast"],
    ["ry-3", "Complete annual LEOSA firearms qualification"],
    ["ry-4", "Enroll in Medicare within your window at 65 (avoid lifetime penalties)"],
    ["ry-5", "Check in with a retiree mentor monthly for the first 6 months"],
    ["ry-6", "Give back: mentor a soon-to-retire officer"]
  ]}
];

/* ---------------- Retirement tips ---------------- */
window.RETIRE_TIPS = [
  { t: "💵 Financial Readiness", b: `
    <ul>
      <li><strong>Know your number.</strong> Pension + 457(b) + Social Security (if any) vs. realistic monthly expenses. Many retirees underestimate healthcare and taxes.</li>
      <li><strong>Survivor option is permanent.</strong> Choose your pension payout with your spouse and a fiduciary planner — it usually can't be changed later.</li>
      <li><strong>Beware "retirement seminars" with free steak dinners.</strong> Prefer fee-only fiduciaries who are legally required to act in your interest.</li>
      <li><strong>DROP and lump sums</strong> can be powerful — and costly if mishandled. Understand tax consequences before rollovers.</li>
      <li><strong>Overtime ≠ retirement income.</strong> Budget on base pension, not your last few years of OT-padded pay.</li>
    </ul>` },
  { t: "🩺 Health & Insurance", b: `
    <ul>
      <li>Get a full physical, cardiac screening and labs <em>before</em> you leave — while you still have active coverage.</li>
      <li>Confirm retiree health eligibility, premiums, and what happens at 65 when Medicare becomes primary.</li>
      <li>Shift work and stress leave a mark: prioritize sleep repair, blood pressure, and weight in year one.</li>
      <li>Keep your behavioral health access: UnitedHealthcare and Kaiser lines on the Support tab still apply under retiree plans.</li>
    </ul>` },
  { t: "🧠 Identity & Mental Health", b: `
    <ul>
      <li><strong>Expect a "loss" phase.</strong> Losing the badge, radio, team and mission is real grief — even for a planned, happy retirement.</li>
      <li><strong>Structure protects you.</strong> The first 6–12 months are highest risk for depression, drinking and isolation. Keep a schedule.</li>
      <li><strong>Find a new mission.</strong> Coaching, volunteering, mentoring, teaching, a business — purpose is the strongest protective factor.</li>
      <li><strong>Stay connected</strong> to the people who knew you on the job <em>and</em> those who never did.</li>
      <li><strong>Copline</strong> (1-800-COPLINE) is answered by retired officers who've been exactly where you are.</li>
    </ul>` },
  { t: "👨‍👩‍👧 Family & Relationships", b: `
    <ul>
      <li>Your spouse has had their own routine for 20+ years. Talk about space, chores and time together <em>before</em> day one.</li>
      <li>Plan one shared goal (travel, a project, fitness) and one independent goal each.</li>
      <li>Invite your spouse to pre-retirement seminars — most financial and survivor decisions are joint.</li>
    </ul>` },
  { t: "🧭 Second Career", b: `
    <ul>
      <li>Transferable skills: investigations, de-escalation, report writing, training, crisis management, leadership.</li>
      <li>Common paths: corporate security, background investigations, insurance fraud, school resource / safety roles, POST instruction, court/bailiff, consulting.</li>
      <li>Check pension rules on re-employment with PERA/FPPA-affiliated employers before accepting a job.</li>
      <li>Translate rank and assignments into civilian language on your résumé (e.g., "Supervised 12-person team, 24/7 operations").</li>
    </ul>` },
  { t: "🪪 LEOSA, Credentials & Legal", b: `
    <ul>
      <li>LEOSA (HR-218) lets qualified retired officers carry concealed nationwide — with a retired photo ID and <strong>annual</strong> firearms qualification.</li>
      <li>Keep copies of your separation paperwork showing you retired in good standing.</li>
      <li>Review state carry laws when traveling; LEOSA does not override restrictions on private property, federal facilities or some state/local government property.</li>
      <li>Consider removing personal information from public people-search sites.</li>
    </ul>` },
  { t: "📅 Your First 90 Days Out", b: `
    <ol>
      <li><strong>Week 1–2:</strong> Rest and decompress — but set a wake time and get outside daily.</li>
      <li><strong>Week 3–4:</strong> Start a training plan (Train tab) and a weekly "purpose" commitment.</li>
      <li><strong>Month 2:</strong> Attend the Retiree Breakfast; call your retiree mentor.</li>
      <li><strong>Month 3:</strong> Take stock with your spouse: money, routine, mood. Schedule a confidential counseling check-in.</li>
    </ol>` }
];

/* ---------------- Nutrition templates ----------------
   pct = share of daily calories; bag = patrol-bag portable */
window.SHIFT_PLANS = {
  day: {
    label: "Day Shift", shift: ["07:00", "17:00"], wake: "05:30", sleep: "22:00",
    meals: [
      { time: "05:45", name: "Breakfast", pct: .25, foods: ["Egg & veggie scramble + whole-grain toast", "or Greek yogurt + berries + granola"] },
      { time: "10:30", name: "Patrol-Bag Snack", pct: .15, bag: true, foods: ["Protein shake (shaker + powder)", "Apple + string cheese or jerky"] },
      { time: "13:00", name: "Lunch", pct: .25, bag: true, foods: ["Chicken/turkey rice bowl (meal-prepped)", "or wrap with lean protein + veggies"] },
      { time: "16:00", name: "Pre-Debrief Snack", pct: .10, bag: true, foods: ["Trail mix (portioned) or protein bar", "Water + electrolyte"] },
      { time: "18:30", name: "Dinner", pct: .25, foods: ["Lean protein + potato/rice + 2 cups vegetables", "Family meal — eat at the table, not the car"] }
    ]
  },
  swing: {
    label: "Swing Shift", shift: ["15:00", "01:00"], wake: "09:30", sleep: "02:30",
    meals: [
      { time: "10:00", name: "Breakfast", pct: .25, foods: ["Oats + protein powder + banana", "or eggs, toast and fruit"] },
      { time: "14:00", name: "Pre-Shift Main Meal", pct: .30, foods: ["Your biggest meal: protein + rice/pasta + veggies", "Eat with family before shift if possible"] },
      { time: "18:30", name: "Patrol Meal", pct: .25, bag: true, foods: ["Meal-prep container: chicken, sweet potato, greens", "or turkey sandwich + fruit + Greek yogurt"] },
      { time: "21:30", name: "Patrol-Bag Snack", pct: .10, bag: true, foods: ["Jerky + nuts (pre-portioned)", "or protein bar"] },
      { time: "01:45", name: "Post-Shift Light Meal", pct: .10, foods: ["Cottage cheese or Greek yogurt + berries", "Keep it small — sleep comes soon"] }
    ]
  },
  night: {
    label: "Graveyard Shift", shift: ["21:00", "07:00"], wake: "14:00", sleep: "08:00",
    meals: [
      { time: "14:30", name: "\"Breakfast\" (after main sleep)", pct: .25, foods: ["Eggs/omelet + potatoes + fruit", "or protein smoothie + toast with nut butter"] },
      { time: "19:00", name: "Pre-Shift Main Meal", pct: .30, foods: ["Biggest meal: lean protein + rice/potato + veggies", "Optional 20–90 min nap after"] },
      { time: "00:30", name: "Patrol Meal (protein-forward)", pct: .20, bag: true, foods: ["Chicken salad wrap or turkey + cheese roll-ups", "Veggies + hummus; avoid heavy, greasy food"] },
      { time: "03:30", name: "Small Snack (2–6 AM dip)", pct: .10, bag: true, foods: ["Hard-boiled eggs or string cheese + nuts", "Last caffeine by ~02:00"] },
      { time: "07:15", name: "Light Post-Shift Meal", pct: .15, foods: ["Greek yogurt + oats or a protein shake", "Low sugar, low caffeine — then cave-mode sleep"] }
    ]
  }
};
