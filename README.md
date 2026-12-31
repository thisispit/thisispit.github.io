# Pitamber Singh | Portfolio

Personal portfolio for **Pitamber Singh** — B.Tech Data Science student at NIET, Greater Noida (Class of 2027) — built with Next.js, Tailwind CSS, and Framer Motion.

## 🚀 Deployment

This portfolio is a static Next.js export deployed to **GitHub Pages** via GitHub Actions.

- **Live:** [pitamber.site](https://pitamber.site)
- **Fallback:** [thisispit.github.io](https://thisispit.github.io)
- **Status:** Check the **Actions** tab in this repository for the latest build and deployment.

## ✨ What's inside

- **Headline positioning:** "Data Science & Software Engineering Student" across the page title, social/OG metadata, hero badge, and about page.
- **Selected projects** (links verified 30 Dec 2026):
  - [NewsFlow](https://newsflow.space) — RSS news aggregation (live; source is private)
  - [TEMS](https://tems2.vercel.app/) — Java 21 + Spring Boot transport management ([code](https://github.com/thisispit/Transport-Enquiry-Management-System))
  - [SpendSenseAI](https://github.com/thisispit/SpendSenseAI) — FastAPI + SQLite personal finance tracker
  - [Fake News Detection](https://github.com/thisispit/FakeNewsDetection) — TF-IDF + calibrated Passive Aggressive classifier with LIME explanations
  - [AI Resume Screening](https://resumematchproject.vercel.app/) — collaborative React + FastAPI job-matching platform ([code](https://github.com/thisispit/resume_screening))
  - [MindTiles](https://mindtiles.vercel.app) — React + Framer Motion memory card game
  - [JamFlow](https://jamflow.world) — real-time collaborative listening rooms (Next.js + Socket.IO)
  - [Drizzzle](https://drizzzlerain.web.app/) — vanilla JavaScript weather app
- **Ask Pit:** an interactive, client-side portfolio guide (static FAQ/prompt routing; not an LLM or AI agent) whose knowledge (`src/data/portfolioKnowledge.ts`, `src/lib/chatService.ts`) uses the same verified project facts and links. When you change a project or metric on the site, update these two files too.

## 🛠 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router, static export)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide Icons](https://lucide.dev/)
- **Deployment:** GitHub Pages + GitHub Actions

## 📖 Local Development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build (outputs to `out/`):

```bash
npm run build
```

## 📁 Project Structure

- `src/app` — page routes, metadata, and global styles.
- `src/components` — reusable UI components, including the project cards and chat widget.
- `src/data/portfolioKnowledge.ts` — structured profile/project facts and chatbot system prompt.
- `src/lib/chatService.ts` — chatbot routing and predefined answers.
- `public` — static assets (images, resume, OG preview image).
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow.

## 📄 License

Always building. Always learning.
