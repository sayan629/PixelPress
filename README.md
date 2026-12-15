<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:0ea5e9,50:7c3aed,100:ec4899&height=300&section=header&text=PixelPress&fontSize=84&fontColor=ffffff&animation=twinkling&fontAlignY=38&desc=AI-Powered%20Image%20Editing%20SaaS&descSize=26&descAlignY=62&stroke=ffffff&strokeWidth=1" alt="PixelPress banner" width="100%"/>

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&duration=3000&pause=900&color=7C3AED&center=true&vCenter=true&width=760&height=50&lines=Create.+Edit.+Transform.;Everything+You+Need+to+Edit+Images;All+in+One+Place" alt="Typing SVG" />
</a>

<br/>

<a href="https://pixelpress-1.onrender.com">
  <img src="https://img.shields.io/badge/🚀%20LIVE%20APPLICATION-OPEN%20PIXELPRESS-7c3aed?style=for-the-badge" alt="Live Application"/>
</a>
<a href="https://github.com/sayan629/PixelPress">
  <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
</a>

<br/><br/>

<img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js"/>
<img src="https://img.shields.io/badge/Express.js-API-000000?style=flat-square&logo=express&logoColor=white" alt="Express"/>
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB"/>
<img src="https://img.shields.io/badge/Render-Deployed-46E3B7?style=flat-square&logo=render&logoColor=black" alt="Render"/>

<br/><br/>

