# Simple Todo Backend API

A production-ready RESTful API for a Simple Todo Application built with Node.js, Express.js, and MongoDB following MVC architecture.

## Features

- ✅ RESTful API design
- ✅ MongoDB database with Mongoose ODM
- ✅ MVC architecture with separation of concerns
- ✅ Comprehensive error handling
- ✅ CORS enabled for Flutter frontend
- ✅ Environment variable configuration
- ✅ Clean and scalable folder structure

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Environment Variables**: dotenv

## Folder Structure

```
simple-todo-backend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── controllers/
│   └── todoController.js     # Business logic for Todo operations
├── middleware/
│   └── errorMiddleware.js    # Error handling middleware
├── models/
│   └── Todo.js              # Todo Mongoose schema and model
├── routes/
│   └── todoRoutes.js        # API route definitions
├── .env                     # Environment variables (not in git)
├── .env.example             # Example environment variables
├── package.json             # Project dependencies
└── server.js               # Application entry point
```

## Installation

1. **Clone the repository**
   ```bash
   cd simple-todo-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update the `MONGO_URI` with your MongoDB connection string

4. **Start the server**
   
   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

## Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/simple-todo
```

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/simple-todo
```

## API Endpoints

Base URL: `http://localhost:5000`

### Todo Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Toggle todo completion |
| DELETE | `/api/todos/:id` | Delete a todo |

### API Response Format

All responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "data": {...},
  "count": 10
}
```

**Error Response:**
```json
{
  "message": "Error message",
  "stack": "Stack trace (only in development)"
}
```

## API Usage Examples

### 1. Get All Todos
```bash
GET http://localhost:5000/api/todos
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Learn Flutter",
      "completed": false,
      "createdAt": "2026-02-24T10:00:00.000Z",
      "updatedAt": "2026-02-24T10:00:00.000Z"
    }
  ]
}
```

### 2. Create a New Todo
```bash
POST http://localhost:5000/api/todos
Content-Type: application/json

{
  "title": "Build a Todo App"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Build a Todo App",
    "completed": false,
    "createdAt": "2026-02-24T10:00:00.000Z",
    "updatedAt": "2026-02-24T10:00:00.000Z"
  }
}
```

### 3. Toggle Todo Completion
```bash
PUT http://localhost:5000/api/todos/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Build a Todo App",
    "completed": true,
    "createdAt": "2026-02-24T10:00:00.000Z",
    "updatedAt": "2026-02-24T10:30:00.000Z"
  }
}
```

### 4. Delete a Todo
```bash
DELETE http://localhost:5000/api/todos/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

## Todo Schema

Each todo document contains:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| title | String | Yes | - | Todo title/description |
| completed | Boolean | No | false | Completion status |
| createdAt | Date | Auto | - | Creation timestamp |
| updatedAt | Date | Auto | - | Last update timestamp |

## Error Handling

The API implements comprehensive error handling:

- **400 Bad Request**: Invalid input data
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server errors

Example error response:
```json
{
  "message": "Todo not found",
  "stack": "..." // Only in development mode
}
```

## CORS Configuration

CORS is enabled for all origins by default. For production, configure specific origins in [server.js](server.js):

```javascript
app.use(cors({
  origin: 'https://yourfrontend.com',
  credentials: true
}));
```

## Best Practices Implemented

- ✅ Async/await error handling with try-catch
- ✅ Input validation
- ✅ Proper HTTP status codes
- ✅ Consistent API response format
- ✅ Environment-based configuration
- ✅ Separation of concerns (MVC pattern)
- ✅ Clean code with JSDoc comments
- ✅ Mongoose schema with timestamps
- ✅ Global error handling middleware

## Development

Run in development mode with auto-reload:
```bash
npm run dev
```

## Testing

Test the API using:
- **Postman**: Import the endpoints and test
- **Thunder Client**: VS Code extension
- **curl**: Command line tool

Example curl command:
```bash
curl -X GET http://localhost:5000/api/todos
```

## License

ISC

## Author

Simple Todo Backend Team
