# API Integration Guide for Frontend Developers

> A comprehensive guide for frontend developers to integrate with the CRUD Backend API

## 📋 Table of Contents
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Error Handling](#error-handling)
- [Quick Reference](#quick-reference)

---

## 🚀 Getting Started

### Base URL
```
https://node-crud-8ldd.onrender.com/api
```

### Required Headers
All POST and PUT requests must include:
```
Content-Type: application/json
```

### Important Notes
- All requests should be made to the base URL followed by the endpoint
- This is a production API hosted on Render
- Ensure proper error handling in your implementation
- The API returns JSON responses for all endpoints

---

## 📚 API Endpoints

### 1. Create Item (POST)

**Endpoint:** `/api/create`  
**Method:** `POST`  
**Full URL:** `https://node-crud-8ldd.onrender.com/api/create`

#### Request Body
```json
{
  "name": "Test Item",
  "description": "This is a test item",
  "status": "active"
}
```

#### Field Validations
- `name` - **Required**, String
- `description` - **Required**, String
- `status` - **Required**, String (must be: "active", "inactive", or "pending")

#### Success Response (201)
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

#### Error Response (400)
```json
{
  "success": false,
  "message": "Validation error",
  "error": "Name is required"
}
```

---

### 2. Get All Items (GET)

**Endpoint:** `/api/get`  
**Method:** `GET`  
**Full URL:** `https://node-crud-8ldd.onrender.com/api/get`

#### Request
No body required

#### Success Response (200)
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

#### Empty Response (200)
```json
{
  "success": true,
  "count": 0,
  "data": []
}
```

---

### 3. Update Item (PUT)

**Endpoint:** `/api/update/:id`  
**Method:** `PUT`  
**Full URL:** `https://node-crud-8ldd.onrender.com/api/update/657abc123def456789012345`

#### URL Parameters
- `id` - MongoDB ObjectId (24 character hex string)

#### Request Body
```json
{
  "name": "Updated Item Name",
  "description": "Updated description",
  "status": "pending"
}
```

#### Field Validations
- All fields are optional, but at least one should be provided
- `status` must be: "active", "inactive", or "pending"

#### Success Response (200)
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

#### Error Response (404)
```json
{
  "success": false,
  "message": "Item not found"
}
```

---

### 4. Delete Item (DELETE)

**Endpoint:** `/api/delete/:id`  
**Method:** `DELETE`  
**Full URL:** `https://node-crud-8ldd.onrender.com/api/delete/657abc123def456789012345`

#### URL Parameters
- `id` - MongoDB ObjectId (24 character hex string)

#### Request
No body required

#### Success Response (200)
```json
{
  "success": true,
  "message": "Item deleted successfully",
  "data": {}
}
```

#### Error Response (404)
```json
{
  "success": false,
  "message": "Item not found"
}
```

---

## 🛡️ Error Handling

### Error Response Format

All error responses follow this structure:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

### Best Practices
- Always check the `success` field in the response
- Handle HTTP status codes appropriately
- Implement try-catch blocks for network errors
- Display user-friendly error messages
- Log errors for debugging purposes

### Common HTTP Status Codes

| Status Code | Meaning | Common Causes |
|-------------|---------|---------------|
| 200 | Success | Request completed successfully |
| 201 | Created | Item created successfully |
| 400 | Bad Request | Missing required fields, invalid data |
| 404 | Not Found | Item with given ID doesn't exist |
| 500 | Server Error | Database connection issue, server crash |

---

## 🔄 Quick Reference

### All Endpoints Summary

| Method | Endpoint | Purpose | Body Required |
|--------|----------|---------|---------------|
| POST | `/api/create` | Create new item | ✅ Yes |
| GET | `/api/get` | Get all items | ❌ No |
| PUT | `/api/update/:id` | Update item | ✅ Yes |
| DELETE | `/api/delete/:id` | Delete item | ❌ No |

### Status Values
- `active` - Item is currently active
- `inactive` - Item is inactive
- `pending` - Item is pending approval/processing

---

## 🎓 Integration Guidelines

### Request Guidelines
1. **Use HTTPS**: Always use the secure HTTPS protocol
2. **Set Headers**: Include `Content-Type: application/json` for POST and PUT requests
3. **Send JSON**: Request body must be valid JSON format
4. **URL Parameters**: For update/delete, include the item ID in the URL path
5. **Validate Data**: Ensure all required fields are included before sending

### Response Guidelines
1. **Check Success Field**: All responses include a `success` boolean
2. **Handle Status Codes**: Implement proper handling for 200, 201, 400, 404, 500
3. **Parse JSON**: All responses are in JSON format
4. **Store Item IDs**: Save the `_id` from responses for future operations
5. **Display Messages**: Use the `message` field for user feedback

### Best Practices
1. **Error Handling**: Always implement try-catch or error handling
2. **Loading States**: Show loading indicators during API calls
3. **User Feedback**: Display success/error messages to users
4. **Validation**: Validate data on the frontend before sending
5. **Testing**: Test all endpoints thoroughly before deployment

---

## 🐛 Common Issues & Solutions

### Issue 1: CORS Error
**Error:** "Access to fetch has been blocked by CORS policy"  
**Solution:** Backend has CORS enabled. Ensure your request includes proper headers.

### Issue 2: Network Error
**Error:** "Failed to fetch" or "Network request failed"  
**Solution:** 
- Verify the URL: `https://node-crud-8ldd.onrender.com/api`
- Check your internet connection
- Ensure the API server is accessible

### Issue 3: 404 Not Found
**Error:** "Item not found"  
**Solution:** 
- Verify the item ID is correct (24 character MongoDB ObjectId)
- Ensure the item hasn't been deleted
- Check the endpoint URL is correct

### Issue 4: 400 Bad Request
**Error:** "Validation error"  
**Solution:** 
- Include all required fields: name, description, status
- Verify status is: 'active', 'inactive', or 'pending'
- Ensure Content-Type header is set to application/json
- Check JSON syntax is valid

### Issue 5: 500 Server Error
**Error:** "Internal server error"  
**Solution:**
- This is a backend issue
- Check if database is connected
- Retry the request after a moment
- Contact backend support if persists

---

## 📞 Debugging & Support

### Debugging Steps
1. **Check Network Tab**: Use browser DevTools Network tab to inspect requests/responses
2. **Verify Request Format**: Ensure JSON is properly formatted
3. **Check Headers**: Confirm Content-Type header is included
4. **Validate Data**: Ensure all required fields are present
5. **Test Endpoints**: Test with tools like Postman or cURL first

### Testing Tools
- **Postman**: For testing API endpoints
- **cURL**: For command-line testing
- **Browser DevTools**: For debugging frontend requests
- **Thunder Client**: VS Code extension for API testing

---

## 📝 Integration Checklist

### Before Starting
- [ ] Understand all 4 API endpoints (Create, Read, Update, Delete)
- [ ] Know the required fields for each request
- [ ] Understand the response format
- [ ] Have the base URL: `https://node-crud-8ldd.onrender.com/api`

### During Implementation
- [ ] Set correct HTTP method for each operation
- [ ] Include Content-Type header for POST/PUT
- [ ] Send data as valid JSON
- [ ] Use correct endpoint paths
- [ ] Include item ID in URL for update/delete

### Testing
- [ ] Test create operation with all required fields
- [ ] Test get operation to retrieve all items
- [ ] Test update operation with valid item ID
- [ ] Test delete operation with valid item ID
- [ ] Test error scenarios (missing fields, invalid ID)

### Production Ready
- [ ] Error handling is implemented
- [ ] Loading states are added
- [ ] User feedback messages are shown
- [ ] Form validation is implemented
- [ ] All endpoints tested and working

---

**Happy Coding! 🚀**
