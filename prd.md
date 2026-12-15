# PixelPress — Product Requirements Document (PRD)

**Product Name:** PixelPress  
**Product Type:** AI-Powered Image Editor SaaS  
**Business Model:** Public SaaS with Freemium and Subscription Plans  
**Tagline:** *"PixelPress — Everything You Need to Edit Images, All in One Place."*  
**Version:** 1.0  
**Status:** Draft for Review  

---

## 1. Project Overview

PixelPress is a production-oriented, web-based AI-powered image editing SaaS platform. It enables users to upload, edit, optimize, transform, and download images through a unified, dark-themed, responsive web interface. By combining AI-powered background removal (via ClearBackdrop API) with traditional image manipulation tools (resizing, compression, filters, and format conversion via Cloudinary), PixelPress eliminates the need to switch between multiple single-purpose tools.

---

## 2. Product Vision

To make professional-grade image editing fast, intuitive, and accessible to everyone—from beginners and students to content creators, e-commerce sellers, marketers, and designers—within a single cloud-backed SaaS workspace.

---

## 3. Problem Statement

Users frequently rely on fragmented workflows across multiple websites and desktop applications to complete routine image tasks:
- One tool for AI background removal.
- Another tool for resizing images to social media dimensions.
- Another tool for compressing images without visible quality loss.
- Another tool for applying filters or converting between formats (JPG, PNG, WEBP, AVIF).

This fragmentation wastes time, introduces inconsistent quality, lacks centralized asset history, and creates friction for non-technical users. PixelPress consolidates these capabilities into one cohesive platform.

---

## 4. Product Objectives

1. Deliver an intuitive, responsive web-based image editing platform across desktop, tablet, and mobile.
2. Provide accurate AI-powered background removal with transparent PNG output.
3. Offer essential image manipulation tools: resizing, compression, filters, and format conversion.
4. Store original and processed user images securely in cloud storage (Cloudinary) with per-user ownership.
5. Support freemium and paid subscription monetization using Razorpay Test Mode.
6. Provide a centralized dashboard and image library for usage tracking and asset management.

---

## 5. Target Audience

- **Content Creators & Influencers:** Thumbnails, social media posts, profile cutouts.
- **Social Media Managers:** Platform-specific resizing and quick visual enhancements.
- **E-Commerce Sellers:** Clean product cutouts, compressed product photos, web-optimized formats.
- **Freelancers & Digital Marketers:** Rapid ad creatives and campaign assets.
- **Students & Small Business Owners:** No-learning-curve editing without expensive desktop software.

---

## 6. User Personas

| Persona | Role | Primary Goal | Key Pain Point |
|---|---|---|---|
| **Aarav** | E-Commerce Seller | Remove backgrounds from product photos and convert to WEBP | Paying for multiple tools and manually resizing every listing image |
| **Maya** | Content Creator | Create YouTube thumbnails and Instagram Stories quickly | Slow desktop software and inconsistent export dimensions |
| **Rohan** | Digital Marketer | Compress campaign visuals and apply consistent filters | Large image files slowing down landing pages |

---

## 7. User Stories

- **Authentication:** As a visitor, I want to sign up or log in with Google OAuth or email/password so my images and credits are saved securely.
- **AI Background Removal:** As a seller, I want to upload a product photo, remove its background automatically, compare before/after, and download a transparent PNG.
- **Resizing:** As a creator, I want to pick a social media preset (e.g., YouTube Thumbnail) or enter custom dimensions while maintaining aspect ratio.
- **Compression:** As a marketer, I want to adjust compression quality and see the original vs. compressed file size before downloading.
- **Filters:** As a user, I want to apply filters (grayscale, sepia, vintage, vignette, blur, sharpen, brightness, contrast, saturation) and preview them before downloading.
- **Format Conversion:** As a developer/marketer, I want to convert images between JPG, PNG, WEBP, and AVIF.
- **Library:** As a returning user, I want to view, rename, re-download, or delete my previously processed images.
- **Subscription:** As a power user, I want to upgrade my plan via Razorpay checkout when I need higher monthly credits.

