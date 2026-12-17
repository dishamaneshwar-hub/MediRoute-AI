# MediRoute AI — Healthcare Coordination & Hospital Intelligence Platform

**Tagline:** *The Right Healthcare. The Right Information. When It Matters.*  
**Pilot Region:** Bhopal, Madhya Pradesh, India

---

## Architecture Overview

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, Leaflet + OpenStreetMap (zero-billing open-source maps).
- **Backend:** Node.js + Express (`server.ts`) running on Port 3000 with Firebase ID Token verification (`firebase-admin/auth`), real statistical/ML endpoints (`/api/ml/*`), and secure server-side Gemini API endpoints (`/api/ai/assist`).
- **Database & Auth:** Firebase Authentication + Cloud Firestore (`firebase-applet-config.json`), governed by `firestore.rules` and `firebase-blueprint.json`.
- **AI / ML Engine:**
  - **Statistical & ML (`server/mlEngine.ts`):** Ridge OLS Multiple Regression (`demand-ols-seasonal-v1.2`), 25-stage Gradient Boosted Decision Stumps (`demand-gbm-stumps-v1.0`), 40-tree Isolation Forest + Robust MAD Z-score (`anomaly-isoforest-mad-v1.1`), and Little's Law Queue/Capacity Simulator (`sim-queue-capacity-v1.0`). All forecasting models use a chronological 80/20 train/test split on a clearly labelled 120-day synthetic Bhopal demonstration series and report actual holdout MAE, RMSE, MAPE, $R^2$, and 95% prediction intervals.
  - **Language Intelligence (`server/geminiService.ts`):** Uses `@google/genai` (`gemini-4-hydrogen`) strictly server-side for non-diagnostic care preparation summaries, analytics explanations, and shift handover drafting.

---

## Environment Variables (`.env.example`)

- `GEMINI_API_KEY`: Server-side Gemini API key configured via Google AI Studio **Settings > Secrets**. Never exposed to browser code.
- `APP_URL`: Runtime Cloud Run service URL injected automatically.

---

## Setup & Local Development

```bash
npm install
npm run lint
npm run build
npm run start
```

### Firebase Setup
1. Provisioned via `firebase-applet-config.json`.
2. Google Sign-In works immediately via `signInWithPopup`.
3. To enable Email/Password sign-up & password reset, enable **Email/Password** in **Firebase Console > Authentication > Sign-in method**.
4. Deploy security rules using `npx eslint firestore.rules` and Firebase Rules deployment.

---

## Export & GitHub Synchronization

- **AI Studio ZIP Export:** Click **Export / Download Project** (or **Share / Export > Download ZIP**) in the AI Studio top toolbar. Exclude `node_modules` and `dist` when archiving manually.
- **GitHub Sync:** Push repository directly without `.env`, `node_modules`, or `dist/` (already ignored in `.gitignore`).

---

## Safety & Limitations

- MediRoute AI does **not** diagnose medical conditions, prescribe medications, or guarantee live hospital bed availability.
- Bhopal hospital profiles and demand time-series are clearly labelled **demonstration sample records**.
- Free-tier quotas apply to Cloud Firestore reads/writes and Gemini API requests.
