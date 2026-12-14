# ChatGPT-Like Backend

A backend system for an AI-powered chat application, inspired by applications like ChatGPT.

The goal of this project was to understand how an AI chat application works behind the scenes — from user authentication and chat management to storing conversation history and integrating AI models.

Instead of focusing only on API development, I wanted to understand database design, backend architecture, authentication, and handling real-world application requirements.

## Tech Stack

- **Runtime:** Node.js
- **Backend:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JWT
- **Validation:** Zod
- **AI Integration:** AI SDK and AI Router API

## Features

- User registration and login.
- JWT-based authentication.
- Protected routes using authentication middleware.
- Create and manage conversations.
- Store messages and conversation history.
- AI model integration.
- Track token usage.
- Conversation summarization.
- Request validation using Zod.
- MongoDB indexing for better query performance.
- Structured error handling.

## How It Works

The application follows a simple flow:

1. A user creates an account or logs in.
2. The server authenticates the user.
3. The authenticated user creates a new chat.
4. Messages are sent through the message API.
5. The backend communicates with the configured AI model.
6. AI responses and conversation history are stored in MongoDB.
7. The user can retrieve previous conversations.

## Database Design

The application uses three main collections:

### 1. User
Stores user information such as name, email, and password hash.

### 2. Chat
Stores conversation information, including:
- User reference
- Chat topic
- Selected AI model
- Conversation summary
- Chat status

### 3. Message History
Stores messages associated with a conversation:
- Chat reference
- Message role
- Message content
- Token usage (where applicable)

## Project Structure

```text
project/
├── config/
│   └── database.js
├── models/
├── routes/
│   ├── user/
│   ├── chat/
│   └── msg/
├── middleware/
├── services/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

*The structure above is illustrative. Update it to match the actual project files.*

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Move into the project

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add the required configuration:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_ROUTER_API_KEY=your_api_key
```

Use `.env.example` as a reference and never commit your actual `.env` file.

### 5. Start the server

```bash
npm start
```

Check `package.json` for the actual start script.

## Engineering Concepts I Explored

While building this project, I worked on understanding:

- REST API design and HTTP request-response cycles.
- MongoDB schema design and relationships.
- Indexing and query optimization.
- Authentication and authorization.
- Middleware and request validation.
- Access tokens and refresh tokens.
- AI API integration.
- Token consumption and conversation summarization.
- Error handling and API performance testing.

## Performance Testing

I also tested the `/users` endpoint using Autocannon.

One of my recorded benchmark runs:

| Metric | Result |
|---|---:|
| Connections | 100 |
| Duration | 20.03 seconds |
| Completed requests | 75,000 |
| Average latency | 26.25 ms |
| Maximum latency | 298 ms |

These are results from a local benchmark run, not a production performance guarantee.

## What I Learned

This project helped me understand that backend development is not just about creating APIs.

It involves making decisions about how data is stored, how users are authenticated, how requests are processed, and how different parts of an application communicate with each other.

I am continuing to improve this project as I learn more about backend engineering.

## Future Improvements

- Improve rate limiting and request security.
- Add more robust AI usage and cost tracking.
- Improve conversation summarization.
- Add automated testing.
- Improve logging and monitoring.
- Optimize database queries.

## Author

Built as a hands-on backend engineering project to learn and explore how AI-powered chat applications work behind the scenes.