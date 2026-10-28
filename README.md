# CyberGuard

CyberGuard is a learning project for a personal security checkup. Version 1 will help people review everyday security habits, understand their results, and choose practical improvements.

## First milestone: clean project foundation

```text
CyberGuard/
├── frontend/   React + Vite app; prepared for Vercel
├── backend/    Node.js + Express API starter
└── README.md
```

The frontend and backend have separate package files so they can be developed and deployed independently. Firebase Authentication and Firestore are planned for a later milestone; no accounts, personal data, or assessment answers are collected yet.

## Run locally

Install dependencies in each app folder, then start each process in its own terminal:

```powershell
cd frontend
npm install
npm run dev
```

```powershell
cd backend
npm install
npm run dev
```

The Vite development server prints the frontend address. The API listens on `http://localhost:3001`; visit `/api/health` to see its starter health response. `PORT` can change the API port.

## Deploy the frontend to Vercel

Import this Git repository into Vercel and set the project's **Root Directory** to `frontend`. Vercel will use the Vite defaults: build command `npm run build` and output directory `dist`. The backend is not deployed by this setup; it will need its own hosting and a configured frontend API URL in a later milestone.

## Git basics

The project foundation is saved in the first local commit. For the next change, review the files and save your work with Git:

```powershell
git add .
git commit -m "Describe the change"
```

To publish it to GitHub, create an empty repository there and follow GitHub's instructions for adding that remote and pushing this branch. Do not add Firebase keys or other secrets to Git.

## Planned next steps

1. Build the checkup questions, scoring rules, and recommendations.
2. Add Firebase Authentication and Firestore after deciding what information needs to be stored.
3. Secure and connect the API and frontend.
4. Deploy the frontend to Vercel and host the API separately.
