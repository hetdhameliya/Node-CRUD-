# CRUD Backend Application

A simple backend-only CRUD application built with Node.js, Express, and MongoDB.

## 📁 Project Structure

```
curd/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection setup
│   ├── controllers/
│   │   └── itemController.js    # Controller functions for CRUD operations
│   ├── models/
│   │   └── Item.js              # Mongoose schema and model
│   └── routes/
│       └── itemRoutes.js        # API routes
├── .env                          # Environment variables (not in git)
├── .env.example                  # Example environment file
├── .gitignore                    # Git ignore file
├── package.json                  # Dependencies and scripts
└── server.js                     # Main application entry point
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your MongoDB Atlas connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### 3. Run the Application

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start at `http://localhost:5000`

## 📚 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### 1. Create Item
- **Method:** POST
- **Endpoint:** `/api/create`
- **Request Body:**
```json
{
  "name": "Test Item",
  "description": "This is a test item",
  "status": "active"
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "Item created successfully",
  "data": {
    "_id": "657abc123def456789012345",
    "name": "Test Item",
    "description": "This is a test item",
    "status": "active",
    "createdAt": "2025-12-16T10:30:00.000Z",
    "updatedAt": "2025-12-16T10:30:00.000Z"
  }
}
```

### 2. Get All Items
- **Method:** GET
- **Endpoint:** `/api/get`
- **Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "657abc123def456789012345",
      "name": "Test Item",
      "description": "This is a test item",
      "status": "active",
      "createdAt": "2025-12-16T10:30:00.000Z",
      "updatedAt": "2025-12-16T10:30:00.000Z"
    },
    {
      "_id": "657abc123def456789012346",
      "name": "Another Item",
      "description": "Another test item",
      "status": "inactive",
      "createdAt": "2025-12-16T10:31:00.000Z",
      "updatedAt": "2025-12-16T10:31:00.000Z"
    }
  ]
}
```

### 3. Update Item
- **Method:** PUT
- **Endpoint:** `/api/update/:id`
- **URL Parameter:** `id` (MongoDB ObjectId)
- **Request Body:**
```json
{
  "name": "Updated Item Name",
  "description": "Updated description",
  "status": "pending"
}
```
- **Response (200):**
```json
{
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "_id": "657abc123def456789012345",
    "name": "Updated Item Name",
    "description": "Updated description",
    "status": "pending",
    "createdAt": "2025-12-16T10:30:00.000Z",
    "updatedAt": "2025-12-16T10:35:00.000Z"
  }
}
```

### 4. Delete Item
- **Method:** DELETE
- **Endpoint:** `/api/delete/:id`
- **URL Parameter:** `id` (MongoDB ObjectId)
- **Response (200):**
```json
{
  "success": true,
  "message": "Item deleted successfully",
  "data": {}
}
```

## 📊 Schema Definition

### Item Model
```javascript
{
  name: String (required),
  description: String (required),
  status: String (required, enum: ['active', 'inactive', 'pending']),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## 🧪 Testing with cURL

### Create an Item
```bash
curl -X POST http://localhost:5000/api/create \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"This is a test","status":"active"}'
```

### Get All Items
```bash
curl http://localhost:5000/api/get
```

### Update an Item
```bash
curl -X PUT http://localhost:5000/api/update/YOUR_ITEM_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","description":"Updated description","status":"inactive"}'
```

### Delete an Item
```bash
curl -X DELETE http://localhost:5000/api/delete/YOUR_ITEM_ID
```

## 🧪 Testing with Postman

1. Open Postman
2. Import the following collection or create requests manually:
   - **POST** `http://localhost:5000/api/create`
   - **GET** `http://localhost:5000/api/get`
   - **PUT** `http://localhost:5000/api/update/:id`
   - **DELETE** `http://localhost:5000/api/delete/:id`
3. Set headers: `Content-Type: application/json`
4. Add request body for POST and PUT requests

## 🛡️ Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

Common HTTP status codes:
- **200** - Success
- **201** - Created
- **400** - Bad Request (validation error)
- **404** - Not Found
- **500** - Server Error

## 🔧 Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

## 📝 Best Practices Implemented

✅ Environment variables for sensitive data  
✅ Proper folder structure with separation of concerns  
✅ Error handling for all endpoints  
✅ Input validation  
✅ Consistent JSON response format  
✅ Timestamps for data tracking  
✅ CORS enabled for frontend integration  

## 🔜 Future Enhancements

- Add authentication and authorization
- Implement pagination for GET endpoint
- Add filtering and search capabilities
- Add rate limiting
- Add API documentation with Swagger
- Add unit and integration tests
- Add logging with Winston or Morgan

## 📄 License

ISC
