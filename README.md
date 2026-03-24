# 🎁 GiftShop - Full-Stack E-Commerce Application

A modern multi-container e-commerce application built with React, Node.js, Express, MongoDB, and Docker.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Database      │
│   (React)       │◄──►│   (Node.js)    │◄──►│   (MongoDB)     │
│   Port: 3001    │    │   Port: 3000    │    │   Port: 27017   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## ✨ Features

### 🛍️ Product Management
- **Product Listing**: Browse beautiful gift items with modern UI
- **Product Categories**: Toys, Food, Flowers, Accessories, Electronics, Jewelry, Beauty, Cards
- **Real-time Data**: Products stored and fetched from MongoDB
- **Responsive Design**: Works perfectly on all devices

### 🛒 Shopping Cart
- **Add to Cart**: Easy one-click cart addition
- **Cart Management**: View, update, and remove items
- **Price Calculation**: Automatic total calculation
- **Persistent Session**: Cart maintained during browsing

### 💳 Order System
- **Checkout Process**: Simple and intuitive checkout flow
- **Order Management**: Complete order tracking system
- **Customer Information**: Secure data handling
- **Order History**: View past orders

### 🔗 API Endpoints

#### Products API
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create new product
- `GET /api/products/:id` - Get specific product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

#### Users API
- `GET /api/users` - Fetch all users
- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get specific user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

#### Orders API
- `POST /api/orders` - Place new order
- `GET /api/orders` - Fetch all orders

## 🐳 Docker Setup

### Multi-Container Architecture
- **Frontend Container**: React development server
- **Backend Container**: Node.js with Express
- **Database Container**: MongoDB with persistent storage

### Docker Features
- ✅ **Volume Mounting**: Persistent data storage
- ✅ **Environment Variables**: Configurable settings
- ✅ **Network Isolation**: Secure inter-container communication
- ✅ **Auto-restart**: Development-friendly hot reloading

## 🚀 Getting Started

### Prerequisites
- Docker Desktop installed
- Git for cloning

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd multi-container-app
   ```

2. **Start Development Environment**
   ```bash
   docker-compose up --build
   ```

3. **Access the Application**
   - **Frontend**: http://localhost:3001
   - **Backend API**: http://localhost:3000
   - **Database**: localhost:27017

### Production Deployment

1. **Build Production Images**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build
   ```

2. **Access Production Application**
   - **Frontend**: http://localhost:80 (Nginx + React)
   - **Backend API**: http://localhost:3000

## 📁 Project Structure

```
multi-container-app/
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── App.js           # Main React Component
│   │   └── ...              # Other React files
│   ├── public/
│   ├── Dockerfile           # Development Dockerfile
│   ├── Dockerfile.prod      # Production Dockerfile
│   └── nginx.conf          # Nginx Configuration
├── backend/                  # Node.js Backend
│   ├── app.js              # Express Server
│   ├── Dockerfile
│   ├── package.json
│   └── ...                # Backend files
├── docker-compose.yml        # Development Configuration
├── docker-compose.prod.yml   # Production Configuration
└── README.md               # This File
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **CSS-in-JS** - Inline styling with animations
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Production web server
- **Git** - Version control

## 🎨 UI Features

### Modern Design Elements
- **Glassmorphism**: Frosted glass effects
- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: CSS keyframe animations
- **Hover Effects**: Interactive feedback
- **Loading States**: Professional loading indicators

### User Experience
- **Intuitive Navigation**: Clear menu structure
- **Cart Badge**: Real-time item count
- **Responsive Layout**: Adapts to screen size
- **Error Handling**: Graceful error messages

## 📊 Sample Products

The application comes pre-seeded with 8 sample products:

1. **Teddy Bear** - ₹499 (Toys)
2. **Chocolate Box** - ₹299 (Food)
3. **Flower Bouquet** - ₹799 (Flowers)
4. **Watch** - ₹1,999 (Accessories)
5. **Photo Frame** - ₹199 (Electronics)
6. **Jewelry Set** - ₹1,499 (Jewelry)
7. **Perfume** - ₹899 (Beauty)
8. **Greeting Card** - ₹99 (Cards)

## 🔧 Configuration

### Environment Variables
- `MONGO_URI` - MongoDB connection string
- `NODE_ENV` - Environment mode (development/production)
- `REACT_APP_API_URL` - Frontend API endpoint

### Docker Volumes
- `mongo_data` - Persistent MongoDB storage
- `./backend:/app` - Backend code mounting for development

## 🧪 Development Workflow

### Making Changes
1. **Frontend Changes**: Edit files in `frontend/src/`
2. **Backend Changes**: Edit files in `backend/`
3. **Auto-reload**: Containers restart automatically

### Adding New Features
1. **Backend**: Add new API endpoints in `backend/app.js`
2. **Frontend**: Create new components in `frontend/src/`
3. **Styling**: Use inline styles for consistency

## 🐛 Troubleshooting

### Common Issues

1. **Port Conflicts**
   - Ensure ports 3000, 3001, and 27017 are available
   - Modify ports in docker-compose.yml if needed

2. **MongoDB Connection**
   - Check if MongoDB container is running
   - Verify network connectivity between containers

3. **Build Failures**
   - Clear Docker cache: `docker system prune -a`
   - Rebuild: `docker-compose up --build --force-recreate`

### Debug Commands
```bash
# View container logs
docker-compose logs frontend
docker-compose logs backend
docker-compose logs mongo

# Access container shell
docker-compose exec backend sh
docker-compose exec frontend sh
```

## 📈 Performance Features

### Frontend Optimizations
- **Code Splitting**: Lazy loading components
- **Inline Styles**: No CSS file dependencies
- **React Hooks**: Efficient state management

### Backend Optimizations
- **Database Indexing**: Optimized queries
- **Error Handling**: Comprehensive error management
- **CORS Enabled**: Cross-origin requests supported

### Production Optimizations
- **Nginx**: Static file serving
- **Multi-stage Builds**: Optimized Docker images
- **Environment Variables**: Secure configuration

## 🚀 Future Enhancements

### Planned Features
- [ ] **User Authentication**: Login/signup system
- [ ] **Search & Filter**: Product search functionality
- [ ] **Payment Integration**: Stripe/PayPal support
- [ ] **Admin Dashboard**: Product management interface
- [ ] **Order Tracking**: Real-time order status
- [ ] **Reviews & Ratings**: Customer feedback system

### Technical Improvements
- [ ] **Testing Suite**: Unit and integration tests
- [ ] **CI/CD Pipeline**: Automated deployment
- [ ] **Monitoring**: Application performance tracking
- [ ] **Security**: Enhanced authentication and authorization

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review container logs
3. Verify Docker installation
4. Check port availability

---

**🎉 Happy Shopping with GiftShop!**

Built with ❤️ using modern web technologies and containerization best practices.
