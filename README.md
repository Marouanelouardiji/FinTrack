# FinTrack — Salary & Expense Management System

A full-stack web application for tracking salary, expenses, and spending analytics. Built with React, Express.js, MySQL, and JWT authentication.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)

## ✨ Features
- **User Authentication** — Register, login, JWT tokens with 30-day expiry
- **Financial Profile** — Manage salary, fixed expenses, and payday
- **Transaction Tracking** — Add/delete expenses with categories (Food, Transport, Entertainment, Utilities, Health, Other)
- **Budget Management** — Real-time remaining budget calculation (auto-deducts transactions)
- **Analytics Dashboard** — 30-day spending breakdown by category with visualizations
- **Dark Theme UI** — Modern gradient design with Tailwind CSS
- **Currency Support** — Moroccan Dirham (د.م) formatting

## 🛠️ Tech Stack
- **Frontend**: React 18.2.0, Tailwind CSS, lucide-react icons
- **Backend**: Express.js 4.21.2, MySQL2, JWT (jsonwebtoken)
- **Database**: MySQL (utf8mb4 charset, 3 tables with indexes)
- **Authentication**: JWT tokens, bcryptjs password hashing
- **Styling**: Tailwind CSS (CDN), responsive design

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- MySQL 5.7+
- Git

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/<YOUR_USERNAME>/FinTrack.git
cd FinTrack
```

2. **Set up the Backend**
```bash
cd Backend

# Copy .env template and update values
cp .env.example .env
# Edit .env with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=fintrack_pro
# JWT_SECRET=your_random_secret_key_here
# PORT=5001

# Install dependencies
npm install

# Run database migration
node scripts/run_migration.js

# Start the backend server
npm start
# Server runs on http://localhost:5001
```

3. **Set up the Frontend**
```bash
cd ../Frontend

# Install dependencies
npm install

# Start the React dev server (hot reload)
npm start
# App opens at http://localhost:3000
```

4. **Access the Application**
- Open http://localhost:3000 in your browser
- Register a new account or login
- Update your financial profile (salary, expenses, payday)
- Add transactions and view analytics

## 📦 Deployment

### Option 1: Deploy Frontend to Vercel (Recommended)

1. **Push your code to GitHub** (if not done already)
```bash
git add .
git commit -m "Deploy: FinTrack initial commit"
git push -u origin main
```

2. **Deploy Frontend on Vercel**
   - Go to https://vercel.com and sign in with GitHub
   - Click **Add New** → **Project**
   - Select your `FinTrack` repository
   - Configure build settings:
     - Root Directory: `Frontend`
     - Build Command: `npm run build`
     - Output Directory: `build`
   - Add environment variables (if needed):
     - `REACT_APP_API_URL=https://your-backend-url.com/api`
   - Click **Deploy**

3. **Your frontend is now live!** (e.g., `fintrack.vercel.app`)

### Option 2: Deploy Backend to Render (Free tier with limitations)

1. **Push Backend to GitHub**
```bash
git add Backend/
git commit -m "Backend: Express + MySQL API"
git push origin main
```

2. **Deploy on Render**
   - Go to https://render.com and sign up
   - Click **New +** → **Web Service**
   - Connect your GitHub repository
   - Configure:
     - Name: `fintrack-api`
     - Root Directory: `Backend`
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Environment Variables:
       ```
       DB_HOST=your_mysql_host
       DB_USER=your_db_user
       DB_PASSWORD=your_db_password
       DB_NAME=fintrack_pro
       JWT_SECRET=your_secret_key
       PORT=5001
       NODE_ENV=production
       ```
   - Select Plan (Free tier available)
   - Click **Create Web Service**

3. **Backend is live!** (e.g., `fintrack-api.onrender.com`)

### Option 3: Deploy Full Stack to Railway (Recommended, simple)

1. **Create `railway.json` at project root**
```json
{
  "build": {
    "builder": "dockerfile"
  }
}
```

2. **Create Dockerfile at project root**
```dockerfile
FROM node:18

WORKDIR /app

# Backend setup
COPY Backend/package*.json ./Backend/
RUN cd Backend && npm install

# Frontend setup
COPY Frontend/package*.json ./Frontend/
RUN cd Frontend && npm install && npm run build

EXPOSE 5001

CMD ["node", "Backend/server.js"]
```

3. **Deploy to Railway**
   - Go to https://railway.app
   - Click **New Project** → **Deploy from GitHub Repo**
   - Select your repository
   - Add environment variables (same as Render above)
   - Railway auto-deploys on each push

### Option 4: Deploy to Heroku (requires credit card, but free dyno option)

Heroku sunset free tier, but you can use **Railway** or **Render** instead (no credit card needed for free tier).

## 🔗 API Documentation

### Authentication
- **POST** `/api/auth/register` — Create new account
- **POST** `/api/auth/login` — Login and get JWT token

### Profile
- **GET** `/api/profile` — Fetch user's financial profile
- **POST** `/api/profile` — Update salary, expenses, payday

### Transactions
- **GET** `/api/transactions` — List all transactions
- **POST** `/api/transactions` — Create new transaction
- **DELETE** `/api/transactions/:id` — Delete transaction
- **GET** `/api/transactions/analytics` — Get 30-day breakdown

All endpoints require `Authorization: Bearer <token>` header.

## 📝 Example `.env` File

**Backend/.env**
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Marouan@2004
DB_NAME=fintrack_pro
DB_PORT=3306
JWT_SECRET=your_super_secret_jwt_key_with_random_chars_12345
PORT=5001
NODE_ENV=development
```

## 🐛 Troubleshooting

**Frontend won't connect to backend**
- Check backend is running on `http://localhost:5001`
- Verify CORS is enabled in `Backend/server.js`
- Check `Frontend/src/api.js` has correct API_URL

**Database connection fails**
- Verify MySQL is running: `mysql -u root -p`
- Check credentials in `.env` match your MySQL setup
- Run migration: `node Backend/scripts/run_migration.js`

**Port already in use**
- Kill the process: `lsof -ti:5001 | xargs kill -9` (Mac/Linux) or `netstat -ano | findstr :5001` (Windows)
- Change PORT in `.env` to 5002 or 5003

## 📄 License
MIT

## 👤 Author
- **GitHub**: [@Marouanelouardiji](https://github.com/Marouanelouardiji)

---

**Need help?** Open an issue on GitHub or check the troubleshooting section above.
