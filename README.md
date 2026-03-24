# Food Ordering Web Application - Backend

A comprehensive role-based food ordering web application backend built with NestJS, GraphQL, and Prisma. This application implements role-based access control (RBAC) with country-based restrictions (Re-BAC) for users, managers, and admins.

## Features

### Role-Based Access Control
- **Admin**: Full access to all features including user management, restaurant management, order management, and payment methods
- **Manager**: Can manage restaurants and menu items within their assigned country only
- **Member**: Can view restaurants, create orders, manage their own orders and payment methods

### Country-Based Access (Re-BAC)
- Users can only access restaurants and place orders within their assigned country
- Managers can only manage restaurants in their own country
- Supports India and America regions

### Core Features
- ✅ User authentication and authorization
- ✅ Restaurant and menu item management
- ✅ Order creation and management
- ✅ Payment method management
- ✅ Role and country-based access control
- ✅ GraphQL API with comprehensive resolvers

## Tech Stack

- **Backend**: NestJS
- **API**: GraphQL (Apollo Server)
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Security**: bcryptjs for password hashing

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd food-ordering-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Generate Prisma client:
```bash
npx prisma generate
```

5. Run database migrations:
```bash
npx prisma migrate dev --name init
```

6. Seed the database with sample data:
```bash
npx ts-node prisma/seed.ts
```

## Running the Application

Start the development server:
```bash
npm run start:dev
```

The application will be available at:
- GraphQL Playground: http://localhost:3000/graphql
- API Endpoint: http://localhost:3000/graphql

## Test Users

The database is seeded with the following test users:

### Admin
- **Email**: admin@foodapp.com
- **Password**: admin123
- **Role**: ADMIN
- **Country**: INDIA

### Managers
- **India Manager**: manager.india@foodapp.com / manager123
- **America Manager**: manager.america@foodapp.com / manager123

### Members
- **India Member**: member.india@foodapp.com / member123
- **America Member**: member.america@foodapp.com / member123

## API Usage Examples

### Authentication

**Register a new user:**
```graphql
mutation {
  register(input: {
    email: "test@example.com"
    password: "password123"
    name: "Test User"
    role: "MEMBER"
    country: "INDIA"
  }) {
    access_token
    user {
      id
      email
      name
      role
      country
    }
  }
}
```

**Login:**
```graphql
mutation {
  login(input: {
    email: "member.india@foodapp.com"
    password: "member123"
  }) {
    access_token
    user {
      id
      email
      name
      role
      country
    }
  }
}
```

### Restaurants

**View all restaurants (filtered by user's country):**
```graphql
query {
  restaurants {
    id
    name
    description
    address
    country
    menuItems {
      id
      name
      price
      category
    }
  }
}
```

**Create a restaurant (Admin/Manager only):**
```graphql
mutation {
  createRestaurant(input: {
    name: "New Restaurant"
    description: "Amazing food"
    address: "123 Main St"
    country: "INDIA"
  }) {
    id
    name
    country
  }
}
```

### Orders

**Create an order:**
```graphql
mutation {
  createOrder(input: {
    restaurantId: "restaurant_id_here"
    deliveryAddress: "123 Delivery Address"
  }) {
    id
    orderNumber
    status
    totalAmount
  }
}
```

**View your orders:**
```graphql
query {
  orders {
    id
    orderNumber
    status
    totalAmount
    restaurant {
      name
    }
    items {
      quantity
      price
      menuItem {
        name
      }
    }
  }
}
```

### Payment Methods

**Add payment method:**
```graphql
mutation {
  createPaymentMethod(input: {
    type: "credit_card"
    provider: "visa"
    lastFour: "1234"
    expiryDate: "12/25"
    isDefault: true
  }) {
    id
    type
    provider
    lastFour
    isDefault
  }
}
```

## Role-Based Permissions

| Feature | Admin | Manager | Member |
|---------|-------|---------|--------|
| View restaurants & menu items | ✅ | ✅ | ✅ |
| Create restaurants | ✅ | ✅ (own country) | ❌ |
| Manage menu items | ✅ | ✅ (own country) | ❌ |
| Create orders | ✅ | ✅ | ✅ |
| View all orders | ✅ | ✅ (own country) | ✅ (own only) |
| Cancel orders | ✅ | ✅ | ✅ (own only) |
| Manage payment methods | ✅ | ✅ | ✅ (own only) |
| Process payments | ✅ | ✅ | ❌ |
| User management | ✅ | ❌ | ❌ |

## Country-Based Access Control

- Users can only see restaurants from their assigned country
- Orders can only be placed with restaurants in the user's country
- Managers can only manage restaurants in their assigned country
- All operations respect country boundaries

## Project Structure

```
src/
├── auth/                 # Authentication module
├── common/              # Common utilities (guards, decorators, filters)
├── order/               # Order management module
├── payment/             # Payment management module
├── prisma/              # Prisma service
├── restaurant/          # Restaurant management module
├── user/                # User management module
├── app.module.ts        # Main application module
└── main.ts              # Application entry point
```

## Development

### Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run build` - Build the application
- `npm run test` - Run tests
- `npm run lint` - Run linting

### Database Operations

- `npx prisma studio` - Open Prisma Studio to view database
- `npx prisma migrate dev` - Create and apply new migrations
- `npx prisma generate` - Generate Prisma client
- `npx ts-node prisma/seed.ts` - Seed database with sample data

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based authorization
- Country-based access control
- Input validation and sanitization
- GraphQL security best practices

## Deployment

### Environment Variables

Make sure to set these environment variables in production:

```env
DATABASE_URL="your_database_url"
JWT_SECRET="your_secure_jwt_secret"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV=production
```

### Build and Deploy

```bash
# Build the application
npm run build

# Start in production mode
npm run start:prod
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
