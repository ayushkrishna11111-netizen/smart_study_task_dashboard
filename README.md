# Unit 1 — Smart Study & Task Dashboard

A clean, responsive, feature-rich static web application built with **pure vanilla HTML5, modern CSS3, and ES6+ JavaScript**. Designed specifically for students and learners to organize study tasks, take notes with instant auto-save, track progress visually, and leverage AI study tools (with robust offline fallback mode).

---

## Features

1. **Task Manager**:
   - Add new study tasks with priority levels (**High**, **Medium**, **Low**).
   - Edit existing tasks or mark tasks as completed via interactive checkboxes.
   - Delete individual tasks or bulk-clear completed tasks.
   - Visual priority badges color-coded for quick scanning.

2. **Controls & Live Progress View**:
   - **Filter by All / Pending / Completed**: Instantly toggle between task states.
   - **Live Search Bar**: Filter tasks instantly by keyword as you type.
   - **Dynamic Progress View**: Features a live SVG Donut Ring and linear progress bar that automatically calculate completion percentage and match the active task list in real-time.

3. **Study Notes (LocalStorage Persistence)**:
   - Dedicated notes textarea that auto-saves instantly to browser `localStorage` as you type (with live "Saving..." / "Saved" status feedback).
   - Both tasks and notes persist securely across page refreshes.

4. **AI Study Helper**:
   - Choose from three AI actions: **Summarize Notes**, **Generate Quiz Questions**, or **Create Study Plan**.
   - **Optional Proxy URL**: Point to any backend proxy endpoint (e.g. your own OpenAI/LLM wrapper). If left blank or if connection fails, it automatically falls back to a fully functional **Offline Fallback Mode** with smart generated summaries and quizzes.
   - **No API Keys in Frontend**: Secure by design with zero API keys exposed in frontend code.

---

## File Structure

```text
smart_study_dashboard/
├── index.html    # Semantic HTML structure
├── style.css     # Modern CSS with custom variables, Flexbox/Grid, and responsive layout
├── app.js        # Vanilla ES6+ JavaScript (State, LocalStorage, DOM manipulation, AI proxy/fallback)
└── README.md     # Documentation and run/deployment guide
```

---

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser (Chrome, Firefox, Edge, Safari), OR serve via a local static server (e.g., VS Code **Live Server** extension or `python -m http.server`).
3. No build steps, no npm installation, and no bundling required!

---

## Deploying to GitHub Pages

1. Push this repository to a public GitHub repository.
2. Navigate to your repository on GitHub.
3. Go to **Settings** > **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, and choose `main` (or `master`) branch and `/ (root)` folder.
5. Click **Save**. Your Smart Study Dashboard will be live at `https://<your-username>.github.io/<repository-name>/`!
