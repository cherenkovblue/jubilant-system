# Blog Backend Boilerplate

This project provides a minimal Express.js and MongoDB backend for a blog application. It includes routing, controllers, models, and configuration to help you quickly start building a blogging platform API.

## Features

- RESTful CRUD endpoints for blog posts (`/api/posts`).
- MongoDB data modeling with Mongoose, including slug generation.
- Centralized error handling and 404 responses.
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
| GET    | `/api/posts`     | List all blog posts      |
| POST   | `/api/posts`     | Create a new blog post   |
| GET    | `/api/posts/:slug` | Retrieve a post by slug |
| PUT    | `/api/posts/:slug` | Update a post by slug   |
| DELETE | `/api/posts/:slug` | Delete a post by slug   |

### Project Structure

```
src/
├── app.js
├── config/
│   └── database.js
├── controllers/
│   └── postController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Post.js
├── routes/
│   └── postRoutes.js
└── server.js
```

## Contributing

Feel free to fork this repository and open a pull request with improvements or new features.