**🌐 Live URL:** [pixelpress-1.onrender.com](https://pixelpress-1.onrender.com)

[Overview](#-overview) • [Features](#-features) • [Tech Stack](#-technology-stack) • [Architecture](#-application-architecture) • [Setup](#-getting-started-locally) • [API](#-api-overview) • [Deployment](#-deployment) • [Author](#-author)

</div>

<br/>

> [!NOTE]
> **PixelPress** is a full-stack, AI-powered image editor SaaS that brings essential image editing and optimization tools into one web-based workspace.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 🌟 Overview

Users can upload images, edit and transform them, manage their image library, monitor usage, and explore subscription plans.

The application uses a **React** frontend and a **Node.js / Express** backend, with **MongoDB Atlas** for data persistence and external services for image storage, AI background removal, authentication, and payments.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## ✨ Features

### 🎨 Image Editing Tools

<div align="center">

| Tool | What it does |
|:---|:---|
| 🪄 **AI Background Remover** | Remove image backgrounds using AI |
| 📐 **Image Resizer** | Resize with social-media presets or custom dimensions |
| 🗜️ **Image Compressor** | Adjust output quality and optimize image size |
| 🎞️ **Image Filters** | Apply visual presets and adjust image appearance |
| 🔄 **Format Converter** | Convert images between supported output formats |

</div>

### 👤 Account and Workspace

- User registration and login.
- Google OAuth integration.
- JWT-based protected routes and API access.
- Authenticated dashboard with usage information.
- Image library with search, filtering, and deletion.
- User profile and settings pages.
- Dark and light theme support.

### 💳 Plans and Payments

- **Free, Pro, and Business** plan structure.
- Monthly usage and credit tracking.
- Subscription management.
- Razorpay Test Mode checkout and payment verification.
- Payment history.

> [!IMPORTANT]
> **Payment note:** Razorpay is configured for **Test Mode**. Test transactions do not represent live payment collection.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 🧰 Technology Stack

<div align="center">

| Layer | Technologies |
|:---|:---|
| **Frontend** | React.js (Vite), Tailwind CSS, React Router DOM, Axios, Lucide React |
| **Backend** | Node.js, Express.js, Mongoose, Multer, JWT, bcryptjs |
| **Database** | MongoDB Atlas |
| **Authentication** | Google OAuth, JWT, bcryptjs |
| **Image Storage and Processing** | Cloudinary |
| **AI Background Removal** | ClearBackdrop API |
| **Payment Gateway** | Razorpay (Test Mode) |
| **Deployment** | Render (Frontend and Backend) |

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 🧩 Application Architecture

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','lineColor':'#7c3aed','fontSize':'15px'}}}%%
flowchart TD
    U(["👤 User / Browser"]) --> UI["⚛️ React + Vite UI<br/>Tailwind CSS"]
    UI -- "REST API  /api/v1" --> BE["🟢 Node.js + Express<br/>Backend"]
    BE --> DB[("🍃 MongoDB Atlas<br/>Application Data")]
    BE --> CL["☁️ Cloudinary<br/>Image Storage and Processing"]
    BE --> CB["🪄 ClearBackdrop API<br/>Background Removal AI"]
    BE --> RP["💳 Razorpay<br/>Test Mode"]
    style U fill:#fde68a,stroke:#f59e0b
    style UI fill:#dbeafe,stroke:#3b82f6
    style BE fill:#bbf7d0,stroke:#22c55e
    style DB fill:#dcfce7,stroke:#16a34a
    style CL fill:#e0f2fe,stroke:#0284c7
    style CB fill:#fce7f3,stroke:#ec4899
    style RP fill:#ede9fe,stroke:#7c3aed
```

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 📁 Project Structure

```text
PixelPress/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── ...
├── server/
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
├── README.md
└── ...
```

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 💻 Getting Started Locally

### 📋 Prerequisites

- Node.js and npm
- MongoDB Atlas connection string or a compatible MongoDB instance
- API credentials for the external services you want to use

### 1️⃣ Clone the repository

```bash
git clone https://github.com/sayan629/PixelPress.git
cd PixelPress
```

### 2️⃣ Configure the backend (`server/`)

```bash
cd server
cp .env.example .env
npm install
```

Fill in your `server/.env` file, using `.env.example` as a reference:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret

GOOGLE_CLIENT_ID=your_google_client_id

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

CLEARBACKDROP_API_KEY=your_clearbackdrop_api_key
CLEARBACKDROP_API_URL=your_clearbackdrop_api_url

RAZORPAY_KEY_ID=your_razorpay_test_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret
```

Start the backend:

```bash
npm run dev
```

Backend API:

```text
http://localhost:5000/api/v1
```

### 3️⃣ Configure the frontend (`client/`)

Open another terminal:

```bash
cd client
cp .env.example .env
npm install
```

Fill in your `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_RAZORPAY_KEY_ID=your_razorpay_test_key_id
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

> [!WARNING]
> Never commit `.env` files or expose private API credentials in frontend code. Only public client-side configuration should use the `VITE_` prefix.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 🔌 API Overview

The backend API is versioned under `/api/v1`.

<div align="center">

| Area | Endpoint Examples |
|:---|:---|
| **Health** | `GET /health` |
| **Authentication** | `/auth/register`, `/auth/login`, `/auth/google`, `/auth/me` |
| **User Profile** | `/users/profile` |
| **Images** | `/images`, `/images/upload`, `/images/:id` |
| **Image Editor** | `/editor/resize`, `/editor/compress`, `/editor/filter`, `/editor/convert` |
| **Background Removal** | `/editor/background-remove` |
| **Usage** | `/usage`, `/usage/summary` |
| **Subscriptions** | `/subscriptions/plans`, `/subscriptions/current`, `/subscriptions/checkout`, `/subscriptions/verify` |
| **Payments** | `/payments/history`, `/payments/webhook` |

</div>

Protected endpoints require a valid authentication token. Refer to the backend route implementations for exact request and response schemas.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## ✅ Build and Verification

**Frontend production build**

```bash
cd client
npm install
npm run build
```

**Backend syntax check**

```bash
cd server
node -c src/index.js
```

During the reported production-readiness audit:

- ✅ Frontend production build passed.
- ✅ Backend syntax check passed.
- ✅ Live backend API audit passed **12 of 12** reported endpoint checks.
- ✅ MongoDB Atlas connectivity was verified.
- ✅ Razorpay Test Mode order creation was verified.

> [!NOTE]
> Interactive Google OAuth, live Cloudinary uploads, ClearBackdrop processing, and public Razorpay webhook delivery should be tested with the appropriate credentials and production configuration.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 🚀 Deployment

🌐 **Live Application:** [pixelpress-1.onrender.com](https://pixelpress-1.onrender.com)
📦 **GitHub Repository:** [github.com/sayan629/PixelPress](https://github.com/sayan629/PixelPress)

Both the **frontend and the backend are deployed on Render**. Configure environment variables through the Render dashboard for each service.

### 🌐 Frontend (Render Static Site)

<div align="center">

| Setting | Value |
|:---|:---|
| **Root Directory** | `client` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |
| **Environment Variables** | `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_RAZORPAY_KEY_ID` |

</div>

> [!TIP]
> Because the app uses React Router, add a **rewrite rule** on the static site: source `/*` → destination `/index.html`. Without it, refreshing a page like `/dashboard` returns a 404.

### 🟢 Backend (Render Web Service)

<div align="center">

| Setting | Value |
|:---|:---|
| **Root Directory** | `server` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

</div>

**Backend environment variables:**

`PORT` · `CLIENT_URL` · `MONGODB_URI` · `JWT_SECRET` · `JWT_REFRESH_SECRET` · `GOOGLE_CLIENT_ID` · `CLOUDINARY_CLOUD_NAME` · `CLOUDINARY_API_KEY` · `CLOUDINARY_API_SECRET` · `CLEARBACKDROP_API_KEY` · `CLEARBACKDROP_API_URL` · `RAZORPAY_KEY_ID` · `RAZORPAY_KEY_SECRET` · `RAZORPAY_WEBHOOK_SECRET`

> [!IMPORTANT]
> Make sure the **frontend API URL**, **backend CORS origin** (`CLIENT_URL`), **OAuth authorized origins**, and **Razorpay webhook URL** all match the deployed services.

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 🔐 Security

<div align="center">

| 🛡️ Measure | Details |
|:---|:---|
| **Password hashing** | bcryptjs |
| **Route protection** | JWT-protected routes |
| **Ownership checks** | User-scoped resource ownership checks |
| **Security headers** | Helmet |
| **Cross-origin control** | Configured CORS |
| **Abuse prevention** | API rate limiting |
| **Upload validation** | Image MIME-type and file-size validation |
| **Payment integrity** | Server-side Razorpay signature verification |
| **Secrets** | Private credentials kept in backend environment variables |

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 📍 Implementation Roadmap

The planned **10-phase** implementation is complete.

<div align="center">

| Phase | Scope | Status |
|:---:|:---|:---:|
| **1** | Frontend foundation and design system | ✅ |
| **2** | Public website and authentication UI | ✅ |
| **3** | Authenticated dashboard and navigation | ✅ |
| **4** | Image editing workspaces | ✅ |
| **5** | Image library, subscription UI, and frontend verification | ✅ |
| **6** | Backend foundation, database, and authentication APIs | ✅ |
| **7** | Image upload, Cloudinary storage, and editing APIs | ✅ |
| **8** | AI background removal and usage tracking | ✅ |
| **9** | Subscriptions and Razorpay Test Mode | ✅ |
| **10** | Integration, testing, security, optimization, and deployment | ✅ |

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,2,24&height=3" width="100%"/>

## 👤 Author

**Sayan Pal**

- **GitHub:** [@sayan629](https://github.com/sayan629)
- **Portfolio:** [sayan-pal.vercel.app](https://sayan-pal.vercel.app)
- **LinkedIn:** [linkedin.com/in/sayanpal04](https://www.linkedin.com/in/sayanpal04/)

<br/>

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0ea5e9,50:7c3aed,100:ec4899&height=140&section=footer" width="100%"/>

### ✍️ Made with ❤️ by **Sayan Pal**

<a href="https://www.linkedin.com/in/sayanpal04/">
  <img src="https://img.shields.io/badge/Connect%20on%20LinkedIn-Sayan%20Pal-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
</a>

<br/><br/>

**PixelPress — Create. Edit. Transform.**

[Live Application](https://pixelpress-1.onrender.com) • [GitHub Repository](https://github.com/sayan629/PixelPress)

<sub>⭐ If you like this project, drop a star on the repo!</sub>

</div>
