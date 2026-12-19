# ShetiMitra (शेतीमित्र)
### Connecting Farmers & Agricultural Workers

ShetiMitra is a MERN stack web application designed to make it easier for farmers to find agricultural workers and for labourers to find available work.

Farmers can post job requirements by specifying the type of work, number of workers needed, date, time, location and payment. Labourers can browse available jobs and apply according to their availability.

The main aim of the project is to simplify the process of finding agricultural labour through a single platform.

---

## Features

### Farmer
- Register and log in as a farmer.
- Create agricultural job postings.
- Specify work details, required workers, payment, date, time and location.
- Edit and delete job postings.
- View applications received for posted jobs.
- Accept or reject labourer applications.
- Track accepted workers and remaining vacancies.
- View all posted jobs, including closed jobs.

### Labourer
- Register and log in as a labourer.
- Browse available agricultural jobs.
- View job details before applying.
- Apply for suitable jobs.
- Withdraw pending applications.
- View application status.
- Update availability to control whether they can apply for jobs.

### General
- JWT-based authentication.
- Role-based access control for farmers and labourers.
- English interface with an option to switch to Marathi.
- Frontend form validation.
- Centralized Axios configuration for API requests.
- Global backend error-handling middleware.
- Toast notifications for important actions.

---

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- REST APIs

**Database and Authentication**
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0
- Vite

---

## Application Architecture

ShetiMitra follows a client-server architecture using the MERN stack.

```text
                  User
                    |
                    v
             React Frontend
                    |
              Axios Instance
                    |
              REST API Calls
                    |
                    v
             Node.js + Express
                    |
           Routes and Middleware
                    |
               Controllers
                    |
                    v
              Mongoose ODM
                    |
                    v
              MongoDB Atlas
```

### Main Components

- **Frontend:** Provides separate interfaces and dashboards for farmers and labourers.
- **API Layer:** Handles communication between the frontend and backend using Axios and REST APIs.
- **Backend:** Express routes, controllers and middleware handle application logic, authentication and validation.
- **Database:** MongoDB stores user accounts, job postings and job applications.

---

## Project Structure

```text
ShetiMitra/
│
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── ...
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── screenshots/
│   ├── Application/
│   └── CODE0/
│
├── code0_documentation.md
├── README.md
└── .gitignore
```

---

## Setup and Installation

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/abhayraut2137/ShetiMitra.git
```

### 2. Open the project directory

```bash
cd ShetiMitra
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory.

Add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own MongoDB connection string and JWT secret.

### 5. Start the backend server

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 6. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Start the frontend

```bash
npm run dev
```

The frontend runs on:

`http://localhost:5173`

Open the frontend URL in your browser to use ShetiMitra.

---

## Application Screenshots

### Homepage

![ShetiMitra Homepage](screenshots/Application/homepage.png)

### Login

![Login Page](screenshots/Application/login.png)

### Farmer Dashboard

![Farmer Dashboard](screenshots/Application/farmer_dashboard.png)

### Create Job

![Create Job](screenshots/Application/Create_job.png)

### Labourer Dashboard

![Labourer Dashboard](screenshots/Application/Labour_dashboard.png)

### Job Applications

![Job Applications](screenshots/Application/Job_applications.png)

---

## AI-Assisted Development Experience – Code0

During the development of ShetiMitra, I used Code0, an AI-powered development assistant available through VS Code, to help analyse the existing codebase and plan improvements.

I used it to understand the existing API implementation, identify areas that could be improved and plan changes before implementing them.

### Tasks Performed Using Code0

**1. API Handling Analysis**

Used Code0 to analyse the frontend API calls, Axios implementations, backend routes, controllers, authentication, request and response structures, validation and error handling.

It also identified areas where API handling could be made more consistent.

**2. Centralized Axios Implementation Planning**

Asked Code0 to prepare an implementation plan for introducing a shared Axios instance. The plan covered the new Axios configuration file and the existing frontend files that needed to be updated.

**3. Axios Instance Implementation**

Used Code0 to start creating the centralized Axios instance, including base URL configuration, request and response interceptors, JWT handling and network error handling.

Code0 also updated the Login and Register components to use the shared API instance. The implementation was partially completed before the AI service reached its usage limit.

### Independent Development and Verification

After the Code0 session, I continued the implementation manually, completing the Axios migration across the remaining frontend pages and checking that existing API functionality was preserved.

I also independently implemented and tested additional improvements:

- Shared backend job validation.
- Global backend error-handling middleware.
- Frontend form validation.
- Toast notification system.

The Code0 activity documentation and supporting screenshots are available in this repository.

For more details, see [Code0 Documentation](code0_documentation.md).

---

## Current Limitations

- Payments between farmers and labourers are handled directly, outside the application.
- The application does not currently provide real-time worker tracking.
- There is no built-in chat or messaging system.
- The application currently focuses on connecting farmers with workers through job postings and applications.

---

## Repository and Demonstration

**GitHub Repository:**  
https://github.com/abhayraut2137/ShetiMitra

The repository contains the frontend, backend, project documentation and screenshots.

**Demonstration:** The application can currently be run locally by following the setup instructions above. A publicly hosted demonstration link is not currently available.

---

## Author

**Abhay Raut**  
BE – Information Technology  
International Institute of Information Technology, Pune