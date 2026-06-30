# Notes API

A simple REST API built using Node.js, Express.js, MongoDB, and JWT Authentication.

## Features

- User Registration
- User Login
- JWT Authentication
- Create Note
- Get All Notes
- Get Single Note
- Update Note
- Delete Note

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/notes-api.git
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_SECRET_KEY
```

### Run Project

```bash
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Notes

| Method | Endpoint |
|---------|----------|
| GET | /api/notes |
| GET | /api/notes/:id |
| POST | /api/notes |
| PUT | /api/notes/:id |
| DELETE | /api/notes/:id |

## Folder Structure

```
notes-api
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── .env
├── .gitignore
├── README.md
├── package.json
└── server.js
```

## Author

Divyansh Purohit