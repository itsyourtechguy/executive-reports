# Fast Track Dashboard

A modern executive dashboard application built with React + TypeScript frontend and Express + TypeScript backend, designed to emulate Fast Track's executive-facing reports with clean layouts, strong typography, and visual appeal.

## 📋 Project Overview

This project demonstrates a full-stack application featuring:

- **Section Overview Screen**: Displays high-level strategic metrics with scores, trends, and comparative benchmarks
- **Deep Dive Insight Screen**: Provides detailed analysis of strategic execution gaps with actionable insights
- **Clean Component Architecture**: Modular, reusable React components with TypeScript
- **RESTful API Backend**: Express server providing mock data endpoints
- **Responsive Design**: Modern UI with smooth animations and professional aesthetics

### Tech Stack

**Frontend:**
- React 19.2.0
- TypeScript 5.9.3
- Vite (build tool)
- React Router DOM 7.10.1
- CSS3 with modern design patterns

**Backend:**
- Node.js with Express 4.18.2
- TypeScript 5.3.3
- CORS enabled for cross-origin requests
- ts-node-dev for development

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)

### Installation

1. **Clone the repository** (if not already done):
```bash
git clone https://github.com/itsyourtechguy/executive-reports.git
cd test
```

2. **Install backend dependencies**:
```bash
cd backend
npm install
```

3. **Install frontend dependencies**:
```bash
cd ../frontend
npm install
```

## 🏃 Running the Application

You need to run both the backend server and frontend development server simultaneously.

### Option 1: Using Two Terminal Windows

**Terminal 1 - Start the Backend Server:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:8000`

**Terminal 2 - Start the Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

### Option 2: Using a Single Terminal (Windows PowerShell)

```bash
# From the project root directory
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"
```

### Accessing the Application

Once both servers are running:
- **Frontend**: Open your browser and navigate to `http://localhost:5173`
- **Backend API**: Available at `http://localhost:8000`

## 📁 Project Structure

```
test/
├── backend/                 # Express + TypeScript backend
│   ├── server.ts           # Main server file with API endpoints
│   ├── package.json        # Backend dependencies
│   └── tsconfig.json       # TypeScript configuration
│
├── frontend/               # React + TypeScript frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page-level components
│   │   ├── services/      # API service layer
│   │   ├── constants/     # Constants and configurations
│   │   ├── App.tsx        # Main app component with routing
│   │   ├── main.tsx       # Application entry point
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   └── vite.config.ts     # Vite configuration
│
└── README.md              # This file
```

## 🔌 API Endpoints

The backend provides the following REST endpoints:

- `GET /` - Health check endpoint
- `GET /overview` - Returns section overview data (scores, trends, benchmarks)
- `GET /insights` - Returns deep dive insights with strategic analysis

## 🛠️ Development Scripts

### Backend

```bash
npm run dev      # Start development server with auto-reload
npm run start    # Start production server
npm run build    # Compile TypeScript to JavaScript
npm run serve    # Run compiled JavaScript
```

### Frontend

```bash
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎨 Features

- **Real-time Data Fetching**: Frontend communicates with backend API
- **Type Safety**: Full TypeScript implementation across the stack
- **Modern UI/UX**: Clean design with smooth animations and transitions
- **Responsive Layout**: Works seamlessly across different screen sizes
- **Component Reusability**: Well-structured component architecture
- **Error Handling**: Graceful error states and loading indicators

## 🔧 Configuration

### Backend Port

The backend runs on port `8000` by default. To change this, modify the `PORT` constant in `backend/server.ts`:

```typescript
const PORT = 8000; // Change to your desired port
```

### Frontend API URL

The frontend is configured to connect to `http://localhost:8000`. If you change the backend port, update the API base URL in `frontend/src/services/api.ts`.

### CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000` (alternative port)

Add additional origins in `backend/server.ts` if needed.

## 📝 Notes

- The application uses mock data for demonstration purposes
- Both servers must be running for the application to work properly
- Hot module replacement (HMR) is enabled for both frontend and backend during development
- TypeScript strict mode is enabled for better type safety

## 🐛 Troubleshooting

**Port already in use:**
- Backend: Change the `PORT` in `backend/server.ts`
- Frontend: Vite will automatically suggest an alternative port

**CORS errors:**
- Ensure the backend CORS configuration includes your frontend URL
- Check that both servers are running

**Dependencies issues:**
- Delete `node_modules` and `package-lock.json` in both directories
- Run `npm install` again

**Happy Coding! 🚀**
