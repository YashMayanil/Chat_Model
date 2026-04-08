# ChatModel

A simple chat application built with Node.js, Express, and MongoDB. This project demonstrates full-stack development skills, including backend API creation, database integration, and frontend templating.

## Features

- **View Chats**: Display all chat messages in a clean, chronological list.
- **Add New Chats**: Create new chat messages with sender, receiver, and message content.
- **Edit Chats**: Update existing messages.
- **Delete Chats**: Remove chats from the database.
- **Responsive Design**: Basic styling for a user-friendly interface.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: EJS templating engine, HTML, CSS
- **Other**: Method-Override for PUT/DELETE requests, Dotenv for environment variables

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/ChatModel.git
   cd ChatModel
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up MongoDB**:
   - Ensure MongoDB is installed and running locally (default port 27017).
   - Alternatively, update `.env` with a cloud MongoDB URL (e.g., MongoDB Atlas).

4. **Configure environment**:
   - The `.env` file is already set up with a local MongoDB connection.
   - If needed, modify `MONGO_URL` in `.env`.

5. **Run the application**:
   ```bash
   npm start
   ```
   - Server starts on `http://localhost:8000`.

## Usage

- Navigate to `http://localhost:8000` in your browser.
- View existing chats on the home page.
- Click "New Chat" to add a message.
- Use "Edit" to modify a chat.
- Use "Delete" to remove a chat.

## Project Structure

```
ChatModel/
├── models/
│   └── chat.js          # Mongoose schema for chat messages
├── public/
│   └── style.css        # CSS styling
├── views/
│   ├── index.ejs        # Home page displaying chats
│   ├── new.ejs          # Form to create new chat
│   └── edit.ejs         # Form to edit existing chat
├── .env                 # Environment variables (MongoDB URL)
├── index.js             # Main server file with routes
├── init.js              # Database initialization script (optional)
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## API Endpoints

- `GET /chats` - View all chats
- `GET /chats/new` - New chat form
- `POST /chats` - Create a new chat
- `GET /chats/:id/edit` - Edit chat form
- `PUT /chats/:id` - Update a chat
- `DELETE /chats/:id` - Delete a chat

## Skills Demonstrated

- **Backend Development**: Built RESTful API with Express.js, handling CRUD operations.
- **Database Management**: Integrated MongoDB with Mongoose for data modeling and queries.
- **Frontend Templating**: Used EJS for dynamic HTML rendering.

