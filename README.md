# Instagram Stories- Mobile View Demo

A **mobile-first** web UI that mimics a simplified **Instagram Stories** experience: a horizontal row of image stories, a full-screen viewer, **5-second auto-advance**, **left/right tap zones** for manual navigation, **progress bars**, and **loading placeholders** — without using third-party carousel, story, or animation libraries for the core behavior.

Data is loaded from a static JSON file served with the app (no backend required for the assignment).

## Tech Stack

- **React 19** (UI)
- **TypeScript** (typing)
- **Vite** (dev server & build)
- **Tailwind CSS v4** (layout & styling only — not used for story/carousel logic)

Core story timing, navigation, and progress UI are implemented with **React hooks**, **DOM events**, and **CSS** (`setTimeout`, touch/click handlers, keyframe animations).

## Features

1. **Mobile-only layout:** Single column capped at `max-w-sm` (~384px), centered on the page so the experience reads as a phone-width.
2. **Story rail:** Horizontally scrollable list of **image-only** stories with circular thumbnails (Instagram-style ring).
3. **External data:** Stories are **fetched** from `public/stories.json` at runtime (`fetch('/stories.json')`).
4. **Viewer entry:** Tapping a thumbnail opens the full-screen viewer starting at that story.
5. **Manual navigation:** **Left half** of the screen → previous story; **right half** → next (first story cannot go back; last story advances exit the viewer).
6. **Auto-play:** Each story advances automatically after **5 seconds**; the timer **resets** on manual navigation and waits until the **current image has loaded** before counting down.
7. **Loading UX:** Pulse placeholder behind the image; image fades in when ready; **next** story image is **preloaded** when possible.
8. **Progress indicators:** One segment per story at the top — completed segments full, current segment animates over 5s, upcoming segments empty (pauses when the user long-presses to pause).
9. **Optional polish:** Short **fade-in** on story images; **swipe** left/right and **keyboard** arrows for easier testing; **long-press** to pause (assignment-optional).

## Project Structure (high level)

```
public/stories.json     # Story list (id, image URL, username)
src/App.tsx             # App state, fetch, timer wiring, preload
src/components/         # StoryList, StoryThumbnail, StoryViewer, StoryContent, ProgressBar
src/hooks/useStoryTimer.ts
src/types/story.ts
```

## Quick Start (local)

```bash
# 1. Clone the repository and install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open the URL **http://localhost:5173**