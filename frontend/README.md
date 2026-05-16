# SkillForge Frontend

A clean, professional React frontend for analyzing GitHub repositories and extracting skill patterns.

## Features

- 🎯 URL input for GitHub repositories
- 🔄 Real-time progress indicator during analysis
- 📊 Skill name display upon completion
- 📥 Download button for skill package ZIP files
- 🌙 Modern dark theme UI
- 📱 Responsive design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on http://localhost:3000

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at http://localhost:5173

## Build

Create a production build:
```bash
npm run build
```

## Usage

1. Enter a GitHub repository URL (e.g., `https://github.com/username/repository`)
2. Click the "Analyze" button
3. Wait for the analysis to complete
4. View the detected skill name
5. Click "Download Skill Package" to get the ZIP file

## Tech Stack

- React 18
- Vite
- Axios
- CSS3 with modern features (gradients, animations, backdrop-filter)

## API Integration

The frontend communicates with the backend API at:
- POST `/api/analyze` - Analyze repository and get skill data
- GET `/downloads/:filename` - Download the generated ZIP file