# Reach Skyline ERP - Admin Module

A production-ready ERP module for Admin authentication and Staff registration.

## Tech Stack
- **Frontend:** React (Vite)
- **Backend:** Python (Flask)
- **Database:** MySQL

## Prerequisites
- MySQL Server installed and running.
- Python 3.x
- Node.js & npm

## Setup Instructions

### 1. Database Setup
- Create a database named `rs_erp` (or as configured in `backend/.env`).
```sql
CREATE DATABASE rs_erp;
```

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the backend:
   ```bash
   python app.py
   ```
   *Note: On first run, it will automatically create the database tables and an admin user.*
   - **Admin Email:** admin@reachskyline.com
   - **Admin Password:** admin123

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the frontend:
   ```bash
   npm run dev
   ```

## Features
- **Secure Admin Login:** JWT-based authentication.
- **Admin Dashboard:** Quick navigation to staff management.
- **3-Step Staff Registration:**
  - **Stage 1:** Job details, department, and role selection with auto-generated ID (S001...).
  - **Stage 2:** KYC details, bank info, and emergency contacts with strict validation.
  - **Stage 3:** Data confirmation and staff creation.
- **Automatic Account Creation:** Staff members are automatically created with their personal email as username and `reachskyline123` as the default password.
