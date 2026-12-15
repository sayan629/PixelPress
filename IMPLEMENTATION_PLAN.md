# PixelPress — Implementation Plan

**Product Name:** PixelPress  
**Product Type:** AI-Powered Image Editor SaaS  
**Business Model:** Public SaaS with Freemium and Subscription Plans  
**Version:** 1.1 (Frontend-First, Backend-Later Sequence)  
**Status:** Pending Approval  

---

## 1. Project Overview

PixelPress is a full-stack, AI-powered image editing SaaS platform that enables users to upload, edit, optimize, transform, and download images in a unified dark-themed web studio. It combines AI background removal (ClearBackdrop API) with traditional image processing (Cloudinary) and subscription billing (Razorpay Test Mode).

---

## 2. Implementation Objectives

1. Enforce a strict **frontend-first, backend-later** execution sequence:
   - **Phases 1–5:** Complete frontend development only (with clearly identified temporary development fixtures).
   - **Phases 6–9:** Complete backend development only (after explicit frontend approval).
   - **Phase 10:** Frontend-backend integration, end-to-end testing, security hardening, optimization, and deployment.
2. Implement the PixelPress UI faithfully using the Google Stitch design system and screen references in `design preference/stitch_pixelpress_ai_image_editor_design/`.
3. Deliver complete authentication (Google OAuth + Email/Password + JWT), 5 core image editing tools, an image library, usage/credit tracking, and Razorpay Test Mode subscriptions.
4. Enforce security, validation, and quality gates at every phase before advancing.

---

## 3. Source Documents and Design References

### Primary Sources
1. **`prd.md`**: Primary source of product requirements, database schemas, `/api/v1` API contracts, security, testing, and deployment specifications.
2. **`design preference/stitch_pixelpress_ai_image_editor_design/`**: Primary UI/UX visual reference containing:
   - `pixelpress_design_system.md` (Color tokens: `#0B0B12`, `#12121C`, `#171725`, `#8B5CF6`, `#A78BFA`, `#C084FC`, `#29293A`; Typography: Sofia Sans Semi Condensed, Manrope, Fira Code)
   - `dashboard/`
   - `ai_background_remover/`
   - `image_resizer/`
   - `image_compressor/`
   - `image_filters/`
   - `image_format_converter/`

### Identified Design Gaps
The following screens from `prd.md` do not have dedicated Stitch folders in `design preference/`:
- Public pages: Landing Page, Features Page, Pricing Page, About Page, Contact Page, Login Page, Registration Page.
- Secondary authenticated pages: Image Library (`My Images`), Subscription Management, Payment History, User Profile & Settings.

**Proposed Solution:** Implement these screens using the exact design tokens, typography, surface hierarchy, and component patterns defined in `pixelpress_design_system.md` and `dashboard/` so the entire application shares one cohesive visual language.

---

## 4. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS, React Router DOM, Axios |
| Backend | Node.js, Express.js, Multer, bcryptjs, jsonwebtoken |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Google OAuth + JWT |
| Image Storage & Processing | Cloudinary |
| AI Background Removal | ClearBackdrop API |
| Payment Gateway | Razorpay Test Mode |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

---

## 5. System Architecture

```mermaid
flowchart LR
    User[User Browser] -->|HTTPS| React[React + Tailwind Frontend on Vercel]
    React -->|REST API /api/v1 + JWT| Express[Node.js + Express Backend on Render]
    Express -->|Mongoose| Mongo[(MongoDB Atlas)]
    Express -->|Upload & Transform| Cloudinary[(Cloudinary)]
    Express -->|AI BG Removal| ClearBackdrop[ClearBackdrop API]
    Express -->|Verify Token| Google[Google OAuth]
    React -->|Checkout| Razorpay[Razorpay Test Mode]
    Express -->|Order & Verify| Razorpay
```

---

## 6. Development Principles

