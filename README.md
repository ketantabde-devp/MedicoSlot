# MedicoSlot – Clinic Appointment Management System

## 1. Project Overview

MedicoSlot is a MERN-based Clinic Appointment Management System designed to help small clinics manage patient appointments digitally instead of maintaining manual records.

## 2. Technologies Used

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – Runtime environment
- Mongoose – MongoDB object modelling
- CSS – User interface styling

## 3. Main Features

- Dashboard showing appointment statistics.
- Book new appointments.
- View appointment records.
- Search appointments by patient name.
- Edit appointment details.
- Delete appointments.
- Update appointment status.
- Form validation and error handling.

## 4. Project Structure

```text
MedicoSlot/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .env
│   └── package.json
│
└── README.md
```

## 5. Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/appointments | Create appointment |
| GET | /api/appointments | Get all appointments |
| GET | /api/appointments/:id | Get appointment by ID |
| PUT | /api/appointments/:id | Update appointment |
| DELETE | /api/appointments/:id | Delete appointment |

## 6. Environment Configuration

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=your_backend_api_url
```

Never upload actual passwords or secret connection strings to GitHub.

## 7. How to Run the Project

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

## 8. Code0 Development Activities

| Activity | Code0 Assistance | Independent Verification |
|---|---|---|
| 1. Project setup | Generated MERN project scaffold | Inspected project folders and files |
| 2. Database integration | Assisted with MongoDB connection and appointment model | Connected successfully to MongoDB Atlas |
| 3. Backend APIs | Generated appointment CRUD routes | Tested GET appointments endpoint |
| 4. Frontend development | Assisted with React dashboard and appointment forms | Opened the React application in the browser |
| 5. API integration | Assisted with frontend and backend integration | Further end-to-end testing is pending |

## 9. Testing Status

- MongoDB Atlas connection: Verified.
- Backend server startup: Verified.
- GET appointments API: Verified.
- React frontend loading: Verified.
- Complete frontend-to-backend appointment workflow: Pending further testing.

## 10. Future Improvements

- User authentication and authorization.
- Doctor management.
- Appointment reminders.
- Improved patient record management.

## 11. Conclusion

MedicoSlot aims to simplify clinic appointment management by replacing manual appointment records with a digital system.
