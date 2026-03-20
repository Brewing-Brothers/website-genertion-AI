# EXECUTION SHERPA — BODY PROMPT #2
## Checklist 1 | Phase 1 Execution | Technical Verification

---

## PHASE 1 SHERPA SCOPE
All technical steps for MVP environment setup, deployment, and verification.

## A — MILESTONES (Sherpa Owns)

### Environment Setup Steps (Phase 0 → Complete)
```
STEP 1: Install Node.js v24.13.0 from nodejs.org
WHAT: Download LTS installer → run → verify
VERIFY: node --version → shows v24.x.x

STEP 2: Install Git from git-scm.com
WHAT: Download → install → configure
VERIFY: git --version

STEP 3: Configure Git
git config --global user.email "your@email.com"
git config --global user.name "Brewing Brothers"

STEP 4: Install GitHub CLI
winget install GitHub.cli
VERIFY: gh --version

STEP 5: Install VS Code from code.visualstudio.com
```

### Next.js Project Setup (Phase 1)
```
STEP 1: Create project
npx create-next-app@latest brewing-brothers-funnel
Options: TypeScript ✓ | Tailwind ✓ | App Router ✓

STEP 2: Navigate to project
cd C:\Users\necha\Desktop\brewing-brothers-funnel

STEP 3: Install dependencies
npm install

STEP 4: Run local dev server
npm run dev
VERIFY: http://localhost:3000 loads
```

### Google Apps Script Setup
```
STEP 1: Create Google Sheet
Name: Shameless brews
Tab: Reservations
Headers Row 1: Timestamp | Name | Email | Phone | Quantity | Source | IP

STEP 2: Open Apps Script
Sheet → Extensions → Apps Script

STEP 3: Paste APPS_SCRIPT.gs content (see Website_Code_Generator Body 1)

STEP 4: Deploy as Web App
Deploy → New deployment → Web App
Execute as: Me
Who has access: Anyone
Click Deploy → Copy URL

STEP 5: Add URL to .env.local
APPS_SCRIPT_WEB_APP_URL=https://script.google.com/macros/s/.../exec
```

### GitHub + Vercel Deployment
```
STEP 1: Initialize git repo
git init
git add .
git commit -m "Initial Brewing Brothers MVP funnel"

STEP 2: Create GitHub org + repo
gh auth login
gh repo create Brewing-Brothers/brewing-brothers-funnel --public

STEP 3: Push to GitHub
git remote add origin https://github.com/Brewing-Brothers/brewing-brothers-funnel.git
git branch -M master
git push -u origin master

STEP 4: Connect Vercel
vercel login → Continue with GitHub
vercel --yes --prod
VERIFY: Build completes → Production URL live

STEP 5: Add env var to Vercel
Vercel Dashboard → Settings → Environment Variables
APPS_SCRIPT_WEB_APP_URL = [webhook URL]
All Environments → Save → Redeploy
VERIFY: https://brewing-brothers-funnel.vercel.app loads
```

## B — KEY ACTIVE PARTS VERIFIED
```
[✅] npm run build → 0 errors
[✅] git push → Vercel auto-deploys
[✅] Form submits → Google Sheet row
[✅] Apps Script returns {ok: true}
[✅] Thank-you page loads after form submit
```

## C — PHASE 1 TECHNICAL CHECKLIST
```
[ ] node --version shows v18+
[ ] npm run build completes without errors
[ ] http://localhost:3000 loads correctly
[ ] Form submits on localhost → row in Google Sheet
[ ] git push → Vercel auto-deploys in ~60 seconds
[ ] https://brewing-brothers-funnel.vercel.app loads
[ ] APPS_SCRIPT_WEB_APP_URL set in Vercel env vars
[ ] .env.local NOT committed to GitHub
```