- **Strict Stage Separation:** During Phases 1–5, do NOT initialize Express, MongoDB, or backend APIs. Use clearly identified temporary frontend fixtures where needed.
- **Phase-by-Phase Governance:** Implement only the currently approved phase, verify all acceptance criteria, and wait for explicit user approval before starting the next phase.
- **Frontend Gate:** After Phase 5, generate a detailed Frontend Completion Report and **STOP** for explicit approval before starting Phase 6.
- **No Unapproved Technologies:** Strictly adhere to the approved technology stack.
- **Environment-Based Secrets:** Never expose private API keys or credentials in frontend code.

---

## 7. Frontend Design Implementation Strategy

- Configure Tailwind CSS with the exact color tokens (`#0B0B12`, `#12121C`, `#171725`, `#8B5CF6`, `#A78BFA`, `#C084FC`, `#29293A`, `#22C55E`, `#EF4444`) and font families (`Sofia Sans Semi Condensed`, `Manrope`, `Fira Code`) from `pixelpress_design_system.md`.
- Map each Stitch screen folder to its corresponding React page:
  - `dashboard/` → `DashboardPage.jsx` & `DashboardLayout.jsx`
  - `ai_background_remover/` → Background Remover workspace
  - `image_resizer/` → Image Resizer workspace
  - `image_compressor/` → Image Compressor workspace
  - `image_filters/` → Image Filters workspace
  - `image_format_converter/` → Format Converter workspace

---

## 8. Backend Implementation Strategy

- Versioned REST APIs under `/api/v1` (implemented in Phases 6–9).
- Express middleware for JWT authentication (`protect`), Multer memory storage with MIME/size validation, rate limiting, Helmet, CORS, and centralized error handling.
- Ownership checks (`userId: req.user._id`) on all user-scoped resources.

---

## 9. Database Implementation Strategy

Five Mongoose collections in MongoDB Atlas (implemented in Phases 6–9):
1. `Users` (Phase 6)
2. `Images` (Phase 7)
3. `Usage` (Phase 8)
4. `Subscriptions` (Phase 9)
5. `Payments` (Phase 9)

---

## 10. External API Integration Strategy

- **Google OAuth:** Verify ID tokens server-side with `google-auth-library`.
- **Cloudinary:** Upload buffers via `upload_stream` and generate transformation URLs for resize, compress, filters, and format conversion.
- **ClearBackdrop API:** Server-side integration for AI background removal; verify exact endpoint/payload against official ClearBackdrop docs before finalizing.
- **Razorpay Test Mode:** Create orders server-side, open Razorpay Checkout on frontend, and verify HMAC-SHA256 signatures server-side.

---

## 11. Complete 10-Phase Roadmap

### Frontend Development Only (Phases 1–5)
- **Phase 1**: Frontend Project Foundation and Design System Setup
- **Phase 2**: Public Website and Authentication UI
- **Phase 3**: Authenticated Dashboard and Core Navigation
- **Phase 4**: Image Editing Workspaces UI
- **Phase 5**: Image Library, Subscription UI, and Frontend Verification (GATE: Stop for Approval)

### Backend Development Only (Phases 6–9)
- **Phase 6**: Backend Foundation, Database Setup, and Authentication APIs
- **Phase 7**: Image Upload, Cloud Storage, and Core Editing APIs
- **Phase 8**: AI Background Removal and Usage Tracking APIs
- **Phase 9**: Subscription, Razorpay Test Mode, and Payment APIs

### Integration & Deployment (Phase 10)
- **Phase 10**: Frontend-Backend Integration, Complete Testing, Security, Optimization, and Deployment

---

## 12. Phase-Wise Tasks and Deliverables

