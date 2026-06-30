# Badusha P N — Professional Developer Portfolio

A high-performance, developer-centric, interactive portfolio website showcasing engineering discipline, production metrics, and scalable system design. Built with **Next.js**, **React**, **TypeScript**, and **TailwindCSS v4**.

---

## 🚀 Overview

This website serves as a live portfolio for **Badusha P N**, a Flutter & Full-Stack Engineer with over 2 years of experience shipping production features across mobile apps, web applications, and backend systems.

Unlike static portfolios, this site is designed for CTOs, product managers, and founders at startups who value metric-driven results, clean architectures, and self-sufficient engineering ownership.

---

## ✨ Features

- **Interactive Terminal Hero:** An immersive, terminal-style console component that responds to user inputs or auto-runs system configurations.
- **Deep-Dive Case Studies:** Detailed project case studies complete with **real-world business problems**, **engineered solutions**, **quantified impacts (metrics)**, and **ASCII system architecture diagrams**.
- **Interactive Skills Grid:** Categorized skills (Mobile, Web, Data, DevOps, Systems) that go beyond standard keywords by explaining *why each skill matters* in production.
- **Startup-Ready Specializations:** Clearly defined workflows focusing on First-Load Performance, Clean Code Scaling, and Observability.
- **Testimonials & Trust:** Direct reviews from CTOs and CEOs detailing how architectural bottlenecks and critical double-sell race conditions were resolved.
- **Responsive & Premium Design:** A highly polished dark-mode aesthetic utilizing modern typography, glassmorphism, and responsive CSS grids.

---

## 🛠️ Technology Stack

- **Core Framework:** Next.js (App Router, TSX support)
- **Library:** React 19
- **Styling:** TailwindCSS v4 (using `@tailwindcss/postcss`)
- **Language:** TypeScript
- **State & Logic:** Pure React state hooks for interactive panels & terminal logic
- **Linting:** ESLint

---

## 📁 Project Structure

```text
protfolio/
├── public/                 # Static assets (images, icons, etc.)
├── src/
│   ├── app/                # Next.js App Router entry points, layout, and page templates
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/         # Reusable presentation and interaction components
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCaseStudies.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── SkillsGrid.tsx
│   │   ├── TerminalHero.tsx
│   │   └── Testimonials.tsx
│   └── data/               # Centralized data model & content copy
│       └── portfolioData.ts
├── .gitignore              # Git ignore rules for node_modules, builds, and environments
├── next.config.ts          # Next.js configuration
├── package.json            # Scripts, dependencies, and configuration
├── tsconfig.json           # TypeScript configuration rules
└── README.md               # Project documentation (this file)
```

---

## 🚦 Getting Started

Follow these steps to run the portfolio locally:

### 1. Prerequisites
Ensure you have **Node.js** (v18.x or higher) and **npm** installed on your system.

### 2. Clone and Install Dependencies
```bash
# Clone the repository
git clone https://github.com/BadushaPN/Protfolio.git
cd Protfolio

# Install npm dependencies
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page will auto-update as you edit components in `src/components/` or details in `src/data/portfolioData.ts`.

### 4. Build for Production
To build a production bundle and run the server locally:
```bash
npm run build
npm run start
```

---

## 💡 Key Projects Detailed In Portfolio

1. **LearnLi (Scalable Ed-Tech Platform)**
   - **Problem:** Session state dropping on iOS Safari/Chrome due to WKWebView ITP.
   - **Solution:** Designed custom cross-origin session engine using Firestore session mapping and long-polling state sync.
   - **Impact:** 10,000+ registrations, 15% retention lift on mobile devices.

2. **Soulful Haven (E-Commerce Platform)**
   - **Problem:** Double-sell inventory race conditions during flash sales.
   - **Solution:** Re-architected workflow using Firestore Transactions & BLoC state management.
   - **Impact:** 2,000+ orders processed with zero double-booking.

3. **WeddingSnap (Collaborative Guest Platform)**
   - **Problem:** Instant-sync guest coordination and photo sharing with zero friction.
   - **Solution:** Dual-client system (Flutter mobile app + React web app) with a unified Node.js/Express API gateway.

---

## 📬 Contact & Links

- **LinkedIn:** [badushapn](https://linkedin.com/in/badushapn)
- **GitHub:** [badushapn](https://github.com/badushapn)
- **Email:** [badushapn.developer@gmail.com](mailto:badushapn.developer@gmail.com)
