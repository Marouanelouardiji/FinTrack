# Backend (FinTrack Pro)

This folder contains the Express backend for FinTrack Pro. Below are quick setup and migration steps for local development on Windows PowerShell.

## Prerequisites
- Node.js (v16+ recommended)
- MySQL server running locally

## Recommended environment variables
Create a `.env` file in `Backend/` (do NOT commit it). Example:

```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Marouan@2004
DB_NAME=fintrack_pro
JWT_SECRET=your_jwt_secret_here
```

## Create database and tables
From the repository root (PowerShell):

```powershell
cd Backend
mysql -u root -p < DB.sql
```

You will be prompted for the MySQL root password.

## Install and run

```powershell
cd Backend
npm install
npm run dev   # uses nodemon
```

The server will validate DB connectivity on startup.
