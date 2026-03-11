ok
# TechStore - Premium E-Commerce Application

A modern, full-stack e-commerce application built with Spring Boot (Java 17) and vanilla JavaScript featuring a beautiful gradient UI design.

## ✨ Features

### Frontend
- 🎨 Modern gradient UI with smooth animations
- 🔍 Real-time product search
- 🛒 Interactive shopping cart with live updates
- 📦 Order history tracking
- 📱 Fully responsive design
- 🎯 Toast notifications for user actions
- 💫 Smooth transitions and hover effects

### Backend
- ☕ Java 17 with modern features
- 🚀 Spring Boot 3.2.0
- 🗄️ Spring Data JPA with H2 Database
- 🔄 RESTful API architecture
- 📊 25+ premium products pre-loaded
- 🛡️ CORS enabled for frontend integration

## 🛍️ Product Categories

- **Electronics**: MacBook Pro, iPhone, Samsung Galaxy, iPad
- **Gaming**: PlayStation 5, Xbox Series X, Nintendo Switch
- **Audio**: Sony WH-1000XM5, AirPods Pro, Gaming Headsets
- **Smart Home**: Echo Dot, Nest Hub, Ring Doorbell, Philips Hue
- **Wearables**: Apple Watch, Galaxy Watch, Fitbit
- **Accessories**: Power Banks, USB Hubs, External SSDs, Mice

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Running the Application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### Access Points

- **Frontend**: http://localhost:8080
- **H2 Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:ecommerce`
  - Username: `sa`
  - Password: (leave empty)

## 🎯 API Endpoints

### Products
```
GET    /api/products       - Get all products
GET    /api/products/{id}  - Get product by ID
POST   /api/products       - Create product
PUT    /api/products/{id}  - Update product
DELETE /api/products/{id}  - Delete product
```

### Cart
```
GET    /api/cart/{userId}  - Get user's cart
POST   /api/cart           - Add item to cart
DELETE /api/cart/{id}      - Remove item from cart
```

### Orders
```
POST   /api/orders              - Create order
GET    /api/orders/user/{userId} - Get user's orders
GET    /api/orders/{id}         - Get order by ID
```

## 🏗️ Architecture

```
┌─────────────────┐
│   Frontend      │  HTML5, CSS3, Vanilla JS
│   (Static)      │  Modern gradient design
└────────┬────────┘
         │
         │ REST API
         │
┌────────▼────────┐
│   Controller    │  @RestController
│   Layer         │  Request handling
└────────┬────────┘
         │
┌────────▼────────┐
│   Service       │  Business logic
│   Layer         │  Transaction management
└────────┬────────┘
         │
┌────────▼────────┐
│   Repository    │  Spring Data JPA
│   Layer         │  Database operations
└────────┬────────┘
         │
┌────────▼────────┐
│   H2 Database   │  In-memory storage
└─────────────────┘
```

## 🎨 UI Features

- **Gradient Theme**: Purple to blue gradient throughout
- **Card-based Layout**: Modern product cards with hover effects
- **Responsive Grid**: Auto-adjusting product grid
- **Stock Indicators**: Visual badges for stock status
- **Smooth Animations**: Slide-in notifications and transitions
- **Search Functionality**: Real-time product filtering
- **Cart Management**: Add, remove, and checkout seamlessly

## 📦 Tech Stack

**Backend:**
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database
- Maven

**Frontend:**
- HTML5
- CSS3 (Gradients, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Fetch API

## 🔧 Java 17 Features Used

- Records for DTOs (`CartRequest`, `OrderRequest`)
- Enhanced switch expressions
- Modern language constructs
- Improved type inference

## 📝 Sample Data

The application comes pre-loaded with 25 premium products across multiple categories including electronics, gaming, smart home devices, wearables, and accessories.

## 🚀 Deployment

### Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## 📸 Screenshots

The application features:
- Modern gradient header with cart and orders buttons
- Product grid with search functionality
- Interactive shopping cart
- Order history tracking
- Toast notifications for user feedback

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🎓 Learning Objectives

This project demonstrates:
- Full-stack development with Spring Boot
- RESTful API design
- Modern frontend development
- Database integration with JPA
- Responsive UI design
- State management in vanilla JavaScript

---

Built with ❤️ using Spring Boot and Java 17
