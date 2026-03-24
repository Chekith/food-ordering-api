# 🍽 Food Ordering API - Testing Guide

## 🚀 Quick Start

**Application is running on:** `http://localhost:3000`

**Database:** SQLite with seeded data (restaurants, users, menu items)

---

## 🔐 Authentication Commands

### **Test Users Available:**
- **Admin:** `admin@foodapp.com / admin123`
- **India Manager:** `manager.india@foodapp.com / manager123`
- **America Manager:** `manager.america@foodapp.com / manager123`
- **India Member:** `member.india@foodapp.com / member123`
- **America Member:** `member.america@foodapp.com / member123`
- **Your Test User:** `test@example.com / password123` (MEMBER, INDIA)

### **Register New User:**
```cmd
curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d "{\"email\":\"newuser@example.com\",\"password\":\"password123\",\"name\":\"New User\",\"role\":\"MEMBER\",\"country\":\"INDIA\"}"
```

### **Login:**
```cmd
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@foodapp.com\",\"password\":\"admin123\"}"
```

### **Get Profile:**
```cmd
curl -X GET http://localhost:3000/auth/profile -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🏪 Restaurant Management

### **View All Restaurants:**
```cmd
curl http://localhost:3000/restaurants
```

### **Create Restaurant (Admin/Manager only):**
```cmd
curl -X POST http://localhost:3000/restaurants -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"name\":\"New Restaurant\",\"description\":\"Amazing food\",\"address\":\"123 Test Street\",\"country\":\"INDIA\"}"
```

### **Update Restaurant:**
```cmd
curl -X PUT http://localhost:3000/restaurants/RESTAURANT_ID -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"name\":\"Updated Restaurant\",\"description\":\"Updated description\"}"
```

### **Delete Restaurant (Admin only):**
```cmd
curl -X DELETE http://localhost:3000/restaurants/RESTAURANT_ID -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📦 Order Management

### **View Your Orders:**
```cmd
curl -X GET http://localhost:3000/orders -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### **Create Order:**
```cmd
curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"restaurantId\":\"RESTAURANT_ID\",\"deliveryAddress\":\"123 Delivery Address\"}"
```

### **Update Order Status (Admin/Manager only):**
```cmd
curl -X PUT http://localhost:3000/orders/ORDER_ID/status -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"status\":\"PREPARING\"}"
```

### **Cancel Order:**
```cmd
curl -X PUT http://localhost:3000/orders/ORDER_ID/cancel -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### **Add Item to Order:**
```cmd
curl -X POST http://localhost:3000/orders/ORDER_ID/items -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"menuItemId\":\"MENU_ITEM_ID\",\"quantity\":2}"
```

---

## 💳 Payment Management

### **View Payment Methods:**
```cmd
curl -X GET http://localhost:3000/payment-methods -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### **Add Payment Method:**
```cmd
curl -X POST http://localhost:3000/payment-methods -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"type\":\"credit_card\",\"provider\":\"visa\",\"lastFour\":\"1234\",\"expiryDate\":\"12/25\",\"isDefault\":true}"
```

### **Update Payment Method:**
```cmd
curl -X PUT http://localhost:3000/payment-methods/PAYMENT_METHOD_ID -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"lastFour\":\"5678\",\"expiryDate\":\"11/26\"}"
```

### **Delete Payment Method:**
```cmd
curl -X DELETE http://localhost:3000/payment-methods/PAYMENT_METHOD_ID -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### **Process Payment (Admin/Manager only):**
```cmd
curl -X POST http://localhost:3000/payments/process -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_JWT_TOKEN" -d "{\"orderId\":\"ORDER_ID\",\"paymentMethodId\":\"PAYMENT_METHOD_ID\"}"
```

### **View Payments for Order:**
```cmd
curl -X GET http://localhost:3000/payments/order/ORDER_ID -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🌍 Access Control Testing Scenarios

### **Scenario 1: Role-Based Access Control (RBAC)**

#### **✅ Test as MEMBER:**
```cmd
# Login as member
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"member.india@foodapp.com\",\"password\":\"member123\"}"

# Try to create restaurant (should fail - 403 Forbidden)
curl -X POST http://localhost:3000/restaurants -H "Content-Type: application/json" -H "Authorization: Bearer MEMBER_JWT_TOKEN" -d "{\"name\":\"Test\",\"description\":\"Test\",\"address\":\"Test\",\"country\":\"INDIA\"}"

