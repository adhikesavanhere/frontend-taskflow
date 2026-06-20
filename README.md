# TaskFlow - SaaS Product Landing Page

TaskFlow is a premium, fully responsive, modern SaaS landing page built from scratch using clean semantic HTML5, modern CSS3 (Flexbox, Grid, custom properties), and vanilla ES6 JavaScript.

## Features

- **Dynamic Theme Mode**: Real-time switching between dark and light modes, with user preferences persisted in `localStorage`.
- **Responsive Navigation**: Hamburger overlay menu optimized for mobile screens with ARIA accessibility.
- **Interactive blog (Bonus API Feature)**: Feeds from JSONPlaceholder API (`/posts`) dynamically displaying the latest 6 posts with a loading skeleton overlay and retry state management.
- **Client-Side Form Validation**: Interactive inline input checking, regex-based email verification, and proper custom error messages before form submission.
- **Aesthetic Cards**: Grid-based layouts for 6 feature cards and 3 tiered pricing cards. The "Professional" plan contains custom badges and distinct visuals to emphasize recommendations.
- **Accessibility & Performance**: Built with strict HTML5 semantics, image lazy-loading, keyboard-friendly layouts, and focus management.

## Project Structure

```text
frontend-task/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── app.js
├── images/
│   └── dashboard.png
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

To view the site locally, you can open `index.html` directly in your browser. However, because the blog section relies on native ES6 JavaScript modules and fetches external data, running a local development server is recommended to avoid CORS policies or local security restrictions in certain environments.

### Running with a Local Server

You can start a simple server using Python or Node.js in the root `frontend-task/` directory.

#### Option A: Node.js (http-server)
```bash
npx http-server
```

#### Option B: Python
```bash
# Python 3
python -m http.server 8000
```
Then, navigate to `http://localhost:8000` (or the port specified) in your browser.

## Tech Stack
- **Structure**: HTML5 Semantic Tags
- **Styling**: Modern CSS3 (Flexbox, CSS Grid, Custom Variables for Theme Toggle, Transition effects)
- **Scripting**: ES6 JavaScript (Fetch API, validation, theme management, hamburger toggles)

## License
Created as an interview assignment for a frontend developer role.