---

## 8. Functional Requirements

### 8.1 Authentication System
- Google OAuth 2.0 login and registration.
- Email/password registration and login with `bcrypt` hashing.
- JWT access tokens and refresh tokens.
- Protected frontend routes and backend endpoints.
- Logout and session persistence.

### 8.2 User Dashboard
- Welcome banner with user name and active plan badge.
- Total images processed, monthly credits used vs. limit, and AI background removal credits.
- Quick-access cards for all 5 editing tools.
- Recent editing activities and recently uploaded images.
- Upgrade subscription CTA.

### 8.3 AI Background Remover (ClearBackdrop API)
- Upload image (JPG, PNG, WEBP, AVIF; validated for MIME type and size).
- Backend sends image to ClearBackdrop API and stores resulting transparent PNG in Cloudinary.
- Side-by-side / slider before-and-after comparison.
- Download transparent PNG.
- Clear processing status and error handling.

### 8.4 Image Resizer (Cloudinary)
- Custom width and height inputs.
- Maintain aspect ratio toggle.
- Presets: Instagram Post (1080×1080), Instagram Story (1080×1920), YouTube Thumbnail (1280×720), Facebook Post (1200×630), LinkedIn Post (1200×627), Custom Dimensions.
- Preview and download resized image.

### 8.5 Image Compressor (Cloudinary)
- Adjustable quality slider (10–100) and automatic optimization (`fetch_format: auto`).
- Display original file size and compressed file size.
- Preview and download compressed image.

### 8.6 Image Filters (Cloudinary)
- Toggle filters: Grayscale, Sepia, Vintage, Vignette.
- Adjustable sliders: Blur, Sharpen, Brightness, Contrast, Saturation.
- Live/server-rendered preview before download.

### 8.7 Image Format Converter (Cloudinary)
- Target formats: JPG / JPEG, PNG, WEBP, AVIF.
- Preview and download converted image.

### 8.8 Image Library
- Grid view of uploaded and processed images owned by the authenticated user.
- Rename image, view metadata (format, dimensions, processing type), download, or delete (removes from MongoDB and Cloudinary).

### 8.9 Subscription & Payment System (Razorpay Test Mode)
- Freemium + Paid Subscription model:
  - **Free Plan:** Limited processing credits, basic resizing, compression, standard conversion, limited AI background removal, basic history.
  - **Pro Plan:** Higher processing limits, more AI background removal credits, advanced filters, extended history, higher-resolution output.
  - **Business Plan:** Highest processing limits, extended storage allowance, advanced usage analytics, future team-oriented capabilities, priority support.
- Pricing is configurable via backend plan configuration (no hardcoded final production prices).
- Razorpay Test Mode checkout, HMAC-SHA256 signature verification, payment history, plan upgrade/downgrade, cancellation, and expiry handling.

---

## 9. Non-Functional Requirements

- **Performance:** Dashboard loads under 2s; image transformations leverage Cloudinary CDN.
- **Scalability:** Stateless Express APIs, modular route/service structure, indexed MongoDB queries.
- **Reliability:** Graceful error handling for external APIs (ClearBackdrop, Cloudinary, Razorpay) with user-friendly messages.
- **Security:** Strict JWT verification, resource ownership checks, MIME/size validation, rate limiting, no secrets in frontend.
- **Maintainability:** Separation of concerns between `client/` and `server/`, reusable React components.
- **Usability & Accessibility:** Dark-themed UI with clear contrast, keyboard-accessible controls, responsive across mobile, tablet, and desktop.

---

## 10. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS, React Router DOM, Axios |
| Backend | Node.js, Express.js, Multer, bcryptjs, jsonwebtoken |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Google OAuth + JWT |
| Image Storage & Processing | Cloudinary |
| AI Background Removal | ClearBackdrop API |
| Payment Gateway | Razorpay (Test Mode) |
| Deployment | Vercel (Frontend), Render (Backend) |

---

## 11. UI/UX Requirements

