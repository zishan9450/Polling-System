# Deployment Guide

## 🚀 **Recommended: Vercel + Railway (Hybrid Deployment)**

### **Frontend: Vercel Deployment**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy Frontend**
   ```bash
   cd client
   vercel
   ```

3. **Set Environment Variables in Vercel Dashboard**
   - `REACT_APP_API_URL`: Your backend URL (e.g., `https://your-backend.railway.app`)
   - `REACT_APP_SOCKET_URL`: Your backend URL (e.g., `https://your-backend.railway.app`)

### **Backend: Railway Deployment**

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy Backend**
   ```bash
   cd server
   railway login
   railway init
   railway up
   ```

3. **Set Environment Variables in Railway Dashboard**
   - `NODE_ENV`: `production`
   - `CLIENT_URL`: Your Vercel frontend URL (e.g., `https://your-app.vercel.app`)

## 🐳 **Alternative: Docker Deployment**

### **Local Docker**
```bash
docker-compose up --build -d
```

### **Docker on Cloud (Railway, Render, etc.)**
1. Push code to GitHub
2. Connect repository to Railway/Render
3. Use the provided `Dockerfile` and `docker-compose.yml`

## 🌐 **Other Hosting Options**

### **Frontend Options**
- ✅ **Vercel** (Recommended)
- ✅ **Netlify**
- ✅ **GitHub Pages**
- ✅ **Firebase Hosting**

### **Backend Options**
- ✅ **Railway** (Recommended)
- ✅ **Render**
- ✅ **Heroku**
- ✅ **DigitalOcean App Platform**
- ✅ **AWS EC2**

## 📋 **Deployment Checklist**

### **Before Deployment**
- [ ] Update environment variables
- [ ] Test locally
- [ ] Build production version
- [ ] Check all features work

### **After Deployment**
- [ ] Test frontend URL
- [ ] Test backend URL
- [ ] Test Socket.IO connection
- [ ] Test all features
- [ ] Check error handling
- [ ] Verify data persistence

## 🔧 **Environment Variables**

### **Frontend (Vercel)**
```
REACT_APP_API_URL=https://your-backend.railway.app
REACT_APP_SOCKET_URL=https://your-backend.railway.app
REACT_APP_ENVIRONMENT=production
REACT_APP_DEBUG=false
```

### **Backend (Railway)**
```
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-frontend.vercel.app
```

## 🚨 **Troubleshooting**

### **Common Issues**
1. **CORS Errors**: Check `CLIENT_URL` in backend
2. **Socket.IO Connection Failed**: Verify backend URL
3. **Build Failures**: Check Node.js version compatibility
4. **Environment Variables**: Ensure all required vars are set

### **Debug Steps**
1. Check deployment logs
2. Verify environment variables
3. Test endpoints manually
4. Check browser console for errors

## 💰 **Cost Comparison**

### **Free Tiers**
- **Vercel**: Free for personal projects
- **Railway**: $5/month after free tier
- **Render**: Free tier available
- **Netlify**: Free for personal projects

### **Recommended Free Setup**
- Frontend: Vercel (Free)
- Backend: Railway (Free tier) or Render (Free tier)

## 🎯 **Quick Start (Recommended)**

1. **Deploy Backend to Railway**
   ```bash
   cd server
   railway login
   railway init
   railway up
   ```

2. **Deploy Frontend to Vercel**
   ```bash
   cd client
   vercel
   ```

3. **Update Environment Variables**
   - Set backend URL in Vercel
   - Set frontend URL in Railway

4. **Test Deployment**
   - Visit your Vercel URL
   - Test all features
   - Check Socket.IO connection

This hybrid approach gives you the best of both worlds: Vercel's excellent frontend hosting and Railway's reliable backend hosting!