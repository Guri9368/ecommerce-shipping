# 🚚 E-Commerce Shipping Charge Estimator

A backend service to calculate shipping charges in a B2B e-commerce marketplace for Kirana stores.

This project simulates how sellers drop products at the nearest warehouse, and how shipping cost is calculated based on:

- Distance
- Transport mode
- Product weight
- Delivery speed (Standard / Express)

---

## 📌 Tech Stack

- Node.js
- TypeScript
- Express.js
- MongoDB Atlas
- Mongoose
- Jest (Unit Testing)

---

## 🏗 Architecture

The project follows a clean layered architecture:


controllers → services → repositories → models
↓
utils
↓
middlewares


### Layers Explained:

- **Controllers** → Handle HTTP requests & responses
- **Services** → Business logic (distance, pricing)
- **Repositories** → Database interaction
- **Models** → Mongoose schemas
- **Utils** → Haversine formula, transport logic, caching
- **Middlewares** → Error handling

This structure keeps the code modular, scalable, and testable.

---

## 📦 Features

### ✅ 1. Find Nearest Warehouse
Finds the closest warehouse to a seller using the Haversine formula.

### ✅ 2. Calculate Shipping Charge
Shipping cost depends on:

| Transport Mode | Distance | Rate (Rs per km per kg) |
|---------------|----------|--------------------------|
| Mini Van      | 0–100 km | 3 Rs                     |
| Truck         | 100+ km  | 2 Rs                     |
| Aeroplane     | 500+ km  | 1 Rs                     |

### ✅ 3. Delivery Speed Pricing

- **Standard** → Rs 10 base courier charge
- **Express** → Rs 10 base + Rs 1.2 per kg extra

### ✅ 4. Combined Shipping API
Automatically:
- Finds nearest warehouse
- Calculates shipping
- Returns full response

### ✅ 5. Input Validation
- ObjectId validation
- Delivery speed validation
- Required parameter validation

### ✅ 6. Structured Error Handling
- 400 → Bad request
- 404 → Resource not found
- 500 → Server error

### ✅ 7. In-Memory Caching
Nearest warehouse is cached for faster repeated calls.

### ✅ 8. Unit Testing
Basic test cases included for core utility logic.

---

## 🌐 API Endpoints

---

### 🔹 1. Get Nearest Warehouse

**GET**


/api/v1/warehouse/nearest?sellerId=<SELLER_ID>


**Response**

```json
{
  "warehouseId": "abc123",
  "warehouseLocation": {
    "lat": 12.99999,
    "lng": 77.923273
  }
}
🔹 2. Get Shipping Charge

GET

/api/v1/shipping-charge?warehouseId=<ID>&customerId=<ID>&productId=<ID>&deliverySpeed=standard

Response

{
  "shippingCharge": 264.45
}
🔹 3. Calculate Shipping (Combined)

POST

/api/v1/shipping-charge/calculate

Body

{
  "sellerId": "SELLER_ID",
  "customerId": "CUSTOMER_ID",
  "productId": "PRODUCT_ID",
  "deliverySpeed": "express"
}

Response

{
  "shippingCharge": 265.05,
  "nearestWarehouse": {
    "warehouseId": "abc123",
    "warehouseLocation": {
      "lat": 12.99999,
      "lng": 77.923273
    }
  }
}
⚙️ Setup Instructions
1️⃣ Clone Repository
git clone <your-repo-link>
cd ecommerce-shipping
2️⃣ Install Dependencies
npm install
3️⃣ Create .env File
PORT=5000
MONGO_URI=your_mongodb_connection_string
4️⃣ Run Development Server
npm run dev

Server will run on:

http://localhost:5000
🧪 Run Tests
npm test
🧠 Assumptions Made

Distance calculated using Haversine formula

Transport mode selected automatically based on distance

Base courier charge applied to all deliveries

Express charge calculated per kg

Caching implemented in-memory (can be extended to Redis)

🚀 Future Improvements

Redis caching

Swagger API documentation

Docker containerization

Integration testing

Logging system (Winston)

👨‍💻 Author

Gurmeet Singh Rathour
Backend Developer | MERN Stack | System Design Enthusiast