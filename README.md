# Employee Management System

A full-stack web application designed to manage employee information efficiently.

## Features

- View all employees
- Add new employees
- Edit employee details
- Delete employees
- Search employees by ID or name
- Dashboard displaying total employees

## Technologies Used

### Frontend
- React.js
- Vite
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## Project Structure

```text
EmployeeManagmentAPI/
├── config/
├── models/
├── routes/
├── employee-frontend/
├── app.js
├── package.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YashwithaVuradi/Employee-Management-System.git
cd Employee-Management-System
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/EmployeeManagementDB
```

### 4. Start the Backend

```bash
node app.js
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd employee-frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

http://localhost:5173

## Future Improvements

- User authentication
- Employee attendance management
- Department-wise filtering

## Author

Yashwitha Vuradi

GitHub: https://github.com/YashwithaVuradi
