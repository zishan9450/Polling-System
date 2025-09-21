# Live Polling System

A real-time polling application built with React, Node.js, and Socket.IO that enables teachers to create interactive polls and students to participate in them with live results.

## 🚀 Live Demo

- **Frontend**: https://polling-system-henna.vercel.app
- **Backend**: https://scintillating-forgiveness-production-9d0f.up.railway.app

## ✨ Features

### 👨‍🏫 Teacher Features
- ✅ Create polls with multiple choice questions
- ✅ Set customizable time limits (30-120 seconds)
- ✅ View live polling results in real-time
- ✅ Ask new questions (when all students have answered)
- ✅ View comprehensive poll history
- ✅ Remove students from sessions
- ✅ Real-time chat with students
- ✅ Monitor student participation

### 👨‍🎓 Student Features
- ✅ Enter name on first visit
- ✅ Submit answers to active polls
- ✅ View live polling results after submission
- ✅ Real-time chat with teacher and peers
- ✅ Automatic timeout handling (60 seconds max)
- ✅ Connection status monitoring

### 🔧 Technical Features
- ✅ Real-time communication with Socket.IO
- ✅ Redux state management
- ✅ Responsive design with modern UI
- ✅ Comprehensive error handling and recovery
- ✅ Connection status monitoring
- ✅ Data persistence (chat messages and poll history)
- ✅ Docker containerization support
- ✅ Production-ready deployment
- ✅ Offline message queuing
- ✅ Automatic reconnection

## 🛠️ Technology Stack

- **Frontend**: React 18, Redux Toolkit, React Router DOM
- **Backend**: Node.js, Express.js, Socket.IO
- **Styling**: Tailwind CSS, Custom CSS
- **Deployment**: Vercel (Frontend), Railway (Backend)
- **Real-time**: Socket.IO for live communication
- **State Management**: Redux Toolkit
- **Font**: Google Fonts (Sora)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/live-polling-system.git
   cd live-polling-system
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

## 🌐 Deployment

### Option 1: Vercel + Railway (Recommended)

**Frontend (Vercel):**
```bash
cd client
vercel
```

**Backend (Railway):**
```bash
cd server
railway login
railway init
railway up
```

### Option 2: Docker

```bash
docker-compose up --build -d
```

## 📁 Project Structure

```
live-polling-system/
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
├── docker-compose.yml     # Docker orchestration
├── deploy.sh             # Linux/Mac deployment script
├── deploy.bat            # Windows deployment script
└── README.md
```

## 🔌 API Endpoints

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

## 🔧 Environment Variables

### Frontend
```
REACT_APP_API_URL=https://your-backend-url.com
REACT_APP_SOCKET_URL=https://your-backend-url.com
REACT_APP_ENVIRONMENT=production
REACT_APP_DEBUG=false
```

### Backend
```
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-frontend-url.com
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on desktop and mobile
- **Real-time Updates**: Live poll results and chat
- **Connection Status**: Visual indicators for connectivity
- **Error Handling**: Graceful error recovery
- **Loading States**: Smooth user experience
- **Accessibility**: Keyboard navigation support

## 🔒 Security Features

- **CORS Configuration**: Proper cross-origin setup
- **Input Validation**: Server-side validation
- **Error Sanitization**: Safe error messages
- **Environment Variables**: Secure configuration

## 📊 Performance Optimizations

- **Production Builds**: Optimized React builds
- **Static Asset Caching**: Efficient caching headers
- **Source Map Disabled**: Smaller production bundles
- **Connection Pooling**: Efficient Socket.IO connections
- **Code Splitting**: Optimized bundle sizes

## 🧪 Testing

The application includes comprehensive error handling and recovery mechanisms:

- **Error Boundaries**: React error catching
- **Connection Monitoring**: Real-time status
- **Offline Handling**: Message queuing
- **Retry Logic**: Automatic reconnection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React and Node.js
- Real-time communication powered by Socket.IO
- Deployed on Vercel and Railway
- UI designed with Tailwind CSS

## 📞 Support

For support and questions, please open an issue in the repository.

---

**⭐ Star this repository if you found it helpful!**
