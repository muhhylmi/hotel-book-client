# Hotel Booking Application

A comprehensive hotel booking system built with React, GraphQL, and Xendit payment integration.

## Features

- 🏨 **Hotel Management**: Browse and search hotels by city
- 🏠 **Room Booking**: Book rooms with date selection and guest count
- 🔐 **Authentication**: User registration and login with JWT
- 💳 **Payment Integration**: Xendit payment gateway with invoice creation
- 📱 **Responsive Design**: Works on all devices
- 🔄 **Real-time Updates**: Booking status updates via webhooks

## Tech Stack

### Frontend
- React 18 with TypeScript
- Apollo Client for GraphQL
- Tailwind CSS for styling
- React Router for navigation
- Lucide React for icons

### Backend
- Node.js with Hono framework
- GraphQL with GraphQL Yoga
- Prisma ORM with PostgreSQL
- JWT authentication
- Xendit payment integration

## Setup Instructions

### 1. Database Setup

Create a PostgreSQL database and update the connection string in `backend/.env`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/hotel_booking"
JWT_SECRET="your-jwt-secret-key"
XENDIT_SECRET_KEY="your-xendit-secret-key"
XENDIT_WEBHOOK_TOKEN="your-xendit-webhook-token"
FRONTEND_URL="http://localhost:5173"
PORT=4000
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run migrate
npm run generate
npm run dev
```

### 3. Frontend Setup

```bash
npm install
npm run dev
```

### 4. Create Sample Data

You can create sample hotels and rooms using the GraphQL playground at `http://localhost:4000/graphql`.

Example mutations:

```graphql
# Create Hotel (Admin only)
mutation {
  createHotel(
    name: "Grand Hotel Jakarta"
    description: "Luxury hotel in the heart of Jakarta"
    address: "Jl. MH Thamrin No. 1"
    city: "Jakarta"
    country: "Indonesia"
    imageUrl: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg"
  ) {
    id
    name
  }
}

# Create Room (Admin only)
mutation {
  createRoom(
    hotelId: "your-hotel-id"
    name: "Deluxe King Room"
    description: "Spacious room with king bed and city view"
    type: "deluxe"
    price: 1500000
    capacity: 2
    amenities: ["wifi", "breakfast", "minibar", "parking"]
  ) {
    id
    name
  }
}
```

## API Endpoints

### GraphQL Queries
- `hotels(city: String)`: Get all hotels, optionally filtered by city
- `hotel(id: ID!)`: Get hotel details with rooms
- `myBookings`: Get current user's bookings
- `me`: Get current user info

### GraphQL Mutations
- `register(email: String!, password: String!, name: String!)`: User registration
- `login(email: String!, password: String!)`: User login
- `createBooking(roomId: ID!, checkIn: String!, checkOut: String!, guests: Int!)`: Create booking
- `cancelBooking(id: ID!)`: Cancel booking
- `createHotel(...)`: Create hotel (Admin only)
- `createRoom(...)`: Create room (Admin only)

### Webhook Endpoints
- `POST /webhook/xendit`: Xendit payment webhook

## Xendit Integration

The application integrates with Xendit for payment processing:

1. When a booking is created, a Xendit invoice is generated
2. User is redirected to Xendit payment page
3. Payment status is updated via webhook
4. Booking status changes from PENDING to CONFIRMED upon successful payment

## Deployment

### Backend
1. Deploy to your preferred platform (Heroku, Railway, etc.)
2. Set up environment variables
3. Run database migrations

### Frontend
1. Update Apollo Client endpoint in `src/lib/apollo.ts`
2. Build and deploy to Vercel, Netlify, or similar

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License