# MediRoute AI — Engineering Verification & Test Report

**Date:** 2026-12-01  
**Environment:** Node.js v22.23.5, Express 4.21, React 19, Vite 8.3, Cloud Firestore (Enterprise Edition), Firebase Auth

---

## 1. Automated & Live Verification Results

| Test Name | Scope | Status | Details & Metrics |
| :--- | :--- | :--- | :--- |
| TypeScript Static Typecheck (`npm run lint`) | Full client + server TS | **Passed** | `tsc --noEmit` exited with code 0. |
| Vite Production Build (`npm run build`) | Frontend bundle & assets | **Passed** | Production bundle built to `dist/` with image assets copied cleanly. |
| Firestore Rules Security Lint (`npx eslint firestore.rules`) | `@firebase/eslint-plugin-security-rules` | **Passed** | Zero lint errors or rule vulnerabilities flagged. |
| Firestore Rules Deployment (`DeployRules`) | Live Firebase Project (`gen-lang-client-0845914447`) | **Passed** | Deployed to database `ai-studio-9147defb-d72f-4c8e-8ed0-9c253b65774b`. |
| Node.js ML Pipeline (`server/mlEngine.ts`) | OLS, GBM Stumps, Isolation Forest | **Passed** | Holdout (23 days): OLS `MAE=13.72, RMSE=34.31, MAPE=2.07%, R2=0.344`; GBM `MAE=30.63, RMSE=48.18, MAPE=4.83%, R2=-0.293`; 3 anomalies flagged. |
| Live Backend Health (`GET /api/health`) | Express server on Port 3000 | **Passed** | HTTP 200; `firebaseConfigured: true`, `geminiConfigured: true`. |
| Live ML API (`GET /api/ml/overview`) | Forecast & anomaly JSON endpoint | **Passed** | HTTP 200. |
| Simulator Validation (`POST /api/ml/simulate`) | Valid & invalid bounds check | **Passed** | Valid returns HTTP 200 (`utilizationPct: 104`, `high`); out-of-range (`surgeMultiplier: 99`) returns HTTP 400. |
| AI Auth Enforcement (`POST /api/ai/assist`) | Unauthenticated Bearer token guard | **Passed** | Rejected with HTTP 401 when `Authorization: Bearer` header is missing. |
| SPA Entry Serving (`GET /`) | Frontend entry delivery | **Passed** | HTTP 200. |
| Static Secret & DOM Sink Scan | `src/`, `server/`, `server.ts` | **Passed** | Zero hardcoded API keys in `src/`; `GEMINI_API_KEY` accessed strictly via `process.env` in `server/geminiService.ts`; zero `dangerouslySetInnerHTML` / `innerHTML`. |

---

## 2. Manual / Interactive Browser Workflows (Ready for User Verification)

- **Google Sign-In (`signInWithPopup`) & Role Bootstrap**: Configured out-of-the-box; `dishamaneshwar@gmail.com` automatically receives `platform_admin` role in Firestore and can test all 6 role dashboards via the sidebar preview selector or `/admin/users`.
- **Email/Password Sign-Up & Password Recovery**: Implemented in `/register`, `/login`, and `/forgot-password`; requires enabling the Email/Password provider in Firebase Console -> Authentication -> Sign-in method if desired alongside Google Sign-In.
- **Public Cloud Run Publishing & Incognito URL Check**: Ready for deployment via the AI Studio **Deploy / Share** workflow; `public` URL testing in an incognito browser should be performed immediately after publishing.

---

## 3. Known Limitations & Free-Tier Considerations

1. **Demonstration Datasets**: Bhopal facility records (`isSampleData: true`) and the 120-day ED demand series are synthetic demonstration datasets and must not be represented as confirmed live hospital bed availability.
2. **Firestore & Gemini Free-Tier Quotas**: Spark / Starter Tier limits apply to daily Firestore reads/writes and Gemini API requests.
3. **Server-Side Firestore Admin Access**: On Google-hosted Starter Tier projects, IAM-bound `firebase-admin` Firestore reads/writes are intentionally avoided; all Firestore persistence runs securely through the client Firebase SDK governed by `firestore.rules`, while `server.ts` uses `firebase-admin/auth` solely for stateless `verifyIdToken` verification.
