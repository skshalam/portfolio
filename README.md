# Portfolio — Next.js + Ant Design

A modern, dark-themed senior frontend developer portfolio built with **Next.js 14** and **Ant Design 5**.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with AntdRegistry
│   └── page.tsx            # Home page with ConfigProvider
├── components/
│   ├── Cursor.tsx          # Custom cursor (client)
│   ├── Navbar.tsx          # Sticky nav with scroll effect
│   ├── Hero.tsx            # Hero section with stats card
│   ├── Marquee.tsx         # Tech stack scrolling banner
│   ├── About.tsx           # Bio + Ant Design Progress bars
│   ├── Projects.tsx        # Project grid with Ant Design Tags
│   ├── Experience.tsx      # Career timeline (Ant Design Timeline)
│   ├── Contact.tsx         # Contact links
│   └── Footer.tsx
├── data/
│   └── portfolio.ts        # All your data (edit here!)
└── styles/
    └── globals.css         # Design tokens & animations
```

## ✏️ Customization

All portfolio content lives in **`src/data/portfolio.ts`** — edit:
- `skills` — your tech stack & proficiency levels
- `projects` — your featured projects
- `experiences` — your career history
- `techStack` — marquee items

Update your name, email, and social links in the components directly.

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--accent` | `#c6f135` (lime green) |
| `--accent2` | `#38c9f5` (cyan) |
| `--bg` | `#08090c` (near black) |
| Font Display | Syne |
| Font Mono | DM Mono |
| Font Serif | Instrument Serif |

## 🛠 Tech Stack

- **Next.js 14** — App Router, SSR
- **Ant Design 5** — Progress, Timeline, Tag, Button, ConfigProvider
- **TypeScript** — Full type safety
- **CSS Variables** — Custom design tokens
