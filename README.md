# Task Manager API

A simple REST API built with Node.js, Express, and MongoDB. Has JWT authentication, role-based access (user/admin), and full CRUD for tasks. Includes a basic React frontend.

---

## Tech Used

- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- bcryptjs for password hashing
- React.js (frontend)

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/task-manager-api.git
cd task-manager-api
```

### 2. Setup backend

```bash
cd backend
npm install
```

Create a `.env` file in the `/backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=anyrandomsecretkey
CLIENT_URL=http://localhost:3000
```

Then run:

```bash
npm run dev
```

### 3. Setup frontend

```bash
cd frontend
npm install
npm start
```

---

## Roles

- **user** — can only see and manage their own tasks
- **admin** — can see and manage all tasks
---

## API Documentation

https://documenter.getpostman.com/view/38451635/2sBXigLstN

---

## Scalability Notes

The current structure is modular — auth and tasks are separate modules with 
their own routes, controllers, and models. This makes it straightforward to 
scale when needed.

**Horizontal Scaling**
Since authentication is stateless (JWT, no sessions), multiple instances of 
the API can run behind a load balancer like Nginx without any shared state issues.

**Caching**
Redis can be added to cache frequently read data like task lists and user profiles. 
This reduces database load significantly for high traffic scenarios. Cache gets 
invalidated on any write operation.

**Microservices**
The auth module and tasks module can be split into independent services if the 
app grows. Each already has clear boundaries — they only communicate through 
the user ID attached by the auth middleware.

**Database**
MongoDB supports horizontal scaling through sharding. Indexes on the `user` 
field in tasks and `email` in users would be the first step before that.

**What I'd add next**
- Rate limiting (express-rate-limit) to prevent abuse
- A logging library like Morgan for request logs
- Docker + docker-compose so the whole stack spins up in one command