### Phase 1 – Frontend Project Foundation and Design System Setup
1. **Phase Objective:** Initialize the React + Tailwind CSS frontend and implement the PixelPress design system tokens.
2. **Scope of Work:** Vite React setup, Tailwind configuration, typography/color tokens, Axios service layer skeleton, `.env.example`.
3. **Frontend Implementation Tasks:** Configure `index.css` with `#0B0B12`, `#12121C`, `#171725`, `#8B5CF6`, `#A78BFA`, `#C084FC`, `#29293A`, and Google Fonts (`Sofia Sans Semi Condensed`, `Manrope`, `Fira Code`); create reusable UI primitives (buttons, cards, inputs, badges).
4. **Backend Implementation Tasks:** Not Applicable (Frontend-only stage).
5. **Database Implementation Tasks:** Not Applicable.
6. **External API Integrations:** Not Applicable.
7. **UI/UX Design References:** `pixelpress_design_system.md`.
8. **Required Dependencies:** `react`, `react-dom`, `react-router-dom`, `axios`, `lucide-react`, `tailwindcss`, `@tailwindcss/vite`.
9. **Expected Deliverables:** Configured `client/` app with design tokens and base components.
10. **Testing Requirements:** Verify `npx vite build` succeeds cleanly.
11. **Verification Commands:** `cd client && npx vite build`.
12. **Acceptance Criteria:** Design tokens and fonts render accurately; build passes with zero errors.
13. **Completion Conditions:** Phase 1 report approved.
14. **Dependencies on Previous Phases:** None.

### Phase 2 – Public Website and Authentication UI
1. **Phase Objective:** Build all public pages and authentication screens with controlled frontend fixtures.
2. **Scope of Work:** Navbar, Footer, Landing, Features, Pricing, About, Contact, Login, Register pages; `AuthContext` with temporary fixture mode.
3. **Frontend Implementation Tasks:** Implement responsive public pages and split-screen/card auth forms with Google sign-in button UI.
4. **Backend Implementation Tasks:** Not Applicable (Frontend-only stage).
5. **Database Implementation Tasks:** Not Applicable.
6. **External API Integrations:** Not Applicable.
7. **UI/UX Design References:** `pixelpress_design_system.md` (gap-fill for public/auth pages).
8. **Required Dependencies:** None beyond Phase 1.
9. **Expected Deliverables:** Complete public website and auth UI ready for backend wiring.
10. **Testing Requirements:** Test navigation, form validation, and responsive layouts.
11. **Verification Commands:** `cd client && npx vite build`.
12. **Acceptance Criteria:** All 7 public/auth pages render cleanly across mobile, tablet, and desktop.
13. **Completion Conditions:** Phase 2 report approved.
14. **Dependencies on Previous Phases:** Phase 1.

### Phase 3 – Authenticated Dashboard and Core Navigation
1. **Phase Objective:** Build the authenticated application shell, sidebar, topbar, and Dashboard page.
2. **Scope of Work:** `DashboardLayout`, `ProtectedRoute`, `DashboardPage` with usage stats, quick tools, recent projects, and upgrade CTA.
3. **Frontend Implementation Tasks:** Match `dashboard/` Stitch layout; wire temporary fixture data for stats and recent activity.
4. **Backend Implementation Tasks:** Not Applicable (Frontend-only stage).
5. **Database Implementation Tasks:** Not Applicable.
6. **External API Integrations:** Not Applicable.
7. **UI/UX Design References:** `dashboard/`.
8. **Required Dependencies:** None.
9. **Expected Deliverables:** Responsive authenticated dashboard matching Stitch design.
10. **Testing Requirements:** Verify sidebar collapse on mobile, active route states, and dashboard cards.
11. **Verification Commands:** `cd client && npx vite build`.
12. **Acceptance Criteria:** Dashboard layout matches `dashboard/` reference and is fully responsive.
13. **Completion Conditions:** Phase 3 report approved.
14. **Dependencies on Previous Phases:** Phase 2.

