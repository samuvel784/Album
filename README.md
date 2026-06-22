# 🎓 Class Memory Website — 2023–2026 Batch

> *"From strangers to unforgettable stories"*

A premium digital yearbook built entirely on the frontend with VANTA.BIRDS hero animation, student carousel, and media galleries. No backend required!

---

## 🚀 Quick Start

```bash
cd frontend
npm install
npm run dev          # → http://localhost:5173
```

To build for production:
```bash
npm run build        # → outputs to frontend/dist/
```

---

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect the configuration from `vercel.json`
4. Deploy! ✨

The `vercel.json` is already configured:
- Build command: `cd frontend && npm install && npm run build`
- Output directory: `frontend/dist`

### GitHub Pages / Netlify
1. Build: `cd frontend && npm run build`
2. Deploy the `frontend/dist` folder
3. Configure your hosting to serve `index.html` for all routes

---

## 📄 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, student carousel, media navigation |
| `/images` | Images | Free-flowing image gallery with hover effects |
| `/videos` | Videos | Free-flowing video gallery with inline playback |
| `/student/:id` | Profile | Student profile with combined media gallery |

---

## 🎬 Adding Media

**Videos** → Drop `.mp4`/`.webm` into `frontend/public/assets/videos/`  
**Photos** → Drop `.jpg`/`.png` into `frontend/public/assets/images/gallery/`

Then update `frontend/src/data/media.json`:
```json
{
  "gallery": [
    { "id": "g1", "src": "/assets/images/gallery/photo-01.jpg" }
  ],
  "videos": [
    { "id": "v1", "src": "/assets/videos/first-day.mp4" }
  ]
}
```

---

## 👥 Managing Students

Edit `frontend/src/data/students.js` to:
- Add new students
- Update student information
- Modify taglines, quotes, and messages

Each student object includes:
```js
{
  id: 1,
  name: "Student Name",
  tagline: "A memorable tagline",
  dept: "Computer Applications",
  bio: "Personal memory...",
  quote: "Favorite quote",
  bestMoment: "Best college moment",
  messageToClass: "Message to classmates",
  profileImage: null,  // Optional: path to custom image
  joinYear: 2023,
  graduationYear: 2026,
  rollNumber: "CS23001"
}
```

---

## 📁 Project Structure

```
class-memory-website/
├── vercel.json              # Vercel deployment config
├── .vercelignore           # Ignore everything except frontend
└── frontend/
    ├── index.html          # Three.js + Vanta.Birds CDN
    ├── package.json        # Dependencies
    ├── vite.config.js      # Vite configuration
    ├── public/assets/      # Static assets
    │   ├── images/
    │   │   ├── avatars/    # avatar01.svg – avatar38.svg
    │   │   └── gallery/    # Gallery photos
    │   └── videos/         # Video files
    └── src/
        ├── App.jsx         # Main app with routing
        ├── pages/
        │   ├── Home.jsx              # Hero + Carousel + Media buttons
        │   ├── Images.jsx            # Image gallery
        │   ├── Videos.jsx            # Video gallery
        │   └── StudentProfile.jsx   # Individual profile
        ├── components/
        │   ├── HeroSection.jsx          # VANTA.BIRDS hero
        │   ├── FriendshipSection.jsx   # Animated quotes
        │   ├── StudentCarousel.jsx     # Horizontal scrolling cards
        │   ├── StudentCard.jsx         # Individual student card
        │   ├── MasonryGrid.jsx        # Masonry layout for media
        │   ├── Navbar.jsx             # Navigation bar
        │   ├── Footer.jsx             # Footer
        │   ├── ScrollProgress.jsx     # Progress indicator
        │   └── SkeletonLoader.jsx     # Loading states
        ├── utils/
        │   ├── api.js                   # Local data access
        │   └── avatarGenerator.js       # SVG fallback avatars
        └── data/
            ├── students.js              # Student data (38 students)
            └── media.json               # Videos & images metadata
```

---

## 🎯 Design Features

| Feature | Description |
|---------|-------------|
| **Theme** | Friendship / Memories / Emotional |
| **Bird Animation** | VANTA.BIRDS with 5 birds, star field |
| **Student Cards** | Horizontal scrollable carousel with drag |
| **Images Page** | Free-flowing masonry with hover zoom |
| **Videos Page** | Free-flowing layout with inline playback |
| **Performance** | Lazy loading, React.memo, optimized animations |
| **Fully Static** | No backend, no authentication, all data local |

---

## 🛠 Customization

| What | Where |
|------|-------|
| Student data | `frontend/src/data/students.js` |
| Media files | `frontend/src/data/media.json` |
| Bird colors | `HeroSection.jsx` → `color1` / `color2` |
| Theme colors | `frontend/src/index.css` → CSS variables |
| Avatars | `frontend/public/assets/images/avatars/` |

---

## 🔧 Technical Stack

- **React 18** - UI library
- **React Router 6** - Client-side routing  
- **Framer Motion** - Smooth animations
- **Vite 8** - Fast build tool
- **VANTA.js** - 3D bird animation
- **Three.js** - WebGL rendering

---

## 📝 Notes

- This is a **frontend-only** application - no backend required
- All student data is stored in `frontend/src/data/students.js`
- Media metadata is in `frontend/src/data/media.json`
- All routes work with browser history (no hash routing)
- Fully deployable to Vercel, Netlify, GitHub Pages, etc.

---

## 🚫 What Was Removed

This version has been simplified to work **completely in the frontend**:
- ❌ No backend server
- ❌ No authentication/password system
- ❌ No database
- ❌ No file uploads
- ❌ No JWT tokens
- ✅ Pure static site that can be deployed anywhere

---

*Made with memories · 2023–2026 Batch*
