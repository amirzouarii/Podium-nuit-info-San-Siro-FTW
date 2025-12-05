# Podium - Real-Time Team Competition Platform

A Node.js and Express-based real-time team competition management platform with WebSocket support for live score updates. Built with MongoDB for data persistence and Socket.IO for real-time communication.

## 🎯 Features

- **Team Management**: Create, read, update, and delete teams
- **Points System**: Add/remove points with atomic operations to prevent race conditions
- **User Management**: Manage users and team memberships
- **Real-time Updates**: Live team score updates via Socket.IO (every 5 seconds)
- **Admin Panel**: Protected admin endpoints for managing teams and points
- **Authentication**: Basic Auth for admin operations, login endpoint for users
- **Security**: Helmet.js for security headers, rate limiting, XSS protection
- **Error Handling**: Comprehensive error handling and validation

---

## 📋 Prerequisites

Before you start, make sure you have one of the following setups:

### Option 1: Docker Setup (Recommended)

- Docker 20.10+
- Docker Compose 2.0+

### Option 2: Direct Installation

- Node.js 18.0 or higher
- npm 9.0 or higher
- MongoDB 7.0 or higher (local or MongoDB Atlas cluster)

---

## 🚀 Quick Start

### Option 1: Using Docker Compose (Easiest)

#### Prerequisites

- Docker Desktop installed and running

#### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd podium
   ```

2. **Start the application**

   ```bash
   docker-compose up
   ```

   Docker Compose will:

   - Download Node.js 20 Alpine and MongoDB 7.0 images
   - Build the application container
   - Start MongoDB and the Node.js application
   - Create a persistent volume for MongoDB data
   - Establish a bridge network for container communication

3. **Wait for services to be ready**

   ```
   podium-app      | Server is running on port 3000
   podium-mongodb  | [initandlisten] waiting for connections on port 27017
   ```

4. **Access the application**

   - API Base URL: `http://localhost:3000`
   - MongoDB: `mongodb://localhost:27017` (from host machine)

5. **Stop the application**

   ```bash
   docker-compose down
   ```

   To also remove the MongoDB data volume:

   ```bash
   docker-compose down -v
   ```

#### Docker Compose Environment Variables

The following are pre-configured in `docker-compose.yml`:

```yaml
MONGODB_URI=mongodb://admin:admin@mongodb:27017/podium?authSource=admin
PORT=3000
NODE_ENV=development
```

---

### Option 2: Direct Installation with Local MongoDB

#### Prerequisites

- Node.js 18+
- npm 9+
- MongoDB 7.0+ running locally

#### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd podium
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start MongoDB**

   On macOS (with Homebrew):

   ```bash
   brew services start mongodb-community
   ```

   On Linux:

   ```bash
   sudo systemctl start mongod
   ```

   On Windows (with MongoDB installed):

   ```bash
   net start MongoDB
   ```

   Or use MongoDB Docker container:

   ```bash
   docker run -d \
     -p 27017:27017 \
     -e MONGO_INITDB_ROOT_USERNAME=admin \
     -e MONGO_INITDB_ROOT_PASSWORD=admin \
     --name podium-mongodb \
     mongo:7.0
   ```

4. **Create `.env` file in the project root**

   ```env
   MONGODB_URI=mongodb://admin:admin@localhost:27017/podium?authSource=admin
   PORT=3000
   NODE_ENV=development
   ```

5. **Start the application**

   Development mode (with auto-reload):

   ```bash
   npm run dev
   ```

   Production mode:

   ```bash
   npm start
   ```

6. **Access the application**
   - API Base URL: `http://localhost:3000`
   - MongoDB: `mongodb://localhost:27017`

---

### Option 3: Direct Installation with MongoDB Atlas (Cloud)

#### Prerequisites