### Phase 4 – Image Editing Workspaces UI
1. **Phase Objective:** Build all 5 dedicated image editing workspaces with interactive controls and previews.
2. **Scope of Work:** AI Background Remover, Image Resizer, Image Compressor, Image Filters, Format Converter UIs.
3. **Frontend Implementation Tasks:** Implement drag-and-drop upload, before/after comparison slider, checkerboard canvas, social presets, quality/filter sliders, format selector, and download UI using temporary client-side previews.
4. **Backend Implementation Tasks:** Not Applicable (Frontend-only stage).
5. **Database Implementation Tasks:** Not Applicable.
6. **External API Integrations:** Not Applicable.
7. **UI/UX Design References:** `ai_background_remover/`, `image_resizer/`, `image_compressor/`, `image_filters/`, `image_format_converter/`.
8. **Required Dependencies:** None.
9. **Expected Deliverables:** All 5 editing workspaces with loading, empty, error, and preview states.
10. **Testing Requirements:** Test file selection, slider/preset interactions, and responsive workspace layout.
11. **Verification Commands:** `cd client && npx vite build`.
12. **Acceptance Criteria:** Each editor screen matches its Stitch reference and handles user interactions cleanly.
13. **Completion Conditions:** Phase 4 report approved.
14. **Dependencies on Previous Phases:** Phase 3.

### Phase 5 – Image Library, Subscription UI, and Frontend Verification
1. **Phase Objective:** Complete remaining authenticated pages and run full frontend testing before backend work.
2. **Scope of Work:** Image Library (`My Images`), Subscription Management, Payment History, User Profile, Settings; lint, component tests, responsive audit, and production build.
3. **Frontend Implementation Tasks:** Implement remaining pages using `pixelpress_design_system.md` tokens; run lint, unit/component tests, and production build.
4. **Backend Implementation Tasks:** Not Applicable (Frontend-only stage).
5. **Database Implementation Tasks:** Not Applicable.
6. **External API Integrations:** Not Applicable.
7. **UI/UX Design References:** `pixelpress_design_system.md`, `dashboard/`.
8. **Required Dependencies:** Frontend testing/linting tools as needed.
9. **Expected Deliverables:** Complete frontend application + Frontend Completion Report.
10. **Testing Requirements:** Lint checks, component tests, responsive verification (375px, 768px, 1440px), Stitch comparison, production build.
11. **Verification Commands:** `cd client && npm run build`.
12. **Acceptance Criteria:** Zero build/lint errors; all screens verified against Stitch references.
13. **Completion Conditions:** **STOP and wait for explicit user approval** before starting Phase 6.
14. **Dependencies on Previous Phases:** Phase 4.

### Phase 6 – Backend Foundation, Database Setup, and Authentication APIs
1. **Phase Objective:** Initialize Node.js/Express backend, MongoDB Atlas connection, and Auth/User APIs.
2. **Scope of Work:** Express app, Mongoose `User` model, JWT + Google OAuth + `bcryptjs`, `protect` middleware, rate limiting, `/api/v1/auth/*` and `/api/v1/users/*`.
3. **Frontend Implementation Tasks:** Not Applicable (Backend-only phase).
4. **Backend Implementation Tasks:** Implement server entry, security middleware, auth routes, and user profile routes.
5. **Database Implementation Tasks:** Configure MongoDB Atlas and `User` schema with indexes.
6. **External API Integrations:** Google OAuth (`google-auth-library`).
7. **UI/UX Design References:** Not Applicable.
8. **Required Dependencies:** `express`, `mongoose`, `dotenv`, `cors`, `helmet`, `morgan`, `express-rate-limit`, `jsonwebtoken`, `bcryptjs`, `google-auth-library`.
9. **Expected Deliverables:** Working Express server with auth and user management APIs.
10. **Testing Requirements:** Test health check, register, login, `/auth/me`, and profile CRUD.
11. **Verification Commands:** `cd server && node -c src/index.js`.
12. **Acceptance Criteria:** Auth endpoints issue/verify JWTs and enforce 401 on unauthorized requests.
13. **Completion Conditions:** Phase 6 report approved.
14. **Dependencies on Previous Phases:** Phase 5 (Frontend approved).

