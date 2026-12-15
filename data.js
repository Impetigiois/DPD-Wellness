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

/* ---------------- Retirement Transition Program ----------------
   Content follows the DPD Retirement Transition Program plan.
   Phases are measured in months from the separation date. */
window.RETIRE_PHASES = [
  { id: "b24", label: "24–12 months before", from: -24, to: -12, items: [
    ["b24-1", "Join the Retirement Transition Program (voluntary) and come to a DPRA social gathering"],
    ["b24-2", "Request your FPPA benefit estimate; learn your DROP options and deadlines"],
    ["b24-3", "Meet a Fidelity workplace consultant about your 457 plan"],
    ["b24-4", "Start your head-to-toe injury & exposure self-assessment, with your spouse"],
    ["b24-5", "Talk at home: time, money, roles, and where you'll live"],
    ["b24-6", "Price retiree health coverage for every year between separation and Medicare at 65"],
    ["b24-7", "Get your annual physical and screenings while on active coverage"]
  ]},
  { id: "b12", label: "12–6 months before", from: -12, to: -6, items: [
    ["b12-1", "Attend the week-long course (spouse/partner on Day 3)"],
    ["b12-2", "Book your 30-minute 1-on-1 navigation appointment before leaving the course"],
    ["b12-3", "Check your self-assessment against your records: verified · maybe · not in records"],
    ["b12-4", "Create any workers' comp or FPPA disability documentation now, while still employed"],
    ["b12-5", "Decide payout and survivor elections with your spouse, through FPPA"],
    ["b12-6", "Update beneficiary designations on every account, your will, and powers of attorney"],
    ["b12-7", "Get paired with a DPRA mentor"]
  ]},
  { id: "b6", label: "Final 6 months", from: -6, to: 0, items: [
    ["b6-1", "Complete the separation packet with Denver HR"],
    ["b6-2", "Confirm leave payout amount and timing"],
    ["b6-3", "Enroll in retiree health inside the deadline. No gap in coverage"],
    ["b6-4", "Request copies of your personnel and training records"],
    ["b6-5", "Get your retired ID and LEOSA credential"],
    ["b6-6", "Close out pending cases; know your post-retirement subpoena obligations"],
    ["b6-7", "Write your first-90-days structure plan"],
    ["b6-8", "Fill in a named person to call in each area (My Plan → People to call)"]
  ]},
  { id: "a3", label: "First 90 days after", from: 0, to: 3, items: [
    ["a3-1", "Keep your structure: wake time, movement, purpose, people"],
    ["a3-2", "Go to the next DPRA social gathering"],
    ["a3-3", "Call your DPRA mentor"],
    ["a3-4", "Schedule a confidential counseling check-in"]
  ]},
  { id: "a24", label: "Months 3–24 after", from: 3, to: 24, items: [
    ["a24-1", "Expect the crash after the \"vacation\" feeling fades. It's predictable. Call someone"],
    ["a24-2", "Complete your annual LEOSA firearms qualification"],
    ["a24-3", "Build at least one friendship or commitment outside police work"],
    ["a24-4", "Find service without a badge: mentoring, coaching, training, volunteering"],
    ["a24-5", "Mark your Medicare window: it opens 3 months before the month you turn 65"],
    ["a24-6", "Keep coming to gatherings, and bring someone newer"]
  ]}
];

window.COURSE_DAYS = [
  { day: "Day 1", title: "Who you are without the badge", points: ["The hypervigilance rollercoaster", "The \"usta\" problem", "Identity fusion with the job", "What actually happens on the timeline", "Small groups: who are you when nobody needs you?"], spouse: "Optional evening dinner with recent retirees" },
  { day: "Day 2", title: "The body and the mind keep score", points: ["Decompression physiology: sleep, hypervigilance, alcohol as the off-switch", "Accumulated trauma", "Behavioral health with clinicians who work with cops; peer support present", "Afternoon: start your head-to-toe injury & exposure assessment"] },
  { day: "Day 3", title: "The household", points: ["The person who is suddenly home", "Roles and territory", "What the spouse has been carrying, and losing", "Financial reality as household stability: the premium gap to Medicare (FPPA / Fidelity, education only)"], spouse: "Spouses and partners attend" },
  { day: "Day 4", title: "Purpose, structure, and the tribe", points: ["What replaces the mission", "2,000 unstructured hours a year", "The tribe problem", "Service without a badge", "One honest block on second careers (referral)", "Retiree panel: 1-, 5- and 15-year retirees"] },
  { day: "Day 5", title: "The landing plan and close-out", points: ["Build your plan: timeline, assessment, 90-day structure, people to call", "Administrative close-out: separation packet, leave payout, retiree health, records, LEOSA, subpoenas, beneficiaries", "Leave connected: 1-on-1 booked, DPRA mentor paired, next gathering on your calendar"] }
];

window.ROLLOUT = [
  { year: 2027, who: "Entering DROP, or within 2 years of retirement", need: "Landing: damage control, documentation, a soft landing.", length: "5-day course" },
  { year: 2028, who: "15–20 years of service", need: "Decisions: choices are still open, and it feels real.", length: "2-day course" },
  { year: 2029, who: "5–10 years of service", need: "Inoculation: build a life outside the badge early.", length: "1-day course" }
];

window.BODY_AREAS = ["Head, neck & concussions", "Vision & hearing", "Shoulders, arms & hands", "Back & spine", "Hips, knees & legs", "Feet & ankles",
  "Heart, lungs & blood pressure", "Exposures: chemicals, smoke, fentanyl, biohazards", "Skin & sun", "Sleep & mental health", "Other"];

