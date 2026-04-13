# 🗄️ Database Setup

The app is built to be simple and uses **SQLite**.

- **Filename:** `backend/rbi_loans.db`
- **Setup:** You don't need to do anything! The app creates this file automatically the first time it runs.

## How to view the data
If you want to see the list of users:
1. Use a VS Code extension like **"SQLite Viewer"**.
2. Open the `rbi_loans.db` file.
3. Click on the `users` table.

## User Table Structure
- `id`: Unique number for the user.
- `username`: How the user logs in.
- `email`: User's contact address.
- `password_hash`: Scrambled version of the password (for security).
- `created_at`: When the account was made.