### Phase 7 – Image Upload, Cloud Storage, and Core Editing APIs
1. **Phase Objective:** Implement Multer uploads, Cloudinary storage, and Resize/Compress/Filter/Convert APIs.
2. **Scope of Work:** `Image` model, Multer MIME/size validation, `/api/v1/images/*`, `/api/v1/editor/resize`, `/compress`, `/filter`, `/convert`.
3. **Frontend Implementation Tasks:** Not Applicable (Backend-only phase).
4. **Backend Implementation Tasks:** Implement upload, library CRUD, and Cloudinary transformation endpoints.
5. **Database Implementation Tasks:** Create `Image` schema with `userId` index.
6. **External API Integrations:** Cloudinary (`cloudinary`).
7. **UI/UX Design References:** Not Applicable.
8. **Required Dependencies:** `multer`, `cloudinary`.
9. **Expected Deliverables:** Working image upload and 4 Cloudinary editing APIs.
10. **Testing Requirements:** Test valid/invalid uploads, ownership checks, and transformation URLs.
11. **Verification Commands:** `cd server && node -c src/index.js`.
12. **Acceptance Criteria:** Images upload to Cloudinary, save to MongoDB, and transform accurately.
13. **Completion Conditions:** Phase 7 report approved.
14. **Dependencies on Previous Phases:** Phase 6.

### Phase 8 – AI Background Removal and Usage Tracking APIs
1. **Phase Objective:** Implement ClearBackdrop AI background removal and monthly credit/usage tracking.
2. **Scope of Work:** `Usage` model, credit-checking helper, `POST /api/v1/editor/background-remove`, `/api/v1/usage/*`.
3. **Frontend Implementation Tasks:** Not Applicable (Backend-only phase).
4. **Backend Implementation Tasks:** Integrate ClearBackdrop API, store transparent PNG in Cloudinary, enforce plan credit limits.
5. **Database Implementation Tasks:** Create `Usage` schema with `userId` and `billingPeriod` tracking.
6. **External API Integrations:** ClearBackdrop API + Cloudinary.
7. **UI/UX Design References:** Not Applicable.
8. **Required Dependencies:** `axios`.
9. **Expected Deliverables:** Working AI background removal and credit enforcement APIs.
10. **Testing Requirements:** Test background removal, credit deduction, and 403 limit enforcement.
11. **Verification Commands:** `cd server && node -c src/index.js`.
12. **Acceptance Criteria:** ClearBackdrop removes backgrounds, results save to Cloudinary, and credits are enforced.
13. **Completion Conditions:** Phase 8 report approved.
14. **Dependencies on Previous Phases:** Phase 7.

### Phase 9 – Subscription, Razorpay Test Mode, and Payment APIs
1. **Phase Objective:** Implement Freemium/Pro/Business plans and Razorpay Test Mode payment workflows.
2. **Scope of Work:** `Subscription` and `Payment` models, `/api/v1/subscriptions/*`, `/api/v1/payments/*`.
3. **Frontend Implementation Tasks:** Not Applicable (Backend-only phase).
4. **Backend Implementation Tasks:** Implement Razorpay order creation, HMAC-SHA256 signature verification, webhook handler, plan upgrade/cancel.
5. **Database Implementation Tasks:** Create `Subscriptions` and `Payments` schemas.
6. **External API Integrations:** Razorpay Test Mode (`razorpay`).
7. **UI/UX Design References:** Not Applicable.
8. **Required Dependencies:** `razorpay`.
9. **Expected Deliverables:** Complete backend subscription and payment APIs + Backend Completion Report.
10. **Testing Requirements:** Test order creation, signature verification, and payment history retrieval.
11. **Verification Commands:** `cd server && node -c src/index.js`.
12. **Acceptance Criteria:** Test payments verify cleanly and update user plan in MongoDB.
13. **Completion Conditions:** Phase 9 report approved.
14. **Dependencies on Previous Phases:** Phase 8.

