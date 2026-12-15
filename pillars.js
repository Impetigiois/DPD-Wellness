/* =====================================================================
   THE 11 PILLARS OF WELLNESS: Pillar of the Day (Home tab)
   ---------------------------------------------------------------------
   One pillar is featured per calendar day, rotating through all 11 before
   repeating. Its message changes each time the pillar comes around.

   VIDEOS: add short videos to any pillar. On that pillar's day the video
   shows under the message. With several videos they take turns. Example:
     videos: [ { title: "4-minute box breathing", url: "https://www.youtube.com/watch?v=VIDEO_ID" } ]
   YouTube and Vimeo links play inside the app; any other link opens a new tab.
   Use videos your wellness unit has reviewed.
   ===================================================================== */
window.PILLARS = [
  {
    id: "physical",
    name: "Physical",
    blurb: "Move, sleep and eat in ways that let your body carry the job for a full career.",
    icon: "💪",
    messages: [
      "A ten-minute walk after shift counts. Short movement beats waiting for the perfect workout.",
      "Water first. A lot of afternoon crashes are just a long stretch without a drink.",
      "Put your next workout on the calendar the way you would a court date. Scheduled sessions get done.",
      "Sore is not the same as injured. If pain lingers more than a week, the department's physical therapists are free to see.",
      "Stretch your hips and low back tonight. A duty belt and long hours in a car add up.",
      "Eat a real meal with protein before your shift, so you are not relying on a vending machine at 3 a.m."
    ],
    videos: []
  },
  {
    id: "mental",
    name: "Mental",
    blurb: "Keep your mind sharp, and give it real rest from the constant scanning.",
    icon: "🧠",
    messages: [
      "Your mind has no off switch after shift. Give it 20 minutes of something that takes full attention, like a puzzle, a project or a game.",
      "A call that keeps replaying is common. If it is still replaying after a couple of weeks, talk to peer support or a counselor.",
      "Do one thing at a time today. Constant multitasking wears a mind down faster than the work itself.",
      "Hard thoughts feel heavier when you are tired and hungry. Sleep, food and movement come first.",
      "Write down what is on your mind for two minutes, then close the notebook. It can wait there.",
      "Scanning rooms and exits off duty is normal for this job. Pick one safe place this week and practice letting your shoulders drop."
    ],
    videos: []
  },
  {
    id: "emotional",
    name: "Emotional",
    blurb: "Notice what you feel and have a person or place to put it.",
    icon: "❤️",
    messages: [
      "\"Fine\" is allowed. So is \"not fine.\" Pick one person you can be honest with this week.",
      "Anger is often the first thing you feel and not the last. Ask what is under it before you hand it to the people at home.",
      "Dark humor gets people through the day. Check that it leaves you feeling better afterward, not emptier.",
      "A rough call deserves a pause, even a short one. Take two minutes in the car before the next thing.",
      "Peer support is cops talking to cops. Reaching out early shows good judgment.",
      "If thoughts of suicide show up, for you or for someone you work with, call or text 988 or reach a peer supporter. Asking early is always okay."
    ],
    videos: [
      { title: "At a low point? Watch this", url: "https://youtube.com/shorts/XnjiprcNurg" }
    ]
  },
  {
    id: "relational",
    name: "Relational",
    blurb: "Stay close to the people who know you outside the uniform.",
    icon: "🤝",
    messages: [
      "Reach out to one friend today who is not in law enforcement. Talk about anything but work.",
      "Ask your spouse or partner what would make this week easier. Then do that one thing.",
      "When you get home, greet people first and decompress second. Five minutes of presence goes a long way.",
      "Your kids do not need a perfect parent. They need you at the door, even when you are tired.",
      "Check on a coworker you have not seen in a while. \"How are you really doing?\" can matter more than you think.",
      "Family members can contact the counseling providers directly. Show someone at home the Support tab."
    ],
    videos: []
  },
  {
    id: "spiritual",
    name: "Spiritual",
    blurb: "Make time for whatever grounds you: faith, nature, quiet or service.",
    icon: "🕊️",
    messages: [
      "Find five quiet minutes today: a prayer, a walk, a view, whatever settles you.",
      "Department chaplains are there to listen, and a conversation does not have to be about religion.",
      "Get outside for a while today. Daylight and open sky do more than they get credit for.",
      "Think about what you believe still holds when the job gets heavy. Say it out loud once.",
      "Gratitude is a skill. Name three things that went right today, even small ones.",
      "Coaching, volunteering or a community group can remind you who you are beyond the badge."
    ],
    videos: []
  },
  {
    id: "recovery",
    name: "Recovery",
    blurb: "Rest and downtime are part of the work, not time away from it.",
    icon: "🌙",
    messages: [
      "Rest is part of the work. Plan your days off the way you plan your shifts.",
      "Protect one full day this week with no appointments, no overtime and no errands.",
      "After a hard stretch, scale back on purpose. Recovery is a skill worth practicing before you feel run down.",
      "A consistent sleep block is the strongest recovery tool you have. Protect it, even on days off.",
      "Slow your breathing for four minutes with box breathing in the Toolkit. Do it parked, never while driving.",
      "Unused time off does not turn into rest later. Book some."
    ],
    videos: []
  },
  {
    id: "financial",
    name: "Financial",
    blurb: "Know where you stand with overtime, debt and retirement, and make a plan.",
    icon: "💵",
    messages: [
      "If your budget only works with extra shifts, write that number down and talk it through with someone you trust.",
      "Look at your retirement account once this month. Knowing the number is less stressful than guessing.",
      "Debt is stressful and common. Nonprofit credit counseling exists, and a first call costs you nothing but time.",
      "Automate one small saving. Decisions you do not have to remake every paycheck are the easiest to keep.",
      "Talk about money with your partner on a calm day, not in the middle of a bill.",
      "Plan for the day you leave the job, financially and otherwise. Starting early gives you options."
    ],
    videos: []
  },
  {
    id: "purpose",
    name: "Purpose",
    blurb: "Remember why you do this, and what you want from life beyond the badge.",
    icon: "🧭",
    messages: [
      "Write down why you started this career. Read it again when the job feels heavy.",
      "Name one thing you did this week that mattered to someone. Most of it never gets mentioned.",
      "Mentor someone this week. Passing on what you know reminds you how much you have learned.",
      "Ask how you want people to remember the way you treated them. Act on it at the next call.",
      "Choose one goal that has nothing to do with work. Keep it small and make it yours.",
      "Look at your recent work fairly. Credit what you did well, not only what went wrong."
    ],
    videos: []
  },
  {
    id: "environmental",
    name: "Environmental",
    blurb: "Shape your home, car and workspace so they help you feel better.",
    icon: "🌿",
    messages: [
      "Clear one surface at home or in your locker. Less clutter lowers the background noise.",
      "Pack your patrol bag tonight: water, protein, and something you will actually want to eat.",
      "Bright light at the start of your day helps set your body clock. On nights, use it at the start of shift and dim the lights before sleep.",
      "Make your bedroom dark, cool and quiet. Blackout curtains are one of the cheapest wellness tools there is.",
      "Keep a water bottle and a snack in the car so a long call does not turn into a skipped meal.",
      "Spend time somewhere green, even a small park. A change of scenery resets more than you would expect."
    ],
    videos: []
  },
  {
    id: "intellectual",
    name: "Intellectual",
    blurb: "Stay curious. Learn something because you want to.",
    icon: "📚",
    messages: [
      "Learn one small thing today that has nothing to do with the job.",
      "Read ten pages of something you chose yourself. The department lending library has plenty to borrow.",
      "Swap one commute of news for something you are curious about.",
      "Ask a veteran officer about the best decision they made and the hardest one. Listen without fixing.",
      "Try a new skill, like cooking, woodworking or an instrument. Being a beginner is good for the brain.",
      "Take a class because it interests you, not only because it is required."
    ],
    videos: []
  },
  {
    id: "occupational",
    name: "Occupational",
    blurb: "Find meaning and balance in your work at every stage of your career.",
    icon: "🛡️",
    messages: [
      "Work at your own steady pace today. A steady shift beats a frantic one.",
      "Say no to one extra thing this week, and skip the apology.",
      "Notice what gives you energy at work and what drains it. Look for a way to do a little more of the first.",
      "Each career stage has its own stress: new, mid-career, promotion, retirement. Talk with someone one step ahead of you.",
      "Take a real meal break when you can. It is part of doing the job well.",
      "Close out the shift on purpose: finish the paperwork, take one breath, and leave work at work."
    ],
    videos: []
  }
];