- Node.js 18+
- npm 9+
- MongoDB Atlas account (create free at https://www.mongodb.com/cloud/atlas)

#### Steps

1. **Create MongoDB Atlas Cluster**

   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up or log in
   - Create a new project
   - Create a new cluster (select M0 Free Tier)
   - Wait for cluster to be ready (5-10 minutes)
   - Click "Connect" and create a database user
   - Get your connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/podium?retryWrites=true&w=majority`)

2. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd podium
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Create `.env` file in the project root**

   ```env
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/podium?retryWrites=true&w=majority
   PORT=3000
   NODE_ENV=development
   ```

5. **Start the application**

   Development mode:

   ```bash
   npm run dev
   ```

   Production mode:

   ```bash
   npm start
   ```

6. **Access the application**
   - API Base URL: `http://localhost:3000`

---

## 📦 NPM Scripts

```bash
npm start          # Start the application in production mode
npm run dev        # Start the application in development mode with auto-reload
npm run seed       # Seed the database with initial data
npm test           # Run tests (not yet implemented)
```

---

## 🗂️ Project Structure

```
podium/
├── index.js                    # Main application entry point
├── package.json                # Project dependencies and scripts
├── Dockerfile                  # Docker image configuration
├── docker-compose.yml          # Docker Compose orchestration
├── .env.example                # Environment variables template
├── README.md                   # This file
├── DOCUMENTATION.md            # Detailed API and Socket.IO documentation
│
├── config/
│   ├── database.js            # MongoDB connection configuration
│   └── socket.js              # Socket.IO initialization and events
│
├── controllers/
│   ├── authController.js      # Authentication logic
│   ├── userController.js      # User management
│   ├── teamController.js      # Team operations
│   └── adminController.js     # Admin operations
│
├── routes/
│   ├── authRoutes.js          # Authentication endpoints
│   ├── userRoutes.js          # User endpoints
│   ├── teamRoutes.js          # Public team endpoints
│   └── adminRoutes.js         # Protected admin endpoints
│
├── middleware/
│   ├── authMiddleware.js      # Authentication middleware
│   └── errorHandler.js        # Global error handling
│
├── model/
│   ├── user.js                # User database model
│   └── team.js                # Team database model
│
└── utils/
    ├── asyncHandler.js        # Async error handling wrapper
    └── response.js            # Standardized response formatting
```

---

## 🔌 API Endpoints

### Public Endpoints

#### Teams

- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get team by ID

#### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

#### Authentication

- `POST /api/auth/login` - User login

### Admin Endpoints (Protected with Basic Auth)

#### Team Management

- `POST /api/admin/teams` - Create a new team
- `GET /api/admin/teams` - Get all teams (admin view)
- `GET /api/admin/teams/:id` - Get team by ID (admin view)
- `PUT /api/admin/teams/:id` - Update team
- `DELETE /api/admin/teams/:id` - Delete team

#### Points Management

- `POST /api/admin/points/add` - Add points to a team
- `POST /api/admin/points/remove` - Remove points from a team
- `POST /api/admin/points/reset/:teamId` - Reset specific team's points
- `POST /api/admin/points/reset-all` - Reset all teams' points

For detailed API documentation, see [DOCUMENTATION.md](./DOCUMENTATION.md)

---

## 🔌 Socket.IO Events

### Server-side Events Emitted

- **`teamScoreUpdated`** - Emitted every 5 seconds with updated team score data

### Server-side Events Received

- **`connection`** - Triggered when a client connects
- **`disconnect`** - Triggered when a client disconnects

### Client Connection Example

```javascript
import io from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("Connected to server");
});

socket.on("teamScoreUpdated", (data) => {
  console.log(
    `Team ${data.title}: ${data.points} points (+${data.pointsAdded})`
  );
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});
```

For detailed Socket.IO documentation, see [DOCUMENTATION.md](./DOCUMENTATION.md)

---

## 🔐 Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb://admin:admin@localhost:27017/podium?authSource=admin

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Variable Descriptions

| Variable      | Description               | Default                                                         | Example                                              |
| ------------- | ------------------------- | --------------------------------------------------------------- | ---------------------------------------------------- |
| `MONGODB_URI` | MongoDB connection string | `mongodb://admin:admin@localhost:27017/podium?authSource=admin` | `mongodb+srv://user:pass@cluster.mongodb.net/podium` |
| `PORT`        | Server port               | `3000`                                                          | `5000`                                               |
| `NODE_ENV`    | Environment type          | `production`                                                    | `development` or `production`                        |

---

## 🧪 Seeding the Database

To populate the database with initial test data:

```bash
npm run seed
```

This will create sample teams and users for testing purposes.

---

## 🐛 Troubleshooting

### Docker Issues

**Container won't start**

```bash
# Check logs
docker-compose logs -f app

# Rebuild containers
docker-compose down
docker-compose up --build
```

**MongoDB connection error**

```bash
# Ensure MongoDB container is healthy
docker-compose ps

# Check MongoDB logs
docker-compose logs mongodb
```

**Port already in use**

```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port in docker-compose.yml
```

### Direct Installation Issues

**MongoDB connection error**

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

Solution: Ensure MongoDB is running:

```bash
# Check MongoDB status
mongosh

# If not running, start it
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

**Port already in use**

```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or start on different port
PORT=5000 npm start
```

**Dependencies installation error**

```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Example Usage

### Create a Team

```bash
curl -X POST http://localhost:3000/api/admin/teams \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46YWRtaW4=" \
  -d '{
    "title": "Red Team",
    "leader": "user_id_123"
  }'
```

### Add Points to a Team

```bash
curl -X POST http://localhost:3000/api/admin/points/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46YWRtaW4=" \
  -d '{
    "teamId": "team_id_123",
    "points": 50
  }'
```

### Get All Teams

```bash
curl http://localhost:3000/api/teams
```

### Listen to Real-time Updates

```javascript
import io from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("teamScoreUpdated", (data) => {
  console.log(`${data.title}: ${data.points} points`);
});
```

---

## 📚 Documentation

- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Complete API and Socket.IO documentation with detailed examples

---

## 🛡️ Security Features

- **Helmet.js** - Sets HTTP security headers
- **Rate Limiting** - 100 requests per 15 minutes per IP
- **XSS Protection** - Input sanitization with xss library
- **Basic Auth** - Protected admin endpoints
- **Input Validation** - Using express-validator
- **MongoDB Injection Prevention** - Using parameterized queries
- **Atomic Operations** - MongoDB `$inc` operator for race condition prevention

---

## 🚢 Production Deployment

### Environment Configuration

For production, update your `.env` file:

```env
MONGODB_URI=mongodb+srv://production_user:production_password@cluster.mongodb.net/podium
PORT=3000
NODE_ENV=production
```

### Using Docker in Production

```bash
# Build production image
docker build -t podium:latest .

# Run container
docker run -d \
  -p 3000:3000 \
  -e MONGODB_URI=your_production_uri \
  -e NODE_ENV=production \
  --name podium \
  podium:latest
```

### Using Docker Compose

```bash
docker-compose up -d
```

---

## 📞 Support

For issues and questions:

1. Check [DOCUMENTATION.md](./DOCUMENTATION.md) for detailed API information
2. Review the [Troubleshooting](#-troubleshooting) section
3. Check application logs for errors

---

## 📄 License

ISC

---

## 🎉 Getting Started Checklist

- [ ] Clone the repository
- [ ] Choose installation method (Docker or npm)
- [ ] Follow the setup steps
- [ ] Verify API is running: `curl http://localhost:3000/api/health`
- [ ] Test Socket.IO connection
- [ ] Review [DOCUMENTATION.md](./DOCUMENTATION.md) for API endpoints
- [ ] Start building your features!

---

**Enjoy using Podium! 🚀**