### Phase 10 – Frontend-Backend Integration, Complete Testing, Security, Optimization, and Deployment
1. **Phase Objective:** Connect the completed frontend to the live backend, run full E2E testing, harden security, and deploy.
2. **Scope of Work:** Replace temporary frontend fixtures with live `/api/v1` calls, E2E testing, security audit, Vercel & Render deployment.
3. **Frontend Implementation Tasks:** Wire all pages to live backend APIs, optimize bundle, deploy `client/` to Vercel.
4. **Backend Implementation Tasks:** Finalize production CORS, rate limiting, and error handling; deploy `server/` to Render.
5. **Database Implementation Tasks:** Verify MongoDB Atlas production indexes and IP allowlist.
6. **External API Integrations:** Verify Google OAuth, Cloudinary, ClearBackdrop, and Razorpay Test Mode in deployed environments.
7. **UI/UX Design References:** All Stitch screens.
8. **Required Dependencies:** None.
9. **Expected Deliverables:** Live deployed PixelPress SaaS + final documentation.
10. **Testing Requirements:** Full E2E flow, security verification, responsive check, production smoke tests.
11. **Verification Commands:** `cd client && npm run build`, `cd server && node -c src/index.js`.
12. **Acceptance Criteria:** All MVP features work end-to-end in production with zero exposed secrets.
13. **Completion Conditions:** Final release sign-off.
14. **Dependencies on Previous Phases:** Phase 5, Phase 9.

---

## 13. Testing and Quality Assurance Strategy

- **Frontend (Phases 1–5):** Lint checks, component tests, responsive checks (375px, 768px, 1440px), production build.
- **Backend (Phases 6–9):** Unit tests, API integration tests, database operations, Razorpay Test Mode verification.
- **End-to-End (Phase 10):** Registration → upload → edit → download → library delete → subscription upgrade.

---

## 14. Security Strategy

- JWT authentication on all protected routes; `bcryptjs` for password hashing.
- Strict resource ownership checks (`userId: req.user._id`).
- Helmet, CORS, rate limiting, and Multer MIME/size validation.
- Razorpay HMAC-SHA256 signature verification.

---

## 15. Deployment Strategy

- **Frontend:** Vercel (`client/`), configured with `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_RAZORPAY_KEY_ID`.
- **Backend:** Render (`server/`), configured with `PORT`, `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `CLEARBACKDROP_API_KEY`, `RAZORPAY_*`, `GOOGLE_CLIENT_ID`.

---

## 16. Dependencies and Risks

- **ClearBackdrop API:** Exact endpoint and payload format must be verified against official documentation.
- **Cloudinary Quotas:** Free-tier transformation/storage limits require monitoring.
- **Razorpay Test Mode:** Live payments require KYC and switching to production credentials.

---

## 17. Phase Approval Workflow

1. Read `prd.md`, `IMPLEMENTATION_PLAN.md`, and relevant Stitch references.
2. Implement only the currently approved phase.
3. Run tests and verify acceptance criteria.
4. Generate a Phase Completion Report and **stop** for explicit user approval.
5. **Mandatory Stage Gate:** After Phase 5, stop for explicit Frontend Approval before starting Phase 6.

---

## 18. Completion and Release Criteria

- All 10 phases completed and approved.
- All PRD MVP features functional and verified.
- Production builds pass and deployments are live.

---

## 19. Final Project Deliverables

- `prd.md`, `IMPLEMENTATION_PLAN.md`, `README.md`
- `client/` (React + Tailwind CSS) deployed on Vercel
- `server/` (Node.js + Express) deployed on Render

---

## 20. Open Questions and Decisions Requiring Approval

1. **ClearBackdrop API Details:** Confirm the exact ClearBackdrop API endpoint URL and authentication header format.
2. **Pricing & Credit Limits:** Confirm the exact configurable monthly prices and credit limits for Free, Pro, and Business plans.
3. **Design Gaps:** Confirm approval to build the public pages, auth pages, Image Library, Subscription, and Profile/Settings pages using `pixelpress_design_system.md` tokens.
