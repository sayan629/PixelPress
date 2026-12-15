# PixelPress — AI-Powered Image Editor SaaS

*"PixelPress — Everything You Need to Edit Images, All in One Place."*

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend:** Node.js, Express.js, Mongoose, Multer, JWT, bcryptjs
- **Database:** MongoDB Atlas
- **External Services:** Google OAuth, Cloudinary, ClearBackdrop API, Razorpay (Test Mode)
- **Deployment:** Vercel (Frontend), Render (Backend)

## Local Development Setup

### 1. Backend (`server/`)
```bash
cd server
cp .env.example .env
# Fill in MONGODB_URI, JWT_SECRET, JWT_REFRESH_SECRET, GOOGLE_CLIENT_ID,
# CLOUDINARY_*, CLEARBACKDROP_API_KEY, CLEARBACKDROP_API_URL, RAZORPAY_*
npm install
npm run dev
```

### 2. Frontend (`client/`)
```bash
cd client
cp .env.example .env
# Fill in VITE_API_URL, VITE_GOOGLE_CLIENT_ID, VITE_RAZORPAY_KEY_ID
npm install
npm run dev
```

## Deployment

### Frontend (Vercel)
- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_RAZORPAY_KEY_ID`

### Backend (Render)
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables: `PORT`, `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `GOOGLE_CLIENT_ID`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLEARBACKDROP_API_KEY`, `CLEARBACKDROP_API_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