- **Theme:** Dark-themed SaaS interface (`#09090b` background, `#18181b` cards) with violet and purple primary accents.
- **Components:** Rounded cards, subtle borders/gradients, smooth transitions, checkerboard background for transparent PNG previews.
- **Responsiveness:** Collapsible sidebar on mobile, responsive grids for image library and pricing cards.

---

## 12. Page-by-Page Specifications

### Public Pages
1. **Landing Page (`/`)**: Navbar, Hero with primary CTAs, interactive upload demo, core features grid, AI background removal before/after comparison, How It Works, pricing preview, FAQ, Footer.
2. **Features Page (`/features`)**: Detailed breakdown of all 5 editing tools and Image Library.
3. **Pricing Page (`/pricing`)**: Free, Pro, and Business plan comparison.
4. **About Page (`/about`)**: Product mission and overview.
5. **Contact Page (`/contact`)**: Contact form for inquiries.
6. **Login Page (`/login`)**: Email/password + Google OAuth login.
7. **Registration Page (`/register`)**: Account creation + Google OAuth.

### Authenticated Pages
1. **User Dashboard (`/dashboard`)**: Stats, quick tools, recent activity, upgrade CTA.
2. **AI Background Remover (`/editor/background-remove`)**: Upload, process, before/after preview, download.
3. **Image Resizer (`/editor/resize`)**: Presets, custom width/height, aspect ratio lock, preview, download.
4. **Image Compressor (`/editor/compress`)**: Quality slider, size comparison, preview, download.
5. **Image Filters (`/editor/filter`)**: Filter toggles and adjustment sliders, preview, download.
6. **Format Converter (`/editor/convert`)**: Format selector (JPG, PNG, WEBP, AVIF), preview, download.
7. **Image Library (`/library`)**: Manage, rename, download, delete images.
8. **Subscription Management (`/subscription`)**: View current plan, upgrade via Razorpay Test Mode, cancel.
9. **Payment History (`/payments`)**: Table of past Razorpay transactions.
10. **User Profile (`/profile`)**: Update name/avatar.
11. **Settings (`/settings`)**: Account and workspace preferences.

---

## 13. System Architecture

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

## 14. Database Schema

### 14.1 `Users`
- `_id` (ObjectId), `name` (String, required), `email` (String, required, unique, lowercase), `password` (String, optional, `select: false`), `googleId` (String, sparse), `avatar` (String), `authProvider` (`'local' | 'google'`), `role` (`'user' | 'admin'`), `plan` (`'free' | 'pro' | 'business'`), `subscriptionId` (ObjectId ref `Subscription`), `createdAt`, `updatedAt`.
- **Indexes:** `email` (unique), `googleId` (sparse).

### 14.2 `Images`
- `_id` (ObjectId), `userId` (ObjectId ref `User`, required, indexed), `originalImageUrl` (String, required), `processedImageUrl` (String), `publicId` (String, required), `processedPublicId` (String), `originalFilename` (String, required), `fileFormat` (String), `fileSize` (Number), `processedFileSize` (Number), `imageWidth` (Number), `imageHeight` (Number), `processingType` (`'upload' | 'background-remove' | 'resize' | 'compress' | 'filter' | 'convert'`), `processingStatus` (`'pending' | 'processing' | 'completed' | 'failed'`), `metadata` (Mixed), `createdAt`, `updatedAt`.
- **Indexes:** `userId`, `createdAt`.

### 14.3 `Subscriptions`
- `_id` (ObjectId), `userId` (ObjectId ref `User`, required, indexed), `planName` (`'free' | 'pro' | 'business'`), `price` (Number), `billingCycle` (`'monthly' | 'yearly'`), `status` (`'active' | 'cancelled' | 'expired' | 'pending'`), `razorpaySubscriptionId` (String), `startDate` (Date), `expiryDate` (Date), `createdAt`, `updatedAt`.

