# 🌾 ShetiMitra (शेतीमित्र)

### Connecting Farmers & Workers

ShetiMitra is a location-based agricultural labour marketplace designed to connect farmers with nearby agricultural workers. It simplifies the process of finding labourers for farming activities by allowing farmers to post job requirements and workers to discover and apply for suitable opportunities.

The platform aims to make agricultural labour management more accessible, organised, and efficient.

---

## 📌 Problem Statement

Farmers often face difficulties finding sufficient agricultural labourers, especially during busy farming seasons. Traditional methods of finding workers rely heavily on personal contacts and local networks.

ShetiMitra addresses this problem by providing a digital platform where farmers can post their labour requirements and workers can find available agricultural jobs based on their location and preferences.

---

## ✨ Key Features

### 👨‍🌾 Farmer Module
- Farmer registration and login.
- Create agricultural job postings.
- Specify work details, required workers, payment, date, time, and location.
- View and manage posted jobs.
- Edit, close, and delete job postings.
- View labourer applications.
- Accept or reject applications.
- Track the number of workers hired.

### 👷 Labourer Module
- Labourer registration and login.
- Browse available agricultural jobs.
- Filter jobs by village, taluka, district, and minimum payment.
- Apply for available jobs.
- View application status.
- Withdraw pending applications.
- Manage availability status.

### 🔐 Authentication & Security
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access for farmers and labourers.
- Protected API routes.
- Input validation and error handling.

### 🌐 Additional Features
- English interface with an option to switch to Marathi.
- Responsive user interface.
- MongoDB database integration.
- Location-based job discovery.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS3 |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| HTTP Client | Axios |
| Routing | React Router DOM |
| Development Tool | Nodemon |

---

## 🏗️ Project Architecture

ShetiMitra follows a MERN stack architecture.

```text
                ShetiMitra
                    |
          ---------------------
          |                   |
       Frontend             Backend
       React.js            Node.js
          |                Express.js
          |                   |
       Axios ------------ REST API
                              |
                          Mongoose
                              |
                         MongoDB Atlas
```

---

## 📂 Project Structure

```text
ShetiMitra/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── FarmerDashboard.jsx
│   │   │   ├── LabourerDashboard.jsx
│   │   │   ├── CreateJob.jsx
│   │   │   ├── EditJob.jsx
│   │   │   └── JobDetails.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/abhayraut2137/ShetiMitra.git
cd ShetiMitra
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Jobs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get available jobs |
| GET | `/api/jobs/:id` | Get job details |
| POST | `/api/jobs` | Create a job |
| PUT | `/api/jobs/:id` | Update a job |
| DELETE | `/api/jobs/:id` | Delete a job |

### Applications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications/jobs/:jobId` | Apply for a job |
| GET | `/api/applications/jobs/:jobId` | View job applications |
| GET | `/api/applications/my` | View own applications |
| PUT | `/api/applications/:id` | Accept or reject an application |
| PUT | `/api/applications/:id/withdraw` | Withdraw an application |

### User Management

| Method | Endpoint | Description |
|---|---|---|
| PUT | `/api/users/availability` | Update labourer availability |

---

## 🔄 Application Workflow

1. Users register as either farmers or labourers.
2. Farmers log in and create agricultural job postings.
3. Labourers log in and browse available jobs.
4. Labourers apply for suitable opportunities.
5. Farmers review incoming applications.
6. Farmers accept or reject applications.
7. The system updates the accepted worker count and job status.

---

## 🚀 Future Enhancements

- Advanced location-based job recommendations.
- Notifications for application updates.
- More regional language support.
- Improved job discovery and filtering.
- Enhanced mobile experience.

---

## 👨‍💻 Developer

**Abhay Raut**

GitHub: [abhayraut2137](https://github.com/abhayraut2137)

---

### ShetiMitra – Making Agricultural Labour Management Easier.