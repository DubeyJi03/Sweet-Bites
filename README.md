# Sweet Bites

A modern e-commerce platform for ordering traditional Indian sweets and desserts.

## Live
[Live Link](https://sweet-bites-ashy.vercel.app/)

## Demo
[Watch Demo Video](https://drive.google.com/file/d/1nDg3_sfI_RN-oyniVC1DFpObzPUGYgPv/view?usp=sharing)

## Tech Stack

Frontend:
- React 19 + Vite
- Redux Toolkit
- React Router
- Tailwind CSS
- Framer Motion

Backend:
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary
- Razorpay

## Local Setup

### Backend

```bash
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example`.

Required backend environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Optional backend environment variables:

```env
ALLOWED_ORIGINS=http://localhost:5173,https://your-frontend-domain.com
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
cd backend
npm run dev
```

The backend uses `PORT` from the environment when deployed. Locally it falls back to `3000`.

### Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:3000
VITE_RAZORPAY_KEY=your_razorpay_key
```

Start the frontend:

```bash
cd frontend
npm run dev
```

## Deploying The Backend On Render

This repo now includes a root `render.yaml` for the backend service.

Render settings:
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/api/health`

Set these environment variables in Render:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=https://your-frontend-domain.com
ALLOWED_ORIGINS=https://your-frontend-domain.com
NODE_ENV=production
```

If your frontend uses multiple domains, put them in `ALLOWED_ORIGINS` as a comma-separated list.

Example:

```env
ALLOWED_ORIGINS=https://sweet-bites-ashy.vercel.app,https://sweetbites.vercel.app
```

Notes:
- The backend accepts both `MONGO_URI` and `MONGODB_URI`, so old configs will still work.
- If Render says the service is unhealthy, open `/api/health` on the deployed backend URL to confirm the app booted.
- If MongoDB fails on Render, verify the Atlas connection string and make sure Atlas network access allows Render connections.

## Frontend Production Environment

For Vercel or any frontend host, set:

```env
VITE_BACKEND_URL=https://your-render-backend.onrender.com
VITE_RAZORPAY_KEY=your_razorpay_key
```

## License

MIT