### 14.4 `Payments`
- `_id` (ObjectId), `userId` (ObjectId ref `User`, required, indexed), `subscriptionId` (ObjectId ref `Subscription`), `razorpayOrderId` (String, required), `razorpayPaymentId` (String), `amount` (Number, required), `currency` (String, default `'INR'`), `paymentStatus` (`'created' | 'paid' | 'failed' | 'refunded'`), `paymentMethod` (String), `planName` (String), `createdAt`, `updatedAt`.

### 14.5 `Usage`
- `_id` (ObjectId), `userId` (ObjectId ref `User`, required, indexed), `operationType` (`'background-remove' | 'resize' | 'compress' | 'filter' | 'convert' | 'upload'`), `creditsUsed` (Number, default `1`), `billingPeriod` (String, e.g. `'2026-12'`), `createdAt`, `updatedAt`.

---

## 15. API Specifications (`/api/v1`)

All protected endpoints require `Authorization: Bearer <accessToken>`.

| Group | Method | Endpoint | Purpose | Auth |
|---|---|---|---|---|
| Auth | POST | `/auth/google` | Google OAuth login/signup | Public |
| Auth | POST | `/auth/register` | Email/password registration | Public |
| Auth | POST | `/auth/login` | Email/password login | Public |
| Auth | GET | `/auth/me` | Get current user | Protected |
| Auth | POST | `/auth/refresh` | Refresh access token | Public (refresh token) |
| Auth | POST | `/auth/logout` | Logout user | Protected |
| Users | GET | `/users/profile` | Get user profile | Protected |
| Users | PUT | `/users/profile` | Update user profile | Protected |
| Users | DELETE | `/users/account` | Delete account & images | Protected |
| Images | POST | `/images/upload` | Upload image to Cloudinary | Protected |
| Images | GET | `/images` | List user images | Protected |
| Images | GET | `/images/:id` | Get single image details | Protected |
| Images | PUT | `/images/:id` | Rename image | Protected |
| Images | DELETE | `/images/:id` | Delete image | Protected |
| Editor | POST | `/editor/background-remove` | AI background removal | Protected |
| Editor | POST | `/editor/resize` | Resize image | Protected |
| Editor | POST | `/editor/compress` | Compress image | Protected |
| Editor | POST | `/editor/filter` | Apply image filters | Protected |
| Editor | POST | `/editor/convert` | Convert image format | Protected |
| Subscriptions | GET | `/subscriptions/plans` | List available plans | Public |
| Subscriptions | GET | `/subscriptions/current` | Get active subscription | Protected |
| Subscriptions | POST | `/subscriptions/checkout` | Create Razorpay order | Protected |
| Subscriptions | POST | `/subscriptions/verify` | Verify Razorpay payment | Protected |
| Subscriptions | POST | `/subscriptions/cancel` | Cancel subscription | Protected |
| Payments | GET | `/payments/history` | List user payments | Protected |
| Payments | POST | `/payments/webhook` | Razorpay webhook handler | Public (HMAC verified) |
| Usage | GET | `/usage` | List usage logs | Protected |
| Usage | GET | `/usage/summary` | Monthly credit summary | Protected |

---

## 16. Authentication and Authorization

- Passwords hashed with `bcryptjs` (salt rounds: 10).
- Google OAuth ID tokens verified server-side using `google-auth-library`.
- JWT middleware extracts Bearer token, verifies signature, and attaches `req.user`.
- All image, payment, and usage queries filter by `userId: req.user._id` to enforce strict ownership.

---

