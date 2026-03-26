# Alex Chen — Personal Portfolio & Blog

A production-ready personal portfolio website with a full blog management system. Built with React + Vite and deployed on Vercel.

**Live Demo:** https://alexchen-portfolio.vercel.app  
**Admin credentials:** `admin` / `portfolio2025`

---

## What I Built

A multi-page portfolio site with:

- **Home** — Bio, photo, skills, and social links
- **Projects** — Showcase of 3 real projects with tech stacks and links
- **Blog** — Public listing and reading of published posts
- **Admin Portal** — Protected CRUD interface for managing blog posts

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| State | React Context API |
| Storage | localStorage (frontend-only) |
| Icons | Lucide React |
| Fonts | Google Fonts (Playfair Display, DM Mono, DM Sans) |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── components/
│   ├── Nav.jsx              # Global navigation
│   └── ProtectedRoute.jsx   # Auth guard for /admin
├── context/
│   ├── AuthContext.jsx      # Login / session state
│   └── BlogContext.jsx      # Blog CRUD state + localStorage sync
├── data/
│   └── blogStore.js         # Initial seed data + storage helpers
├── pages/
│   ├── Home.jsx / .css      # Landing page
│   ├── Projects.jsx / .css  # Projects showcase
│   ├── Blog.jsx / .css      # Blog listing
│   ├── BlogPost.jsx / .css  # Individual post reader
│   ├── Login.jsx / .css     # Admin login
│   └── Admin.jsx / .css     # Blog management dashboard
├── index.css                # Global design system
├── App.jsx                  # Root with routes
└── main.jsx                 # React entry point
```

---

## Run Locally

```bash
# Clone the repo
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Admin Portal

Navigate to `/login` or click **Admin** in the navbar.

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `portfolio2025` |

From the admin panel you can:
- View all posts (with published/draft status)
- Create new posts with title, excerpt, content, and tags
- Edit any existing post
- Toggle published ↔ draft status
- Delete posts (with confirmation modal)

Blog posts are persisted in `localStorage`, so they survive page refreshes within the same browser.

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — framework is auto-detected as Vite
```

The included `vercel.json` handles SPA routing so direct URLs like `/blog/my-post` work correctly.

---

## AI Tools Used

| Tool | How It Was Used |
|------|----------------|
| **Claude (Anthropic)** | Generated the full project scaffold, component architecture, CSS design system, and all page components |
| **GitHub Copilot** | Autocomplete for repetitive patterns (form handlers, CSS variables) |

**AI vs Manual split:** ~85% AI-generated scaffold, ~15% manual customization (personal info, design tweaks, content)

**Did I understand the code?** Yes — every component follows standard React patterns (hooks, context, controlled inputs). The routing uses React Router v6 with `<Routes>` and `<Route>`. Auth state uses `sessionStorage` so it clears on tab close. Blog state uses `localStorage` for persistence without a backend.

---

## Customization

To make this your own:

1. **Name/bio** → Edit `src/pages/Home.jsx` hero section
2. **Projects** → Edit the `PROJECTS` array in `src/pages/Projects.jsx`
3. **Admin password** → Edit `ADMIN_PASS` in `src/context/AuthContext.jsx`
4. **Colors** → Edit CSS variables in `src/index.css` under `:root`
5. **Photo** → Replace the initials placeholder in `Home.jsx` with an `<img>` tag

---

## License

MIT — feel free to use this as a template for your own portfolio.
