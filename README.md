# NayePankh Foundation Website

A modern, fully responsive NGO website built with React + Vite + Tailwind CSS + Framer Motion.

## 🚀 Tech Stack

- **React 18** — UI framework
- **Vite** — Lightning-fast dev server & build tool
- **Tailwind CSS v3** — Utility-first styling
- **Framer Motion** — Smooth animations & transitions
- **React Icons** — Icon library

---

## 📦 Installation & Running in VS Code

### Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) v18+ (LTS recommended)
- [VS Code](https://code.visualstudio.com/)

### Step-by-step Setup

**1. Open the project folder in VS Code**
```
File → Open Folder → select `nayepankh-foundation`
```

**2. Open the integrated terminal**
```
Terminal → New Terminal   (or Ctrl + `)
```

**3. Install dependencies**
```bash
npm install
```

**4. Start the development server**
```bash
npm run dev
```

**5. Open in browser**

The terminal will show:
```
  ➜  Local:   http://localhost:5173/
```
Open that URL in your browser. The site hot-reloads on every save.

---

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder — ready to deploy to Netlify, Vercel, or GitHub Pages.

---

## 📁 Project Structure

```
nayepankh-foundation/
├── public/
│   ├── favicon.svg
│   └── logo.jpg
│
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Hero.jsx
│   │   ├── Impact.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── Logo.jsx
│   │   ├── Navbar.jsx
│   │   ├── Programs.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Volunteer.jsx
│   │   └── SafeImage.jsx
│
│   ├── hooks/
│   │   ├── useCounter.js
│   │   ├── useDarkMode.js
│   │   └── useScrollReveal.js
│
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🌙 Dark Mode | Toggle persisted in localStorage |
| 📱 Responsive | Mobile, tablet, desktop |
| 🎬 Animations | Framer Motion scroll reveals |
| 📊 Counters | Animated stats on scroll |
| ✅ Form Validation | Volunteer form with real-time errors |
| 💾 LocalStorage | Volunteer submissions stored locally |
| ⬆️ Back to Top | Floating button after scrolling |
| ⏳ Loading Screen | Branded splash on first load |
| 🔍 SEO | Meta tags, semantic HTML |

---

## 🎨 Recommended VS Code Extensions

- **ES7+ React/Redux/React-Native snippets** — React code snippets
- **Tailwind CSS IntelliSense** — Tailwind autocomplete
- **Prettier** — Code formatting
- **Auto Import** — Auto-import React components

---

## 📝 Customization

- **Colors**: Edit `tailwind.config.js` → `theme.extend.colors`
- **Content**: Update text directly in each component file
- **Programs**: Modify the `programs` array in `Programs.jsx`
- **Social links**: Update `href` values in `Footer.jsx` and `Contact.jsx`
- **NGO info**: Update contact details in `Contact.jsx`

---

*Built with ❤️ by student volunteers for NayePankh Foundation*