# Can create order (should work - 200 OK)
curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" -H "Authorization: Bearer MEMBER_JWT_TOKEN" -d "{\"restaurantId\":\"cmn3hxno00005tw35bio1ci2i\",\"deliveryAddress\":\"Test Address\"}"
```

#### **✅ Test as MANAGER:**
```cmd
# Login as manager
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"manager.india@foodapp.com\",\"password\":\"manager123\"}"

# Can create restaurant (should work - 200 OK)
curl -X POST http://localhost:3000/restaurants -H "Content-Type: application/json" -H "Authorization: Bearer MANAGER_JWT_TOKEN" -d "{\"name\":\"Manager Restaurant\",\"description\":\"Test\",\"address\":\"Test\",\"country\":\"INDIA\"}"

# Can process payment (should work - 200 OK)
curl -X POST http://localhost:3000/payments/process -H "Content-Type: application/json" -H "Authorization: Bearer MANAGER_JWT_TOKEN" -d "{\"orderId\":\"ORDER_ID\",\"paymentMethodId\":\"PAYMENT_METHOD_ID\"}"
```

#### **✅ Test as ADMIN:**
```cmd
# Login as admin
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@foodapp.com\",\"password\":\"admin123\"}"

# Can do everything (should work - 200 OK)
curl -X POST http://localhost:3000/restaurants -H "Content-Type: application/json" -H "Authorization: Bearer ADMIN_JWT_TOKEN" -d "{\"name\":\"Admin Restaurant\",\"description\":\"Test\",\"address\":\"Test\",\"country\":\"INDIA\"}"

# Can delete restaurant (should work - 200 OK)
curl -X DELETE http://localhost:3000/restaurants/RESTAURANT_ID -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

### **Scenario 2: Country-Based Access Control (Re-BAC)**

#### **✅ Test India User:**
```cmd
# Login as India user
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"member.india@foodapp.com\",\"password\":\"member123\"}"

# Can view Indian restaurants (should work - 200 OK)
curl http://localhost:3000/restaurants

# Try to access American restaurant (should fail - 403 Forbidden)
curl http://localhost:3000/restaurants/cmn3hxnp30007tw35kf17ipt4
```

#### **✅ Test America User:**
```cmd
# Login as America user
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"member.america@foodapp.com\",\"password\":\"member123\"}"

# Can view American restaurants (should work - 200 OK)
curl http://localhost:3000/restaurants

# Try to access Indian restaurant (should fail - 403 Forbidden)
curl http://localhost:3000/restaurants/cmn3hxno00005tw35bio1ci2i
```

#### **✅ Test Admin User:**
```cmd
# Login as admin
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@foodapp.com\",\"password\":\"admin123\"}"

# Can access all restaurants regardless of country (should work - 200 OK)
curl http://localhost:3000/restaurants
curl http://localhost:3000/restaurants/cmn3hxno00005tw35bio1ci2i  # Indian
curl http://localhost:3000/restaurants/cmn3hxnp30007tw35kf17ipt4  # American
```

---

## 📊 Database Schema

### **Users:**
- **id:** Unique identifier
- **email:** Login email
- **role:** ADMIN | MANAGER | MEMBER
- **country:** INDIA | AMERICA

### **Restaurants:**
- **id:** Unique identifier
- **name:** Restaurant name
- **country:** INDIA | AMERICA
- **menuItems:** Associated menu items

### **Orders:**
- **id:** Unique identifier
- **orderNumber:** Auto-generated order number
- **status:** PENDING | PREPARING | READY | DELIVERED | CANCELLED
- **userId:** Order owner
- **restaurantId:** Restaurant reference

### **Payment Methods:**
- **id:** Unique identifier
- **type:** credit_card | debit_card | paypal | upi
- **userId:** Owner of payment method

---

## 🎯 Expected Response Codes

| Code | Meaning | Example Scenario |
|-------|----------|-----------------|
| 200 | Success | Valid request |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid JSON or missing fields |
| 401 | Unauthorized | Missing or invalid JWT token |
| 403 | Forbidden | Valid token but insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal server error |

---

## 🔧 Common Issues & Solutions

### **Issue:** `{"message":"Cannot POST /endpoint","error":"Not Found","statusCode":404}`
**Solution:** Check endpoint URL and HTTP method

### **Issue:** `{"message":"Unauthorized","statusCode":401}`
**Solution:** Add Authorization header with valid JWT token

### **Issue:** `{"message":"Forbidden resource","error":"Forbidden","statusCode":403}`
**Solution:** User role doesn't have permission for this action

### **Issue:** `{"message":"Unexpected token... is not valid JSON","error":"Bad Request","statusCode":400}`
**Solution:** Use Command Prompt (cmd.exe) instead of Git Bash for POST requests

---

## 🚀 Production Deployment

### **Environment Variables:**
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
```

### **Build & Run:**
```bash
npm run build
npm run start:prod
```

### **Database Migration:**
```bash
npx prisma migrate dev
npx prisma generate
npx prisma db seed
```

---

## 📱 API Endpoints Summary

| Method | Endpoint | Auth Required | Roles Allowed | Description |
|--------|-----------|---------------|----------------|-------------|
| POST | /auth/register | No | Any | Register new user |
| POST | /auth/login | No | Any | User login |
| GET | /auth/profile | Yes | Any | Get user profile |
| GET | /restaurants | No | Any | View restaurants (country-filtered) |
| POST | /restaurants | Yes | ADMIN, MANAGER | Create restaurant |
| GET | /restaurants/:id | No | Any | View specific restaurant |
| PUT | /restaurants/:id | Yes | ADMIN, MANAGER | Update restaurant |
| DELETE | /restaurants/:id | Yes | ADMIN | Delete restaurant |
| GET | /orders | Yes | Any | View user orders |
| POST | /orders | Yes | Any | Create order |
| GET | /orders/:id | Yes | Any | View specific order |
| PUT | /orders/:id/status | Yes | ADMIN, MANAGER | Update order status |
| PUT | /orders/:id/cancel | Yes | Any | Cancel order |
| POST | /orders/:id/items | Yes | Any | Add item to order |
| GET | /payment-methods | Yes | Any | View payment methods |
| POST | /payment-methods | Yes | Any | Add payment method |
| PUT | /payment-methods/:id | Yes | Any | Update payment method |
| DELETE | /payment-methods/:id | Yes | Any | Delete payment method |
| POST | /payments/process | Yes | ADMIN, MANAGER | Process payment |
| GET | /payments/order/:orderId | Yes | Any | View order payments |

---

**🎉 Your Food Ordering API is fully functional with complete RBAC and Re-BAC!**
