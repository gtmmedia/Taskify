# Taskify - To-Do App with Categories

A modern, full-stack task management application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Categories**: Organize tasks by categories (work, personal, shopping, health, education, other)
- **Task Status**: Mark tasks as completed or pending
- **Filtering**: Filter tasks by category and status
- **Statistics**: View task statistics and progress
- **Responsive Design**: Modern UI that works on all devices
- **Real-time Updates**: Instant feedback and updates

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security middleware
- **cors** - Cross-origin resource sharing
- **express-rate-limit** - Rate limiting

### Frontend
- **Vanilla JavaScript** - No frameworks, pure JS
- **CSS3** - Modern styling with gradients and animations
- **Font Awesome** - Icons
- **Responsive Design** - Mobile-first approach

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile

### Tasks
- `GET /api/tasks` - Get all tasks (with optional filters)
- `GET /api/tasks/stats` - Get task statistics
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PATCH /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion status

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/taskify

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Frontend Configuration
FRONTEND_URL=http://localhost:3000

# Security Configuration
BCRYPT_ROUNDS=12
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB
mongod

# Or if using MongoDB as a service
sudo systemctl start mongod
```

### 5. Run the Application
```bash
# Development mode
npm start

# Or with nodemon for auto-restart
npx nodemon server.js
```

### 6. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### 1. Registration/Login
- Click on "Register" to create a new account
- Fill in your name, email, and password
- Or use "Login" if you already have an account

### 2. Creating Tasks
- Click the "Add Task" button
- Fill in the task title (required)
- Add an optional description
- Select a category
- Click "Save Task"

### 3. Managing Tasks
- **Mark as Done**: Check the checkbox next to any task
- **Edit**: Click the "Edit" button to modify task details
- **Delete**: Click the "Delete" button to remove a task
- **Filter**: Use the category and status filters to find specific tasks

### 4. Viewing Statistics
- The dashboard shows total tasks, completed tasks, pending tasks, and number of categories
- Statistics update automatically as you manage tasks

## Data Models

### User Model
```javascript
{
  _id: ObjectId,
  name: string,
  email: string (unique),
  passwordHash: string,
  createdAt: Date
}
```

### Task Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref User),
  title: string,
  description?: string,
  category: string,
  isDone: boolean (default: false),
  createdAt: Date
}
```

## Security Features

- **Password Hashing**: Uses bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Prevents abuse with request rate limiting
- **CORS Protection**: Configurable cross-origin resource sharing
- **Helmet Security**: Additional security headers
- **XSS Protection**: Input sanitization and output escaping

## Project Structure

```
backend/
├── config/
│   └── config.js          # Configuration settings
├── controllers/
│   ├── authController.js   # Authentication logic
│   └── taskController.js   # Task management logic
├── middleware/
│   └── auth.js            # JWT authentication middleware
├── models/
│   ├── User.js            # User data model
│   └── Task.js            # Task data model
├── routes/
│   ├── auth.js            # Authentication routes
│   └── tasks.js           # Task routes
├── public/
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS styling
│   └── script.js          # Frontend JavaScript
├── server.js              # Main server file
└── package.json           # Dependencies and scripts
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please open an issue on GitHub or contact the development team.

## Future Enhancements

- [ ] Task due dates and reminders
- [ ] Task priorities
- [ ] File attachments
- [ ] Team collaboration
- [ ] Mobile app
- [ ] Dark mode
- [ ] Task templates
- [ ] Export/Import functionality