window.CALL_DOMAINS = [
  { id: "fppa", label: "Pension (FPPA)", hint: "FPPA member services" },
  { id: "fidelity", label: "457 plan (Fidelity)", hint: "Workplace consultant" },
  { id: "hr", label: "Denver HR / benefits", hint: "Benefits, separation" },
  { id: "wc", label: "Workers' compensation", hint: "Claims / documentation" },
  { id: "legal", label: "Legal", hint: "Will, POA, estate" },
  { id: "bh", label: "Behavioral health", hint: "Counselor or clinician" },
  { id: "mentor", label: "DPRA mentor", hint: "Your paired retiree" },
  { id: "peer", label: "Peer support", hint: "Someone you trust" },
  { id: "home", label: "At home", hint: "Spouse / partner / family" }
];

window.STRUCTURE_FIELDS = [
  { id: "wake", label: "Wake time (every day)", ph: "e.g. 6:30 AM" },
  { id: "move", label: "Movement (what and when)", ph: "e.g. Gym M/W/F 8 AM, walk the dog daily" },
  { id: "purpose", label: "Weekly purpose commitment", ph: "e.g. Coach Tuesday practice, volunteer Thursday" },
  { id: "people", label: "People: weekly connection", ph: "e.g. Coffee with Mike Fridays, DPRA gathering" },
  { id: "outside", label: "One thing outside police circles", ph: "e.g. Church group, woodworking class" },
  { id: "home", label: "At home: agreed roles & space", ph: "e.g. I own dinners M–Th; garage is my space" }
];

window.RETIRE_LEARN = [
  { t: "🎢 The hypervigilance rollercoaster", b: `<p>On duty, an officer runs above normal physiological baseline; off duty, the body crashes below it into the chair, detached and flat. After twenty years, that cycle <em>is</em> the nervous system. <strong>Retirement removes the top of the rollercoaster permanently and leaves the bottom.</strong> Knowing this ahead of time is protective. (Framework: Dr. Kevin Gilmartin, <em>Emotional Survival for Law Enforcement</em>.)</p>` },
  { t: "🗣️ The \"usta\" problem", b: `<p>Gilmartin's term for the person who narrates life in the past tense: "I usta be…" Retirement makes everyone a "usta" overnight, unless something was built alongside the career. Start building now.</p>` },
  { t: "📉 The timeline: vacation, then the crash", b: `<p>The first months often feel like vacation. The crash commonly comes later, when the novelty is gone and the calendar is empty. <strong>When it arrives, it's a predicted event, not evidence something is wrong with you.</strong> Call your mentor, peer support, or Copline (1-800-267-5463).</p>` },
  { t: "⏰ 2,000 unstructured hours a year", b: `<p>Roughly two thousand hours arrive at once. Officers who build a routine do well; officers who wait for one do not. Write your 90-day structure plan before separation (My Plan → First 90 days).</p>` },
  { t: "👥 The tribe problem", b: `<p>Most officers' social world is other officers, and it thins fast after separation. Non-police friendships generally have to be built rather than found, and that's harder at 55 than at 30. The DPRA gatherings exist for exactly this.</p>` },
  { t: "🏠 The person who is suddenly home", b: `<ul><li>Two decades of a household organized around one person being absent, unpredictable, and emotionally unavailable. Retirement reverses all three at once.</li><li>Your spouse has run the household for twenty years and doesn't necessarily want a new supervisor. Talk about roles and territory.</li><li>Your spouse is losing things too: the schedule, the income structure, the police family.</li></ul>` },
  { t: "💵 Money as household stability", b: `<ul><li><strong>The big one: the retiree health premium gap.</strong> Separating in your early-to-mid 50s can mean a decade or more before Medicare.</li><li>Pension, DROP and survivor elections: <strong>FPPA</strong>. 457 plan: <strong>Fidelity</strong> workplace consultant.</li><li>The Department educates but never advises. For individual advice, see FPPA, Fidelity, or an independent fiduciary.</li></ul>` },
  { t: "🩺 Document injuries and exposures now", b: `<p>Do a head-to-toe self-assessment with your spouse: every injury, exposure, and condition, marked <em>verified in records</em>, <em>maybe in records</em>, or <em>not in records</em>. It supports workers' compensation and FPPA disability documentation. <strong>Documentation you don't create while employed can't be created later.</strong> (My Plan → Head-to-toe assessment.)</p>` },
  { t: "🤝 Service without a badge", b: `<p>Many retirees who do well find something that still looks like service: training, mentoring, coaching, volunteering, faith communities, veteran and first-responder organizations. Second careers are a referral, not the plan. Ask at your 1-on-1 navigation appointment.</p>` },
  { t: "📋 Administrative close-out", b: `<ul><li>Separation packet and leave payout (Denver HR)</li><li>Retiree health enrollment deadlines</li><li>Personnel and training records</li><li>LEOSA credential and the annual firearms qualification</li><li>Pending cases and post-retirement subpoena obligations</li><li>Beneficiary designations across every account</li></ul>` },
  { t: "❤️ Why the two years after matter", b: `<p>The period after separation is a real risk period, and it's the part most programs miss. That's why the gatherings continue for years after the badge comes off. Peer support, our counseling partners, Copline and 988 all serve retirees.</p>` }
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
