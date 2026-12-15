# DPD Wellness — Officer & Family Wellness PWA

A mobile-first Progressive Web App for law-enforcement wellness. It is plain HTML, CSS and JavaScript with no build step, so it deploys directly to GitHub Pages and can be wrapped as an iOS app later.

**Privacy:** all logs, plans and checklists are saved in the browser's `localStorage` on the user's device. Nothing goes to a server. The only exception is "Send to Wellness Email", which opens the user's own mail app.

## Tabs
| Tab | What it does |
|---|---|
| Home (default) | Greeting, **Pillar of the Day** (rotates through the 11 pillars, with a new message and optional video each day), "Need help now?", this week's activity ring, quick links, and all 11 pillars |
| Support (default) | Tap-to-call/text cards for crisis lines (988, Copline, Colorado Crisis Services), the Peer Support Team, Nicoletti-Flater and Code-4 Counseling, and **UnitedHealthcare and Kaiser behavioral health lines**. Also an accordion of guides for spouses and families. |
| Points | **My Week**: one-tap activity tracker (pick a type, tap minutes), weekly goal ring and streak, "Send my week for credit". **Import from your watch** (.gpx/.tcx from Garmin, Strava, etc.). Detailed form for checkups/labs/races, local log, CSV export |
| Train | Workout plan generator (5 goals × 2–5 days × 3 equipment types) and a shift-work nutrition generator (calories, macros, and a meal timeline per shift) |
| Community | Monthly event cards with "Add to Calendar" `.ics` downloads |
| Retire | Retirement Transition Program for sworn members (24 months before to 24 months after separation). **Program:** the path, the week-long course day by day, course dates, the 2027–2029 rollout and the confidentiality statement. **My Plan:** countdown plus the four tools: a dated timeline checklist, a head-to-toe injury and exposure assessment, a 90-day structure plan, and people to call. **Calendar:** DPRA gatherings and courses. **Contacts:** FPPA, Fidelity, Denver OHR, DPRA, DPPA. **Learn.** |
| Toolkit | Animated box-breathing timer and tactical cards (driveway transition, graveyard sleep, role vs. identity) |

## Customize
- `pillars.js`: the 11 pillars, their daily messages, and optional `videos` (YouTube/Vimeo links play in the app).

Everything else is in `config.js`:
- `wellnessEmail`: where Points submissions go
- `weeklyGoalMinutes` / `weeklyGoalDays`: default weekly goal (officers can change their own)
- `quickLinks`: Home tab links (replace the Axon link with your agency's Evidence.com address)
- `peerSupport`: **placeholders (555 numbers). Replace them.**
- `retirementProgram`: course dates (`start`/`end` as YYYY-MM-DD) and the navigation-appointment contact. `retirementContacts`: the Contacts list.
- `counseling`, `healthPlans`, `crisisLines`: verified December 2026. Re-check every year.
- `communityEvents`, `retirementEvents`: recurring rules (for example, "3rd Saturday", optionally limited with `months: [1,3,5]`) keep the calendar current with no upkeep. One-time events can use `date: "YYYY-MM-DD"`.

After any change, bump `CACHE_VERSION` and `V` in `sw.js` and the `?v=` numbers in `index.html`. The service worker is network-first, so online users always get the latest files.

## Deploy to GitHub Pages
1. Create a repository and push these files to the root of `main`.
2. Go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. The site goes live at `https://<user>.github.io/<repo>/`.
4. On iPhone, open it in Safari, tap **Share → Add to Home Screen**. On Android, open it in Chrome and choose **Install app**.

## Convert to an iOS app later (Capacitor)
This needs a Mac with Xcode and an Apple Developer account ($99/yr).
```bash
npm init -y
npm i @capacitor/core @capacitor/cli @capacitor/ios
npx cap init "DPD Wellness" org.agency.dpdwellness --web-dir=www
mkdir www && cp -r index.html styles.css *.js manifest.json icons www/
npx cap add ios
npx cap open ios   # build/sign/run in Xcode
```
Notes for the App Store:
- Apple rejects thin website wrappers, so call out the offline tools: the breathing timer, the generators and the local logs.
- `tel:`, `sms:` and `mailto:` links work natively.
- For `.ics` downloads, consider `@capacitor/share` or a calendar plugin.

## Local preview
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000. The service worker needs `http://localhost` or HTTPS; it won't run from `file://`.
