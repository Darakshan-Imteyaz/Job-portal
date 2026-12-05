# Job Portal

A full stack **Job Portal** web app where **employers** can post jobs and manage applicants, and **candidates** can search jobs, apply with a resume link, and track their application status.

Built with **React, Node.js, Express and MongoDB** (MERN stack) as a college project.

---

## Features

### Common
- Register with name, email, password and role (Candidate or Employer)
- Login with email and password (JWT token saved in localStorage)
- Logout
- Navbar shows different links based on the user's role
- Protected pages: if you are not logged in, you are sent to the login page

### Employer
- Post a new job (title, company, location, job type, salary, description)
- See only the jobs you posted ("My Jobs")
- Edit and delete your jobs
- See all applicants for a job (name, email, resume link, message)
- Change an applicant's status: **Pending / Accepted / Rejected**

### Candidate
- See all jobs on the Home page
- Search by job title or company name
- Filter by location and job type (Full-time / Part-time / Internship)
- Open a job to see full details
- Apply with a resume link (Google Drive) and a short message
- Cannot apply to the same job twice
- "My Applications" page with the status of every application

---

## Tech Stack

| Part      | Technology                                  |
| --------- | ------------------------------------------- |
| Frontend  | React (Vite), React Router, Axios, plain CSS |
| Backend   | Node.js, Express                            |
| Database  | MongoDB with Mongoose                       |
| Auth      | JWT (jsonwebtoken), bcryptjs                |

---

## Folder Structure

```
job-portal/
  backend/
    models/          User.js, Job.js, Application.js
    routes/          authRoutes.js, jobRoutes.js, applicationRoutes.js
    middleware/      authMiddleware.js
    server.js
    .env             (not uploaded to GitHub)
    package.json
  frontend/
    src/
      pages/         Home, Login, Register, JobDetails, PostJob,
                     MyJobs, Applicants, MyApplications (+ .css files)
      components/    Navbar, JobCard, FilterBar (+ .css files)
      api.js         backend URL
      App.jsx        all the routes
      main.jsx       starting point
      index.css      shared colors and basic styles
    package.json
```

---

## How to Run the Project on Your Computer

### 1. Things you need
- [Node.js](https://nodejs.org/) (version 22 or newer — the frontend uses Vite, which needs Node 20.19+ or 22.12+)
- MongoDB — either installed on your computer, or a free cloud database on [MongoDB Atlas](https://www.mongodb.com/atlas)

### 2. Download the project
```bash
git clone <your-repo-link>
cd job-portal
```

### 3. Start the backend
```bash
cd backend
npm install
```

Create a file called `.env` inside the `backend` folder:
```
MONGO_URI=mongodb://127.0.0.1:27017/jobportal
JWT_SECRET=any_long_secret_text
PORT=5001
```
(If you use MongoDB Atlas, paste your Atlas connection string as `MONGO_URI`.)

Then run:
```bash
npm run dev
```
You should see `MongoDB connected` and `Server running on port 5001`.

> **Note for Mac users:** port 5000 is used by AirPlay Receiver on macOS, that is why this project uses port 5001.

### 4. Start the frontend
Open a **new terminal**:
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** in your browser.

---

## API Endpoints

Base URL: `http://localhost:5001/api`

Protected routes need this header: `Authorization: Bearer <token>`

### Auth
| Method | Endpoint          | Access | Description                 |
| ------ | ----------------- | ------ | --------------------------- |
| POST   | `/auth/register`  | Public | Create a new account        |
| POST   | `/auth/login`     | Public | Login and get a JWT token   |

### Jobs
| Method | Endpoint      | Access              | Description                    |
| ------ | ------------- | ------------------- | ------------------------------ |
| GET    | `/jobs`       | Public              | Get all jobs                   |
| GET    | `/jobs/:id`   | Public              | Get one job                    |
| POST   | `/jobs`       | Employer            | Post a new job                 |
| GET    | `/jobs/my`    | Employer            | Get jobs posted by me          |
| PUT    | `/jobs/:id`   | Employer (owner)    | Edit my job                    |
| DELETE | `/jobs/:id`   | Employer (owner)    | Delete my job (and its applications) |

### Applications
| Method | Endpoint                       | Access           | Description                      |
| ------ | ------------------------------ | ---------------- | -------------------------------- |
| POST   | `/applications/:jobId`         | Candidate        | Apply to a job                   |
| GET    | `/applications/my`             | Candidate        | Get my applications              |
| GET    | `/applications/job/:jobId`     | Employer (owner) | Get applicants for my job        |
| PUT    | `/applications/:id/status`     | Employer (owner) | Change status (Pending/Accepted/Rejected) |

---

## Database Models

**User** — name, email, password (hashed), role (`candidate` / `employer`)

**Job** — title, company, location, jobType, salary, description, postedBy (User id), createdAt

**Application** — job (Job id), candidate (User id), resumeLink, message, status (default `Pending`), createdAt

---

## How Login Works (in simple words)

1. When a user registers, the password is **hashed with bcrypt** before saving, so no one can read it.
2. When the user logs in, the backend checks the password and sends back a **JWT token**.
3. The frontend saves the token in **localStorage** and sends it with every protected request.
4. The `protect` middleware checks the token, and `checkRole` makes sure only employers or only candidates can use certain routes.

---

## Future Improvements
- Upload resume as a PDF file instead of a link
- Email notification when the application status changes
- Pagination for the job list
- Employer company profile page

---

## Author
Made by **Your Name** — 2nd year college project.
