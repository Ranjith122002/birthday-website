# 🎂 Birthday Surprise Website 💙

A beautiful multi-page birthday surprise website with denim blue aesthetic, animations, and interactive elements.

---

## 📁 Project Structure

```
birthday-website/
├── index.html               ← Landing page (heart photo + calendar)
├── pages/
│   ├── letter.html          ← Dear Love letter page
│   ├── present.html         ← Cork board "Present for you"
│   ├── wish.html            ← Make a Wish (blow out candle!)
│   ├── invite.html          ← Birthday invitation card
│   └── memories.html        ← Cute Memories carousel
├── css/
│   ├── global.css           ← Shared variables, animations
│   ├── landing.css          ← Landing page styles
│   └── pages.css            ← All inner pages styles
├── js/
│   ├── hearts.js            ← Floating hearts & stars
│   ├── calendar.js          ← September 2025 calendar renderer
│   └── animations.js        ← Confetti, rain, waveform helpers
├── assets/
│   └── images/              ← Replace these with real photos!
│       ├── hero-photo.svg   ← Main heart frame photo
│       ├── couple.svg       ← Couple photo on calendar
│       ├── photo1.svg       ← Memory photos (4 total)
│       ├── photo2.svg
│       ├── photo3.svg
│       └── photo4.svg
└── README.md
```

---

## 🖼️ How to Replace Photos

Simply replace the `.svg` placeholder files in `assets/images/` with your own `.jpg` or `.png` photos:

1. Rename your photos to match: `hero-photo.jpg`, `couple.jpg`, `photo1.jpg`, etc.
2. Update the `src` attributes in the HTML files:
   - `index.html` → heart SVG image href
   - `pages/letter.html` → 4 photo frames
   - `pages/invite.html` → couple photo

---

## 🎵 How to Add Music

1. Add your `.mp3` file to `assets/` (e.g., `assets/song.mp3`)
2. In `pages/memories.html`, find the `toggleMusic()` function and add:
```javascript
const audio = new Audio('../assets/song.mp3');
function toggleMusic() {
  musicPlaying = !musicPlaying;
  musicPlaying ? audio.play() : audio.pause();
  // ... rest of function
}
```

---

## ✏️ Customization

| What to change | Where |
|---|---|
| Person's name ("Muza") | `pages/invite.html`, `pages/landing-hero.html` |
| Birthday date (27 Sept) | `pages/invite.html`, `js/calendar.js` |
| Love letter text | `pages/letter.html` → `.letter-body-text` |
| Memory card texts | `pages/memories.html` → `memories[]` array |
| Gift reveal messages | `pages/present.html` → `gifts{}` object |
| Colors/theme | `css/global.css` → `:root` variables |

---

## 🚀 Free Deployment Options

### Option 1: Netlify (Recommended — Easiest)
1. Go to [https://netlify.com](https://netlify.com) → Sign up free
2. Drag & drop the entire `birthday-website/` folder onto the deploy area
3. Done! You get a live URL like `https://birthday-muza.netlify.app`
4. Share the link with anyone!

### Option 2: GitHub Pages (Free)
1. Create a free [GitHub](https://github.com) account
2. Create a new repository (e.g. `birthday-website`)
3. Upload all files to the repo
4. Go to Settings → Pages → Source: `main` branch / `root`
5. Your site is live at `https://yourusername.github.io/birthday-website`

### Option 3: Vercel (Free)
1. Go to [https://vercel.com](https://vercel.com) → Sign up
2. Import GitHub repo or drag & drop folder
3. Deploy — get instant URL

### Option 4: Run Locally (VS Code)
1. Open the folder in VS Code
2. Install **Live Server** extension
3. Right-click `index.html` → "Open with Live Server"
4. Opens at `http://localhost:5500`

---

## 💙 No server needed — pure HTML/CSS/JS!
This site is 100% static. No database, no backend. Works on any free hosting platform.
