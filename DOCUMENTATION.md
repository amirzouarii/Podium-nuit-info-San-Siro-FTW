# Podium Application Documentation

## Table of Contents

1. [Routes](#routes)
   - [Authentication Routes](#authentication-routes)
   - [User Routes](#user-routes)
   - [Team Routes](#team-routes)
   - [Admin Routes](#admin-routes)
2. [Socket.IO Setup](#socketio-setup)
3. [Models](#models)

---

## Routes

### Authentication Routes

Base path: `/api/auth`

#### 1. User Login

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticates a user and returns authentication credentials.

**Request Body:**

```javascript
{
  email: String,           // Required: User email
  password: String         // Required: User password
}
```

**Response:**

```javascript
{
  success: true,
  message: "Login successful",
  data: {
    token: String,         // JWT or session token
    user: {
      _id: ObjectId,
      email: String,
      // ... other user fields
    }
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Login successful
- `400 Bad Request` - Invalid credentials or missing fields
- `401 Unauthorized` - Authentication failed

---

### User Routes

Base path: `/api/users`

#### 1. Get All Users

**Endpoint:** `GET /api/users`

**Description:** Retrieves all users in the system.

**Response:**

```javascript
{
  success: true,
  message: "Users retrieved successfully",
  data: [
    {
      _id: ObjectId,
      email: String,
      username: String,
      // ... other user fields
    }
  ],
  statusCode: 200
}
```

**Status Code:** `200 OK`

---

#### 2. Get User by ID

**Endpoint:** `GET /api/users/:id`

**Description:** Retrieves a specific user by their ID.

**Parameters:**

- `id` (URL param): User ID (MongoDB ObjectId)

**Response:**

```javascript
{
  success: true,
  message: "User retrieved successfully",
  data: {
    _id: ObjectId,
    email: String,
    username: String,
    // ... other user fields
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - User found
- `404 Not Found` - User does not exist

---

### Team Routes

Base path: `/api/teams`

#### 1. Get All Teams

**Endpoint:** `GET /api/teams`

**Description:** Retrieves all teams in the system with populated member and leader details.

**Response:**

```javascript
{
  success: true,
  message: "Teams retrieved successfully",
  data: [
    {
      _id: ObjectId,
      title: String,
      members: [User Objects],
      leader: User Object,
      points: Number,
      victories: Number,
      createdAt: Date,
      updatedAt: Date
    }
  ],
  statusCode: 200
}
```

**Status Code:** `200 OK`

---

#### 2. Get Team by ID

**Endpoint:** `GET /api/teams/:id`

**Description:** Retrieves a specific team by its ID with populated member and leader details.

**Parameters:**

- `id` (URL param): Team ID (MongoDB ObjectId)

**Response:**

```javascript
{
  success: true,
  message: "Team retrieved successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [User Objects],
    leader: User Object,
    points: Number,
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Team found
- `404 Not Found` - Team does not exist

---

### Admin Routes

Base path: `/api/admin`

**Authentication:** All admin routes are protected with Basic Auth middleware (`adminAuth`)

#### 1. Create Team

**Endpoint:** `POST /api/admin/teams`

**Description:** Creates a new team with the provided information.

**Request Body:**

```javascript
{
  title: String,              // Required: Team name
  members: [ObjectId],        // Optional: Array of User IDs
  leader: ObjectId            // Optional: User ID of team leader
}
```

**Response:**

```javascript
{
  success: true,
  message: "Team created successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [ObjectId],
    leader: ObjectId,
    points: 0,
    victories: 0,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 201
}
```

**Status Code:** `201 Created`

**Example:**

```bash
curl -X POST http://localhost:3000/api/admin/teams \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic <base64_credentials>" \
  -d '{
    "title": "Red Team",
    "leader": "user_id_123",
    "members": ["user_id_123", "user_id_456"]
  }'
```

---

#### 2. Get All Teams (Admin)

**Endpoint:** `GET /api/admin/teams`

**Description:** Retrieves all teams in the system (admin view with populated references).

**Response:**

```javascript
{
  success: true,
  message: "Teams retrieved successfully",
  data: [
    {
      _id: ObjectId,
      title: String,
      members: [User Objects],
      leader: User Object,
      points: Number,
      victories: Number,
      createdAt: Date,
      updatedAt: Date
    }
  ],
  statusCode: 200
}
```

**Status Code:** `200 OK`

---

#### 3. Get Team by ID (Admin)

**Endpoint:** `GET /api/admin/teams/:id`

**Description:** Retrieves a specific team by ID (admin view).

**Parameters:**

- `id` (URL param): Team ID (MongoDB ObjectId)

**Response:**

```javascript
{
  success: true,
  message: "Team retrieved successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [User Objects],
    leader: User Object,
    points: Number,
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Team found
- `404 Not Found` - Team does not exist

---

#### 4. Update Team

**Endpoint:** `PUT /api/admin/teams/:id`

**Description:** Updates an existing team with new information (title, members, leader).

**Parameters:**

- `id` (URL param): Team ID (MongoDB ObjectId)

**Request Body:** (All fields optional)

```javascript
{
  title: String,              // Updated team name
  members: [ObjectId],        // Updated member list
  leader: ObjectId            // Updated team leader
}
```

**Response:**

```javascript
{
  success: true,
  message: "Team updated successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [User Objects],
    leader: User Object,
    points: Number,
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Team updated successfully
- `404 Not Found` - Team does not exist

**Example:**

```bash
curl -X PUT http://localhost:3000/api/admin/teams/team_id_123 \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic <base64_credentials>" \
  -d '{
    "title": "Updated Team Name",
    "members": ["user_id_123"]
  }'
```

---

#### 5. Delete Team

**Endpoint:** `DELETE /api/admin/teams/:id`

**Description:** Deletes a team from the system.

**Parameters:**

- `id` (URL param): Team ID (MongoDB ObjectId)

**Response:**

```javascript
{
  success: true,
  message: "Team deleted successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [ObjectId],
    leader: ObjectId,
    points: Number,
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Team deleted successfully
- `404 Not Found` - Team does not exist

**Example:**

```bash
curl -X DELETE http://localhost:3000/api/admin/teams/team_id_123 \
  -H "Authorization: Basic <base64_credentials>"
```

---

#### 6. Add Points to Team

**Endpoint:** `POST /api/admin/points/add`

**Description:** Adds points to a team using atomic operations to prevent race conditions.

**Request Body:**

```javascript
{
  teamId: ObjectId,           // Required: Team ID
  points: Number              // Required: Points to add (non-negative)
}
```

**Response:**

```javascript
{
  success: true,
  message: "Points added successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [ObjectId],
    leader: ObjectId,
    points: Number,            // Updated total points
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Points added successfully
- `400 Bad Request` - Invalid teamId or points
- `404 Not Found` - Team does not exist

**Example:**

```bash
curl -X POST http://localhost:3000/api/admin/points/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic <base64_credentials>" \
  -d '{
    "teamId": "team_id_123",
    "points": 25
  }'
```

---

#### 7. Remove Points from Team

**Endpoint:** `POST /api/admin/points/remove`

**Description:** Removes points from a team. Points cannot go below 0.

**Request Body:**

```javascript
{
  teamId: ObjectId,           // Required: Team ID
  points: Number              // Required: Points to remove (non-negative)
}
```

**Response:**

```javascript
{
  success: true,
  message: "Points removed successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [ObjectId],
    leader: ObjectId,
    points: Number,            // Updated total points
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Points removed successfully
- `400 Bad Request` - Invalid teamId or points
- `404 Not Found` - Team does not exist

**Example:**

```bash
curl -X POST http://localhost:3000/api/admin/points/remove \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic <base64_credentials>" \
  -d '{
    "teamId": "team_id_123",
    "points": 10
  }'
```

---

#### 8. Reset Specific Team Points

**Endpoint:** `POST /api/admin/points/reset/:teamId`

**Description:** Resets a specific team's points to 0.

**Parameters:**

- `teamId` (URL param): Team ID (MongoDB ObjectId)

**Response:**

```javascript
{
  success: true,
  message: "Team points reset successfully",
  data: {
    _id: ObjectId,
    title: String,
    members: [ObjectId],
    leader: ObjectId,
    points: 0,
    victories: Number,
    createdAt: Date,
    updatedAt: Date
  },
  statusCode: 200
}
```

**Status Codes:**

- `200 OK` - Team points reset successfully
- `404 Not Found` - Team does not exist

**Example:**

```bash
curl -X POST http://localhost:3000/api/admin/points/reset/team_id_123 \
  -H "Authorization: Basic <base64_credentials>"
```

---

#### 9. Reset All Teams' Points

**Endpoint:** `POST /api/admin/points/reset-all`

**Description:** Resets all teams' points to 0.

**Response:**

```javascript
{
  success: true,
  message: "All team points reset successfully",
  data: [
    {
      _id: ObjectId,
      title: String,
      members: [ObjectId],
      leader: ObjectId,
      points: 0,
      victories: Number,
      createdAt: Date,
      updatedAt: Date
    }
  ],
  statusCode: 200
}
```

**Status Code:** `200 OK`

**Example:**

```bash
curl -X POST http://localhost:3000/api/admin/points/reset-all \
  -H "Authorization: Basic <base64_credentials>"
```

---

## Socket.IO Setup

### Overview

Socket.IO enables real-time bidirectional communication between the server and connected clients. The Podium application uses Socket.IO for live team score updates with automatic simulation.

### Configuration

#### Initialization in `index.js`

```javascript
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
```

**Configuration Details:**

- **CORS enabled** for all origins (`"*"`)
- **Allowed methods**: GET and POST
- Server runs on the same port as the HTTP server (default: 3000 or configured via `PORT` environment variable)

---

### Socket.IO Events

#### Server-side Events Emitted

##### 1. `teamScoreUpdated` (Broadcast)

**Description:** Emitted every 5 seconds when a random team's score is automatically updated.

**Event Payload:**

```javascript
{
  teamId: ObjectId,           // ID of the updated team
  title: String,              // Team name
  points: Number,             // Updated total points
  pointsAdded: Number,        // Points added in this update (1-5)
  victories: Number,          // Team victories count
  timestamp: Date             // Time of the update
}
```

**Broadcast Details:**

- Event is emitted to **all connected clients**
- Updates are triggered automatically every 5 seconds (5000ms)
- A random team is selected for each update
- Points are incremented by a random value between 1-5
- Victories counter is conditionally incremented (80% probability)

**Server-side Implementation:**

```javascript
io.emit("teamScoreUpdated", {
  teamId: randomTeam._id,
  title: randomTeam.title,
  points: randomTeam.points,
  pointsAdded: pointsToAdd,
  victories: randomTeam.victories,
  timestamp: new Date(),
});
```

---

#### Server-side Events Received

##### 1. `connection`

**Description:** Triggered when a new client connects to the server.

**Server Logs:**

```
New client connected: {socket.id}
```

---

##### 2. `disconnect`

**Description:** Triggered when a connected client disconnects from the server.

**Server Logs:**

```
Client disconnected: {socket.id}
```

---

### Client-side Implementation

#### Connecting to Socket.IO

```javascript
import io from "socket.io-client";

const socket = io("http://localhost:3000");
```

---

#### Listening for Score Updates

```javascript
socket.on("teamScoreUpdated", (data) => {
  console.log(`Team "${data.title}" score updated!`);
  console.log(`Points: ${data.points} (+${data.pointsAdded})`);
  console.log(`Victories: ${data.victories}`);
  console.log(`Updated at: ${data.timestamp}`);
  
  // Update UI with new data
  updateTeamScoreboard(data);
});
```

---

#### Handling Connection Events

```javascript
socket.on("connect", () => {
  console.log("Connected to server:", socket.id);
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
  // Handle reconnection logic or UI updates
});

socket.on("connect_error", (error) => {
  console.error("Connection error:", error);
});
```

---

### Real-time Score Update Flow Diagram

```
┌─────────────────────────────────────┐
│   Automatic Score Simulation        │
│      (triggered every 5 sec)        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│    Fetch all teams from DB          │
│    Select random team               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│   Generate random points (1-5)      │
│   Update victories (80% chance)     │
│   Save team to database             │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│   io.emit("teamScoreUpdated", {...})│
│   Broadcast to all connected        │
│   clients with event payload        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  All Clients Receive Update via     │
│  "teamScoreUpdated" event listener  │
│  Update local scoreboard/UI         │
└─────────────────────────────────────┘
```

---

### Error Handling

**Score Simulation Errors:**

```javascript
catch (error) {
  console.error("Error updating team score:", error);
}
```

The score simulation includes error handling to ensure:

- Database errors don't crash the simulation
- Errors are logged for debugging purposes
- The simulation continues running on subsequent intervals
- Server remains stable and responsive

---

### Socket.IO Configuration Details

| Parameter         | Value          | Description                                       |
| ----------------- | -------------- | ------------------------------------------------- |
| Port              | 3000 (default) | Server port, configurable via `PORT` env variable |
| CORS Origin       | \*             | Accepts connections from any origin               |
| Update Interval   | 5000ms         | Score update frequency (5 seconds)                |
| Points Per Update | 1-5            | Random points added per update                    |
| Victory Chance    | 80%            | Probability of incrementing victory count         |
| Max Clients       | Unlimited      | No hard limit on concurrent connections           |

---

## Models

### Team Model

#### Schema Structure

```javascript
{
  title: String,                              // Team name
  members: [ObjectId],                        // Array of User references
  leader: ObjectId,                           // Reference to the team leader (User)
  points: Number,                             // Team's accumulated points (default: 0)
  victories: Number,                          // Team's victory count (default: 0)
  timestamps: true                            // createdAt and updatedAt fields
}
```

#### Fields

- **title**: The name of the team (String)
- **members**: Array of User IDs who are members of the team
- **leader**: User ID of the team's leader
- **points**: Numeric value representing the team's total points (defaults to 0)
- **victories**: Numeric value representing the team's victory count (defaults to 0)
- **createdAt**: Auto-generated timestamp of team creation
- **updatedAt**: Auto-generated timestamp of last team modification

---

## Summary

- **Routes**: Comprehensive REST API with public endpoints for retrieving teams/users and protected admin endpoints for management
- **Socket.IO**: Real-time bidirectional communication with automatic team score updates every 5 seconds
- **Authentication**: Basic Auth for admin routes, optional login endpoint for user authentication
- **Race Condition Prevention**: Atomic MongoDB operations (`$inc`) for point management
- **Error Handling**: Comprehensive error handling across all endpoints and real-time operations² 
