# CarHub - Premium Car Agency Website

A modern, full-stack car dealership platform connecting agents and customers with real-time chat functionality.

## Features

### 🔐 Authentication
- Secure JWT-based authentication
- Separate login/registration for customers and agents
- Protected routes based on user roles
- Password hashing with bcryptjs

### 🚗 Car Management
- Browse available vehicles with filters
- Agent dashboard for car inventory management
- Detailed car listings with specifications
- Create, read, update, and delete car listings

### 💬 Real-time Chat
- Live messaging between agents and customers
- Socket.io integration for real-time communication
- Typing indicators
- Conversation history
- Car-specific conversations

### 🎨 Modern UI
- Responsive design with Tailwind CSS
- Professional gradient backgrounds
- Interactive components
- Lucide React icons
- Mobile-friendly interface

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Mongoose** - MongoDB ODM

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **Socket.io Client** - Real-time chat
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Project Structure

```
car-agency-backend/
├── src/
│   ├── models/        # Database schemas
│   ├── routes/        # API routes
│   ├── controllers/   # Route handlers
│   ├── middleware/    # Auth and other middleware
│   ├── utils/         # Helper functions
│   └── server.ts      # Main server file
├── package.json
└── tsconfig.json

car-agency-frontend/
├── src/
│   ├── components/    # Reusable components
│   ├── pages/         # Page components
│   ├── context/       # React context
│   ├── utils/         # Helper functions
│   ├── App.jsx        # Main app component
│   ├── main.jsx       # Entry point
│   └── index.css      # Global styles
├── index.html
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB running locally or connection string

### Backend Setup

1. Navigate to the backend directory:
```bash
cd car-agency-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB connection string and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/car-agency
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

5. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd car-agency-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Cars
- `GET /api/cars` - Get all available cars
- `GET /api/cars/:id` - Get car by ID
- `POST /api/cars` - Create car (agent only)
- `GET /api/cars/agent/my-cars` - Get agent's cars
- `PUT /api/cars/:id` - Update car (agent only)
- `DELETE /api/cars/:id` - Delete car (agent only)

### Chat
- `GET /api/chat/conversations` - Get user's conversations
- `POST /api/chat/conversations` - Create/get conversation
- `GET /api/chat/:conversationId/messages` - Get messages
- `POST /api/chat/messages` - Send message

## User Roles

### Customer
- Browse available cars
- Contact agents via chat
- View car details
- Message history

### Agent
- List and manage cars
- Access dashboard
- Chat with customers
- Edit/delete listings

## Database Models

### User
```typescript
{
  name: string
  email: string (unique)
  password: string (hashed)
  role: 'customer' | 'agent'
  phoneNumber?: string
  profileImage?: string
  createdAt: Date
}
```

### Car
```typescript
{
  make: string
  model: string
  year: number
  price: number
  color: string
  mileage: number
  fuelType: string
  transmission: string
  description?: string
  images?: string[]
  agentId: ObjectId (User)
  available: boolean
  createdAt: Date
}
```

### Conversation
```typescript
{
  customerId: ObjectId (User)
  agentId: ObjectId (User)
  carId?: ObjectId (Car)
  lastMessage?: string
  lastMessageTime?: Date
  active: boolean
  createdAt: Date
}
```

### Message
```typescript
{
  conversationId: ObjectId (Conversation)
  senderId: ObjectId (User)
  senderRole: 'customer' | 'agent'
  message: string
  timestamp: Date
  read: boolean
}
```

## Socket.io Events

### Emit Events
- `user_connected` - User connects to chat
- `join_conversation` - Join a conversation room
- `send_message` - Send a message
- `typing` - User is typing
- `stop_typing` - User stopped typing

### Listen Events
- `receive_message` - Receive new message
- `user_typing` - User is typing indicator
- `user_stop_typing` - User stopped typing indicator

## Features to Add (Future)

- [ ] Payment integration
- [ ] User profiles and reviews
- [ ] Advanced search and filters
- [ ] Image uploads for cars
- [ ] Video chat
- [ ] Notifications
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Admin dashboard
- [ ] Analytics and reports

## Development Tips

1. **MongoDB**: Make sure MongoDB is running before starting the backend
2. **CORS**: The frontend is configured to proxy API calls to the backend
3. **Socket.io**: Connection established automatically on login
4. **Environment Variables**: Always keep sensitive data in `.env` files

## Troubleshooting

### Backend won't start
- Check MongoDB connection
- Verify JWT_SECRET in .env
- Check if port 5000 is available

### Frontend won't connect to backend
- Verify backend is running on http://localhost:5000
- Check CORS configuration
- Check browser console for errors

### Chat not working
- Ensure Socket.io is properly connected
- Check user is authenticated
- Verify conversation ID is correct

## License

ISC
