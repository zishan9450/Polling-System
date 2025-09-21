# Live Polling System

A real-time polling application built with React, Node.js, and Socket.IO that allows teachers to create polls and students to participate in them.

## Features

### Teacher Features
- ✅ Create polls with multiple choice questions
- ✅ Set time limits for polls (30-120 seconds)
- ✅ View live polling results
- ✅ Ask new questions (when all students have answered or no question is active)
- ✅ View poll history
- ✅ Remove students from the session
- ✅ Chat with students

### Student Features
- ✅ Enter name on first visit
- ✅ Submit answers to polls
- ✅ View live polling results after submission
- ✅ Chat with teacher and other students
- ✅ Automatic timeout handling (60 seconds max)

### Technical Features
- ✅ Real-time communication with Socket.IO
- ✅ Redux state management
- ✅ Responsive design
- ✅ Error handling and recovery
- ✅ Connection status monitoring
- ✅ Data persistence (chat messages and poll history)
- ✅ Docker containerization
- ✅ Production-ready deployment

## Technology Stack

- **Frontend**: React 18, Redux Toolkit, React Router DOM
- **Backend**: Node.js, Express.js, Socket.IO
- **Styling**: Tailwind CSS, Custom CSS
- **Deployment**: Docker, Docker Compose, Nginx

## Quick Start

### Prerequisites
- Node.js 18+ 
- Docker and Docker Compose (for deployment)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd polling-system
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   cd client
   npm install
   
   # Install backend dependencies
   cd ../server
   npm install
   ```

3. **Start development servers**
   ```bash
   # Start backend server (from server directory)
   npm run dev
   
   # Start frontend server (from client directory)
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

### Production Deployment

#### Option 1: Docker Compose (Recommended)

1. **Deploy with Docker Compose**
   ```bash
   # Windows
   deploy.bat
   
   # Linux/Mac
   ./deploy.sh
   ```

2. **Or manually**
   ```bash
   docker-compose up --build -d
   ```

#### Option 2: Manual Deployment

1. **Build frontend**
   ```bash
   cd client
   npm run build:prod
   ```

2. **Start backend**
   ```bash
   cd server
   npm start
   ```

3. **Serve frontend** (using any static file server)
   ```bash
   # Using serve
   npx serve -s build -l 3000
   ```

## Environment Configuration

Create environment files based on `env.example`:

### Server Environment Variables
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `CLIENT_URL`: Frontend URL for CORS

### Frontend Environment Variables
- `REACT_APP_API_URL`: Backend API URL
- `REACT_APP_SOCKET_URL`: Socket.IO server URL
- `REACT_APP_ENVIRONMENT`: Environment name
- `REACT_APP_DEBUG`: Enable debug mode

## Project Structure

```
polling-system/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API and socket services
│   │   ├── store/          # Redux store and slices
│   │   ├── config/         # Environment configuration
│   │   └── App.js
│   ├── Dockerfile
│   └── package.json
├── server/                 # Node.js backend
│   ├── data/              # Persistent data storage
│   ├── index.js           # Main server file
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml     # Docker Compose configuration
├── deploy.sh             # Linux/Mac deployment script
├── deploy.bat            # Windows deployment script
└── README.md
```

## API Endpoints

### Socket.IO Events

#### Client to Server
- `select-role`: Select user role (teacher/student)
- `create-poll`: Create a new poll
- `submit-answer`: Submit poll answer
- `ask-new-question`: Request to ask new question
- `remove-student`: Remove student from session
- `send-message`: Send chat message
- `get-poll-history`: Request poll history

#### Server to Client
- `role-selected`: Role selection confirmation
- `poll-created`: Poll creation notification
- `poll-update`: Poll state update
- `poll-ended`: Poll completion notification
- `students-update`: Student list update
- `can-ask-new-question`: Permission to ask new question
- `kicked-out`: Student removal notification
- `new-message`: New chat message
- `poll-history`: Poll history data

## Data Persistence

The application stores data in JSON files in the `server/data/` directory:
- `chat.json`: Chat messages
- `polls.json`: Poll history

## Error Handling

- **Error Boundary**: Catches React component errors
- **Connection Status**: Monitors network connectivity
- **Offline Queue**: Queues messages when offline
- **Retry Logic**: Automatic reconnection attempts
- **Graceful Degradation**: Fallback behaviors for errors

## Security Features

- **CORS Configuration**: Proper cross-origin setup
- **Input Validation**: Server-side validation
- **Error Sanitization**: Safe error messages
- **Security Headers**: Nginx security headers

## Performance Optimizations

- **Production Build**: Optimized React build
- **Static Asset Caching**: Nginx caching headers
- **Source Map Disabled**: Smaller production bundles
- **Connection Pooling**: Efficient Socket.IO connections

## Monitoring and Logging

- **Console Logging**: Development and production logs
- **Connection Monitoring**: Real-time connection status
- **Error Tracking**: Comprehensive error logging
- **Performance Metrics**: Build and runtime metrics

## Troubleshooting

### Common Issues

1. **Connection Failed**
   - Check if backend server is running
   - Verify CORS configuration
   - Check network connectivity

2. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify environment variables

3. **Docker Issues**
   - Ensure Docker is running
   - Check port availability
   - Review Docker logs: `docker-compose logs`

### Debug Mode

Enable debug mode by setting `REACT_APP_DEBUG=true` in your environment variables.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.