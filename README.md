# Blog Backend Boilerplate

This project provides a minimal Express.js and MongoDB backend for a blog application. It includes routing, controllers, models, and configuration to help you quickly start building a blogging platform API.

## Features

- RESTful CRUD endpoints for blog posts (`/api/posts`).
- MongoDB data modeling with Mongoose, including slug generation.
- Centralized error handling and 404 responses.
- Google OAuth 2.0 authentication with session-backed route protection.
- Health check endpoint at `/health`.
- Environment-based configuration with support for `.env` files.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/try/download/community)

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment example and update the values as needed:

   ```bash
   cp .env.example .env
   ```

3. Start MongoDB locally or configure `MONGODB_URI` for a remote instance.

### Running the Application

- Start the server in development mode with auto-reload:

  ```bash
  npm run dev
  ```

- Start the server in production mode:

  ```bash
  npm start
  ```

The API listens on port `4000` by default. You can change this by setting the `PORT` environment variable.

### API Endpoints

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| GET    | `/health`        | Health check             |
| GET    | `/auth/me`       | Return the authenticated user session |
| GET    | `/api/posts`     | List all blog posts      |
| POST   | `/api/posts`     | Create a new blog post _(auth required)_ |
| GET    | `/api/posts/:slug` | Retrieve a post by slug |
| PUT    | `/api/posts/:slug` | Update a post by slug _(auth required)_ |
| DELETE | `/api/posts/:slug` | Delete a post by slug _(auth required)_ |

### Authentication Flow

1. Initiate Google OAuth by visiting `GET /auth/google`. The request redirects the user to Google's consent screen.
2. Google redirects back to `GET /auth/google/callback`. On success the API responds with the user profile and establishes an authenticated session cookie.
3. Use the session cookie on subsequent requests. The `POST`, `PUT`, and `DELETE` post routes require an authenticated session and will return `401` otherwise.
4. Retrieve session details with `GET /auth/me` or end the session with `POST /auth/logout`.

Make sure your client includes credentials (cookies) when calling protected endpoints.

### Project Structure

```
src/
├── app.js
├── config/
│   ├── auth.js
│   └── database.js
├── controllers/
│   └── postController.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── models/
│   └── Post.js
├── routes/
│   ├── authRoutes.js
│   └── postRoutes.js
└── server.js
```

### Environment Variables

Configure the following variables in `.env`:

| Variable | Description |
| --- | --- |
| `PORT` | Port to run the HTTP server (default `4000`) |
| `MONGODB_URI` | MongoDB connection string |
| `SESSION_SECRET` | Secret used to sign the session cookie |
| `GOOGLE_CLIENT_ID` | OAuth client ID from the Google Cloud console |
| `GOOGLE_CLIENT_SECRET` | OAuth client secret |
| `GOOGLE_CALLBACK_URL` | Callback URL registered in the Google OAuth client (e.g. `http://localhost:4000/auth/google/callback`) |
| `CLIENT_ORIGIN` | Comma-separated list of allowed origins for CORS (e.g. `http://localhost:5173`) |

## Contributing

Feel free to fork this repository and open a pull request with improvements or new features.
