# Inbox Application

A simple full-stack inbox messaging application built with React (TypeScript) and Spring Boot (Java).

## Features
- Create messages with subject and text
- View list of all messages
- View message details
- Delete messages
- Client-side and server-side validation
- Responsive design with Tailwind CSS

## Tech Stack

**Frontend:**
- React 19.2.0
- TypeScript (~5.9.3)
- React Router (v7.x)
- Axios (1.13.2)
- Tailwind CSS (4.1.18)
- Vite (7.2.4)

**Backend:**
- Java 17
- Spring Boot 3.5.9
- Spring Data MongoDB
- Maven

**Database:**
- MongoDB

## Prerequisites
- Node.js 18+
- Java 11+
- Maven 3.6+
- MongoDB 4.4+ (local or Atlas)

## Installation & Setup

### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on: http://localhost:8080

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: http://localhost:5173


### MongoDB Setup
Ensure MongoDB is running on localhost:27017 or update connection string in `backend/src/main/resources/application.properties`

**MongoDB Configuration**

For local MongoDB:
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/inbox_db
```

For MongoDB Atlas:
```properties
spring.data.mongodb.uri=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/inbox_db
```


## API Endpoints

- `GET /api/messages` - Get all messages
- `GET /api/messages/{id}` - Get message by ID
- `POST /api/messages` - Create new message
- `DELETE /api/messages/{id}` - Delete message

## Project Structure
```
inbox-application/
├── backend/          # Spring Boot application
└── frontend/         # React application
```

## Author
Usha Selvam
