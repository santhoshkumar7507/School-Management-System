<h1 align="center">
    🎓 Advanced School Management System
</h1>

<h3 align="center">
Streamline your institution with a high-performance SQL backend architecture.<br>
Seamlessly track attendance, assess performance, manage massive student bodies, and provide feedback. <br>
Fast, reliable, and beautifully designed using modern React UI patterns.
</h3>

<br>

# About

The **Advanced School Management System** is a robust, enterprise-grade web application. Moving beyond legacy architectures, this system is powered by a strongly-typed **SQL Database** using **Prisma ORM**, providing unparalleled data integrity and complex relational querying. 

It aims to completely digitize and streamline school management, hierarchical class organization, and facilitate instantaneous communication between Students, Teachers, and Administrators.

## ✨ Impressive Features

- **Blazing Fast SQL Backend:** Completely re-engineered backend using SQLite & Prisma ORM for type-safe, relational database querying that scales.
- **Role-Based Access Control:** Highly secured and partitioned user roles: Admin, Teacher, and Student.
- **Glassmorphism UI:** Stunning, modern frontend interface featuring glassmorphism, responsive data charts, and dynamic frosted-glass profiles.
- **Attendance & Grading Engine:** Complex analytical engines run on the backend to accurately track and visualize daily and subject-level performance metrics.
- **Automated Data Seeding:** Instantly populate the system with hundreds of mock records for quick testing and demonstrations.

## 🛠️ Technologies Used

- **Frontend:** React.js, Material UI (MUI), Redux Toolkit, Styled-components, Recharts
- **Backend:** Node.js, Express.js
- **Database:** SQLite (SQL), Prisma ORM
- **Security:** Bcrypt (Password Hashing)

<br>

# Installation & Local Setup

```sh
# Clone your repository (Ensure the folder name is updated to your preferred name)
```

Open 2 terminals in separate windows/tabs to run the backend and frontend simultaneously.

### Terminal 1: Setting Up Backend 
```sh
cd backend
npm install
# Generate the Prisma Client
npx prisma generate
# Push the schema to your SQL Database
npx prisma db push
# Start the server
npm start
```

### Environment Configuration:
Create a file called `.env` in the `backend` folder.
Inside it write your Database URL connecting to Prisma:
```sh
DATABASE_URL="file:./dev.db"
```

### Terminal 2: Setting Up Frontend
```sh
cd frontend
npm install
npm start
```
Now, navigate to `http://localhost:3000` in your web browser. 
The Backend API will be securely running at `localhost:5000`.

# Troubleshooting

If you encounter any API network errors, ensure that your `frontend/.env` is correctly pointing to the backend API:

1. Navigate to `frontend/.env`
2. Ensure it contains: `REACT_APP_BASE_URL="http://localhost:5000"`

# Demo Credentials

If using the pre-seeded SQLite database (`dev.db`), use the following credentials to access the Admin Dashboard:
-   **Email:** `ssksanthoshkumar1433@gmail.com`
-   **Password:** `12345678ssk`
*   (Also available: multiple seeded Teachers and Students across subjects)

*Built with ❤️ for modern educators.*