## 17. Image Processing Workflows

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Express Backend
    participant CB as ClearBackdrop API
    participant C as Cloudinary
    participant DB as MongoDB

    U->>F: Upload image & select tool
    F->>B: POST /api/v1/editor/* (multipart/form-data)
    B->>DB: Check monthly credits (Usage)
    B->>C: Upload original image
    alt Background Removal
        B->>CB: Send image to ClearBackdrop
        CB-->>B: Return transparent PNG buffer
        B->>C: Upload processed PNG
    else Resize / Compress / Filter / Convert
        B->>C: Generate transformed Cloudinary URL
    end
    B->>DB: Save Image record & Usage record
    B-->>F: Return original & processed URLs
    F-->>U: Display preview & download button
```

---

## 18. Subscription and Payment Workflows

1. User selects Pro or Business plan on `/subscription`.
2. Frontend calls `POST /api/v1/subscriptions/checkout` with `planId`.
3. Backend creates a Razorpay order in Test Mode and records a `created` Payment in MongoDB.
4. Frontend opens Razorpay Checkout modal.
5. On success, frontend sends `razorpay_order_id`, `razorpay_payment_id`, `razorpay_signature`, and `planId` to `POST /api/v1/subscriptions/verify`.
6. Backend verifies HMAC-SHA256 signature, marks Payment as `paid`, creates an `active` Subscription, and updates `User.plan`.

---

## 19. Security Requirements

- Environment variables for all secrets (`JWT_SECRET`, `MONGODB_URI`, `CLOUDINARY_*`, `CLEARBACKDROP_API_KEY`, `RAZORPAY_KEY_SECRET`, `GOOGLE_CLIENT_ID`).
- Helmet security headers, strict CORS origin, and Express rate limiting on `/api/v1`.
- Multer file filter restricting uploads to `image/jpeg`, `image/png`, `image/webp`, `image/avif` and max 15MB.
- Razorpay webhook and checkout signature verification.

---

## 20. MVP Scope

Included in MVP:
- Authentication (Google OAuth + Email/Password + JWT)
- User Dashboard & Usage Summary
- Image Upload & Cloud Library (view, rename, download, delete)
- AI Background Removal (ClearBackdrop API)
- Image Resizer, Compressor, Filters, Format Converter (Cloudinary)
- Subscription Plans & Razorpay Test Mode Checkout
- User Profile & Settings
- Responsive Dark-Themed UI

---

## 21. Future Enhancements

- AI image generation, object removal, enhancement, upscaling, and expansion.
- Background replacement with custom scenes.
- Batch image editing.
- Team workspaces and shared projects.
- Admin analytics dashboard.

---

## 22. Testing Strategy

- **Unit Tests:** Credit calculation, JWT helpers, Mongoose schema validation.
- **Integration Tests:** Auth endpoints, image upload/delete, editor endpoints (with mocked/sandboxed external APIs), Razorpay signature verification.
- **E2E Tests:** User registration → upload → background removal → download → subscription upgrade flow.
- **Responsive Testing:** Verify layouts across mobile (375px), tablet (768px), and desktop (1280px+).

---

## 23. Deployment Strategy

- **Frontend (Vercel):** Connect `client/` directory, set `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_RAZORPAY_KEY_ID`.
- **Backend (Render):** Connect `server/` directory, set `PORT`, `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `CLEARBACKDROP_API_KEY`, `RAZORPAY_*`, `GOOGLE_CLIENT_ID`.
- **Database:** MongoDB Atlas cluster with IP allowlist configured for Render.

---

## 24. Acceptance Criteria

- Users can register/login via Google OAuth or email/password and persist sessions.
- Users can upload an image and run all 5 editor tools with before/after previews and working downloads.
- Credit limits are enforced per plan and tracked in MongoDB `Usage`.
- Razorpay Test Mode checkout upgrades the user's plan and records payment history.
- No secret keys are exposed in frontend bundles.

---

## 25. Risks and Dependencies

- **ClearBackdrop API:** Exact endpoint URL, request field name, and response format must be verified against official ClearBackdrop API documentation.
- **Cloudinary Limits:** Free-tier Cloudinary transformation/bandwidth quotas may require monitoring.
- **Razorpay Test Mode:** Production launch requires KYC approval and switching to live keys + webhook verification.

---

## 26. Assumptions and Constraints

- Pricing values in `plans.js` are placeholder/configurable values for development.
- Razorpay remains strictly in Test Mode during development.
- Supported upload size is capped at 15MB for MVP.

---

## 27. Project Success Metrics

- User registration and active user count.
- Total images uploaded and processed per tool.
- AI background removal success rate and average processing latency.
- Free-to-paid subscription conversion rate and payment success rate.
