# 👨‍💻 My Portfolio
### A Modern, Theme-Switching Developer Portfolio in React

> ⚠️ **DISCLAIMER:** This is my **personal developer portfolio and portfolio project**. It showcases my skills, projects, certifications, education, and professional experience. All content — project links, credentials, and personal details — belongs to me (Ashish Gupta). The portfolio is **NOT** an official representation of any employer or organization.

A fully responsive, single-page React portfolio built with Tailwind CSS and Headless UI. It features a **4-theme switching system** (Light, Dark, Ocean, Royal), a custom animated loading screen, a collapsible "Explore" sidebar, project showcase cards for 20+ GitHub projects, professional work-experience cards, certifications, education, publications, and one-click resume download — all wrapped in a smooth, gradient-accented UI.

![Version](https://img.shields.io/badge/Version-1.0.0-667eea)
![Status](https://img.shields.io/badge/Status-Portfolio%20Project-F4B400)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-2D6A4F)
![React](https://img.shields.io/badge/React-19-61DAFB)

---

## 🔗 Live Links

- **Live Demo:** [my-showcase-portfolio.netlify.app](https://my-showcase-portfolio.netlify.app)
- **Source Code:** [github.com/Ashish22Gupta/My-Portfolio](https://github.com/Ashish22Gupta/My-Portfolio)

---

## ✨ Implemented Features

### 🎨 4-Theme Switching Engine
A custom theme system built on a configuration object with per-theme Tailwind classes:
| Theme | Personality | Primary Colors |
|-------|-------------|----------------|
| **Light** | Clean, minimal | Gray `#f9fafb` → `#f3f4f6`, blue `#3b82f6` |
| **Dark** | Night mode | Gray `#111827` → `#1f2937`, blue `#60a5fa` |
| **Ocean** | Cool blues | Blue `#eff6ff` → `#dbeafe`, indigo `#4f46e5` |
| **Royal** | Purple/pink | Purple `#faf5ff` → `#fdf2f8`, pink `#db2777` |
- **Dropdown Menu** — Built with Headless UI `Menu` component; each option shows an icon + label + active dot.
- **Quick-Switch Buttons** — A 2×2 grid of theme pills below the dropdown for one-click switching.
- **Instant Apply** — Every child component receives `currentTheme` as a prop and applies it via class name injection.

### ⏳ Custom Animated Loader
- **2-Second Loading Screen** — `useEffect` sets `isLoading = true`, then `setTimeout(2000)` clears it.
- **Animated Gradient Backdrop** — `linear-gradient(135deg, #667eea → #764ba2)` for a rich purple-blue welcome.
- **CSS Masking Loader Animation** — A clever `conic-gradient` + `mask-composite` pattern paints a widening gold fill via `@keyframes l20`.
- **Floating Icons** — Pulsing `Code2` icons and a bouncing `Sparkles` icon flank the loader.
- **"Loading Portfolio..." Text** — Pulsing text confirms progress.

### 👤 Profile Sidebar
- **Circular Avatar** — `MyPhoto.jpg` in a `40×40` rounded circle with a hover-scale effect.
- **Role Badge** — Overlaid briefcase icon in a gradient circle.
- **Gradient Role Text** — "Junior Software Engineer | Full-Stack Developer" with gradient clipping.
- **Internship Experience Card** — A single gradient stat card highlighting 1-year internship experience.
- **Resume Download** — Full-width gradient button that opens `Ashish Gupta.pdf` in a new tab.

### 📞 Contact & Social Sidebar
Six linked contact rows, each with its own icon, hover animation, and gradient-colored icon container:
- **Based in** — India (map pin)
- **GitHub** — @Ashish22Gupta (external link)
- **LinkedIn** — guptaashish-agm22 (external link)
- **Website** — portfolio-by-ashish (external link)
- **Email** — `mailto:` link
- **Phone** — `tel:` link

### 🧰 Tech Stack Widget
Five categorized skill groups, each with an icon header and gradient skill pills:
- **Frontend** — HTML5, CSS3, JavaScript, React, Tailwind CSS, Bootstrap5, jQuery
- **Backend** — Java, C#, .NET, Node.js, PHP, Express.js
- **Databases** — MySQL, MongoDB, SQL Server, PL/SQL
- **Languages** — JavaScript, Java, C/C++, C#, Python
- **Tools** — Git, GitHub, VS Code, Visual Studio, Postman

### 🏆 Certifications
Nine credential cards from I-Tech Computer Classes, Coursera, and NPTEL — each with:
- Per-certification icon and color
- Issue date badge
- Issuing institution
- Dark-mode-aware background tint
- Hover-lift animation

### 🎓 Education Timeline
Four-tier academic history:
- **MCA** — Viva Institute of Technology (2022–2024)
- **B.Com** — Viva College of Commerce (2018–2021)
- **HSC** — Utkarsh Vidyalaya (2016–2018)
- **SSC** — Lokmanya Hindi High School (2015–2016)

### 💼 Work Experience
Single featured role card for **Crayon Infotech** (Frontend Developer, 2025–Ongoing):
- Gradient icon badge with "Current" pill
- "Present (2025 - Ongoing)" with checkmark
- Role summary paragraph
- **5 key responsibilities** as bulleted list with accent dots
- **10 technology pills** (React, TypeScript, Tailwind, Figma, etc.)

### 🚀 GitHub Projects (20 Cards)
Each project card is a clickable external link containing:
- **Icon** (Lucide) in gradient badge
- **Title** with hover color shift
- **3-line clamped description**
- **Technology pills** auto-split by `", "`

Projects include:
- Bank Management System (Java Swing, MySQL)
- Product Management System (JSP, Servlet, MySQL)
- Arithmetic Calculator (Java Swing)
- Tic Tac Toe (Python)
- Rock Paper Scissors (Python)
- Hangman (Python)
- Age Calculator (PHP)
- Snake Game, Web Calculator, Analog Clock, Stopwatch, To-Do List, Digital Clock, Interactive Bulb, Password Strength Checker, BMI Calculator, Password Generator, Solar System Explorer, ATM Interface, General Knowledge Quiz
- Plus a **"See All →"** button to the full GitHub profile.

### 📄 Publications Section
- **Research paper:** "Data Warehouse and Data Mining for Business Intelligence" (NCRENB 2024)
- Author, date, and abstract summary
- **"View Publication"** button that opens the PDF

### 🏢 Professional Projects
Two enterprise case cards:
- **Mars Enterprises Website** — Full-stack corporate site (Node.js + Express + MongoDB)
- **Attendance Management System** — Enterprise HR tool for I-DigiTech (Java + JSP + MySQL)

### 📱 Fully Responsive Design
- **Desktop (≥xl):** 25% sidebar + 75% main content split.
- **Tablet/Mobile (<xl):** Single column — sidebar stacks on top, cards scale and reflow.
- **Mobile Typography:** Some components (`Copyright`, `Ongoingproject`) scale text up to `3xl`/`6xl` on small screens for legibility.
- **Flex/Grid Layout:** Card grids switch from `md:grid-cols-2` (2 columns) on desktop to single column on mobile.

### 🎨 Micro-Interactions & Polish
- **Gradient Scrollbar** — Custom `::-webkit-scrollbar-thumb` with blue→purple gradient.
- **Global Smooth Transitions** — Every element has `transition-colors duration-200`.
- **Hover Lift** — Every card scales `1.02×` on hover.
- **Glass Effect Utility** — `.glass` class with `backdrop-filter: blur(10px)`.
- **Line-Clamp Utility** — `.line-clamp-3` truncates long project descriptions.
- **Truncate Helper** — Custom `.truncate` class prevents text overflow.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Component-based UI, theme state management via `useState` |
| **Tailwind CSS** | Utility-first styling, responsive breakpoints, gradient utilities |
| **App.css (Tailwind layers)** | Custom loader animation, scrollbar styling, `@layer base/components` |
| **Lucide React** | Modern icon library used across every component |
| **Headless UI** | Accessible `Menu` dropdown for theme selector |
| **Heroicons** | Chevron icon for the theme dropdown |
| **Netlify** | Static hosting and deployment |

---

## 📁 Project Structure

```text
My-Portfolio/
├── public/
│   ├── MyPhoto.jpg                     # Profile image
│   ├── Ashish Gupta.pdf                # Downloadable resume
│   ├── Research Paper.pdf              # Publication PDF
│   └── favicon.ico
│
├── src/
│   ├── App.js                          # Loading screen + Card mount
│   ├── App.css                         # Tailwind layers, loader, utilities
│   ├── index.js                        # React DOM entry
│   ├── index.css                       # Font smoothing base
│   │
│   └── Component/
│       ├── Card.jsx                    # Main layout + theme state
│       ├── Theme.jsx                   # Theme dropdown + grid
│       ├── Profile.jsx                 # Avatar, role, resume button
│       ├── SocialMedia.jsx             # 6 contact links
│       ├── TechStack.jsx               # 5 skill categories
│       ├── Certification.jsx           # 9 credential cards
│       ├── Education.jsx               # 4 academic entries
│       ├── Ongoingproject.jsx          # (Currently unused in Card)
│       │
│       └── Projects/
│           ├── Projects.jsx            # Reusable project card
│           ├── Publication.jsx         # Research paper card
│           └── Copyright.jsx           # Footer
│
└── index.html                          # Title: "Hello I am Ashish Gupta..."
