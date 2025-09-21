// Environment configuration
const config = {
  development: {
    API_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
    SOCKET_URL: process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000',
    DEBUG: process.env.REACT_APP_DEBUG === 'true' || true,
    ENVIRONMENT: 'development'
  },
  production: {
    API_URL: process.env.REACT_APP_API_URL || 'https://your-production-api.com',
    SOCKET_URL: process.env.REACT_APP_SOCKET_URL || 'https://your-production-api.com',
    DEBUG: process.env.REACT_APP_DEBUG === 'true' || false,
    ENVIRONMENT: 'production'
  },
  staging: {
    API_URL: process.env.REACT_APP_API_URL || 'https://your-staging-api.com',
    SOCKET_URL: process.env.REACT_APP_SOCKET_URL || 'https://your-staging-api.com',
    DEBUG: process.env.REACT_APP_DEBUG === 'true' || false,
    ENVIRONMENT: 'staging'
  }
};

const environment = process.env.NODE_ENV || 'development';
export default config[environment];
