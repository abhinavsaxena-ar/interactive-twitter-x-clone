# 🐦 Chirp — Say It Louder

> A bold, playful Twitter/X-inspired social media demo built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 **Auth** | Sign up & log in with handle + password (localStorage-persisted) |
| 🏠 **Home Feed** | Chronological timeline of all top-level posts |
| 🧵 **Threads** | Click any post to open its thread — reply, like, repost in-context |
| 👤 **Profiles** | User profiles with banner, stats, chirp list, and inline bio editing |
| 🔍 **Explore** | Search posts and people by keyword; trending topics panel |
| ✍️ **Compose** | Rich compose box with 280-char limit ring, stock image picker, Ctrl+Enter to post |
| ❤️ **Reactions** | Like (with heart-burst animation) and Repost toggles with live counts |
| 🌙 **Dark / Light Mode** | Full theme toggle — respects system preference, persists to `localStorage` |
| 📱 **Responsive** | Mobile-first layout with sticky bottom nav on small screens |
| 🎨 **Neo-Brutalist UI** | Hard shadows, bold borders, bouncy hover effects, and pop-in animations |

---

## 🖥️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, `'use client'` components) |
| Language | [TypeScript 5.7](https://www.typescriptlang.org/) |
| UI Library | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) + [tw-animate-css](https://github.com/ayunami2000/tw-animate-css) |
| UI Primitives | [ShadCN](https://ui.shadcn.com/) + [Base UI](https://base-ui.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Fonts | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings) + [Inter](https://fonts.google.com/specimen/Inter) (body) |
| State | React Context + `localStorage` (no backend) |
| Package Manager | [pnpm](https://pnpm.io/) |
| Analytics | [Vercel Analytics](https://vercel.com/analytics) (production only) |

---

## 📁 Project Structure

```
interactive-twitter-x-clone/
├── app/
│   ├── globals.css        # Tailwind imports, design tokens, animations
│   ├── layout.tsx         # Root HTML shell, fonts, metadata
│   └── page.tsx           # Auth gate → AppShell or AuthScreen
│
├── components/
│   ├── app-shell.tsx      # Main layout: sidebar + main + right rail + mobile nav
│   ├── auth-screen.tsx    # Sign up / Log in page
│   ├── avatar.tsx         # Coloured initials avatar
│   ├── compose-box.tsx    # Tweet composer with char ring + image picker
│   ├── compose-modal.tsx  # Modal wrapper for ComposeBox
│   ├── explore-view.tsx   # Search + trending page
│   ├── home-feed.tsx      # Timeline feed with empty state
│   ├── post-card.tsx      # Single post with actions (like, repost, reply, share)
│   ├── profile-view.tsx   # User profile with inline bio editing
│   ├── right-rail.tsx     # Sidebar: search, trending, who-to-follow
│   ├── sidebar.tsx        # Left nav: pages, compose, theme toggle, logout
│   ├── thread-view.tsx    # Single post thread + reply composer
│   ├── view-header.tsx    # Sticky header with history-aware back button
│   └── ui/
│       └── button.tsx     # Base button primitive
│
├── lib/
│   ├── format.ts          # timeAgo, compactNumber, initials helpers
│   ├── nav.tsx            # NavContext with history stack + goBack()
│   ├── seed.ts            # Seed users, posts, and trending topics
│   ├── store.tsx          # Global state: auth, posts, likes, reposts, bio edit
│   ├── types.ts           # User and Post TypeScript types
│   └── utils.ts           # cn() class name utility
│
├── public/
│   └── posts/             # Stock images used by seed posts + compose picker
│
├── next.config.mjs        # Next.js configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── pnpm-lock.yaml         # Lockfile
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) (install with `npm i -g pnpm`)

### Install Dependencies

```bash
pnpm install
```

### Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
pnpm build
pnpm start
```

---

## 🔑 Demo Credentials

The app ships with a seeded demo account you can log in with immediately:

| Field | Value |
|---|---|
| Handle | `@abhi` |
| Password | `2334` |

> **Note:** All accounts and posts live entirely in your browser's `localStorage`. Nothing is sent to any server.

---

## 🏗️ Architecture Notes

### No Backend

Chirp is a **fully front-end** demo app. There is no API, database, or server. Everything — users, posts, likes, reposts — is stored in the browser's `localStorage` under these keys:

| Key | Contents |
|---|---|
| `chirp.users.v1` | Array of `User` objects |
| `chirp.posts.v1` | Array of `Post` objects (includes replies) |
| `chirp.session.v1` | Currently logged-in user ID |
| `chirp.theme` | `"dark"` or `"light"` preference |

### State Management

All global state lives in `StoreProvider` ([`lib/store.tsx`](./lib/store.tsx)), a React Context that exposes:
- Auth: `signup`, `login`, `logout`
- Posts: `addPost`, `toggleLike`, `toggleRepost`, `getReplies`, `replyCount`
- Users: `getUser`, `getUserByHandle`, `updateBio`

### Navigation

Chirp uses a **custom client-side router** (no Next.js `router`) via `NavContext` ([`lib/nav.tsx`](./lib/nav.tsx)). Navigation history is maintained in a `useRef` array inside `AppShell`, enabling proper back-button behaviour across Home → Thread → Profile journeys.

### Password Security

Passwords are encoded with `btoa(encodeURIComponent(password))` before storage. This is **not cryptographic** — it's a demo app. Do not use real passwords here.

### Theming

The design system uses **OKLCH colour tokens** defined in `globals.css`. The `.dark` class on `<html>` switches the full token set. Toggling dark mode adds/removes this class and saves the preference.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/my-feature`
3. **Commit** your changes: `git commit -m "feat: add my feature"`
4. **Push** to your branch: `git push origin feat/my-feature`
5. **Open** a Pull Request

Please keep PRs focused. For larger changes, open an issue first to discuss the approach.

---

## 📜 License

This project is licensed under the **MIT License** — see [`LICENSE`](./LICENSE) for details.

---

## 🔗 Links

- **Repository:** https://github.com/abhinavsaxena-ar/interactive-twitter-x-clone
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS v4:** https://tailwindcss.com/docs
