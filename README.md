# 📅 Vintage Interactive 2026 Calendar
Welcome to the Vintage Interactive Calendar, a highly polished, mobile-optimized React application. Built from the ground up, this project blends a vintage lithographic poster design with modern UI/UX paradigms—featuring swipe gestures, drag-and-drop state management, and dynamic color extraction synchronized with local storage!

## 🚀 Key Features
This application departs from a static component approach, incorporating robust, production-ready interactive features:

### 1. 🎨 Dynamic Theme Extraction (fast-average-color)
The header UI dynamically adjusts its background color to complement the dominant color of the active vintage poster artwork. As you turn the calendar pages to a new month, the app asynchronously extracts the new palette and seamlessly crossfades the header to harmonize the aesthetics.

### 2. 📱 Mobile-First Swipe Gestures (react-swipeable)
Engineered for touch-screen devices. The entire calendar wrapper supports native swipe gestures, allowing users to fluidly transition between months. The implementation calculates directional deltas without hijacking the browser's native vertical scrolling (touch-pan-y).

### 3. ✨ Contextual Glassmorphism Dropdowns
Clicking the Month or Year typography triggers a custom, glassmorphism modal with a deep Gaussian backdrop blur. These vertically projected dropdowns allow for rapid time travel, completely hiding native OS scrollbars while preserving flawless scrolling physics.

### 4. 📝 HTML5 Drag-and-Drop Sticky Notes
Each date natively accepts interactive "Sticky Notes":

- **Persistent State:** Notes are mapped to specific dates and saved permanently via localStorage.
- **Physical Drag-and-Drop:** Utilizing the native HTML5 Drag API (with mobile polyfills), users can grab and slide notes across different calendar DateCells.
- **Dropzone UI:** Dragging over a valid cell triggers dashed visual drop-zones, and dropping the note automatically updates the underlying state mapping.

### 5. Localized Holiday Tooltips (2026)
The calendar is pre-loaded with a comprehensive 2026 public holiday dictionary. Holidays are rendered inline using native emojis, and hovering over a flagged cell reveals a custom Tailwind-rendered tooltip, completely bypassing clunky default OS titles.

### 6. ♿ Deep Accessibility Support (A11y)
Operability extends beyond the mouse. The grid architecture supports complex accessibility standards:

- **Keyboard Navigation:** Full arrow-key and Tab traversal matrices for navigating dates.
- **Screen Reader Support:** Customized aria-label attributes calculate precise date strings, selection boundaries, and holiday flags for visually impaired users.

## 🛠️ Architectural Stack
This stack prioritizes rapid component generation, fluid animations, and custom styling over heavy component libraries:

- **Framework:** React 18 + Vite
- **Styling Architecture:** Tailwind CSS (Pure custom mappings, no external UI libs)
- **Animation Engine:** framer-motion
- **Touch Gestures:** react-swipeable
- **Color Extraction:** fast-average-color
- **Icons:** lucide-react
- **Data Persistence:** Custom React hooks bridging state to localStorage

## ⚙️ How to Run Locally
To spin up the local development environment and inspect the application:

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed locally (Version 18+ recommended).

### Clone & Navigate

```bash
git clone <your-repo-url>
cd interactive-calendar
```

### Install Core Dependencies

```bash
npm install
```

### Boot the Development Server
Start Vite's Hot Module Replacement server:

```bash
npm run dev
```

### Interact with the App
Open your browser to `http://localhost:5173`.

Try writing a sticky note and dragging it to a new day, swiping horizontally across the grid to change months, or clicking the Year text to jump through time!
