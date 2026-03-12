ok
# 🛍️ TechStore - Premium E-Commerce Platform

<div align="center">

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=java)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen?style=for-the-badge&logo=spring)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**A modern, full-stack e-commerce application featuring payment gateway integration, smart location system, and beautiful UI**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [API Documentation](#-api-documentation) • [Tech Stack](#-tech-stack)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

TechStore is a comprehensive e-commerce platform built with Spring Boot and modern web technologies. It provides a complete shopping experience with 85+ products, payment processing, order management, and a beautiful gradient UI.

### Key Highlights

- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 🛒 **85+ Products** - Comprehensive catalog across 11 categories
- 💳 **Payment Gateway** - Integrated payment processing system
- 📍 **Smart Location** - Cascading country/state/city dropdowns
- 🧮 **Auto Calculations** - Tax, shipping, and discount automation
- 📱 **Responsive Design** - Works perfectly on all devices

---

## ✨ Features

### 🎠 Hero Slider
- 4 stunning promotional slides with auto-rotation
- Smooth fade transitions every 5 seconds
- Manual navigation with arrows and dots
- Gradient backgrounds for each slide

### 🛍️ Product Catalog (85+ Items)

| Category | Count | Examples |
|----------|-------|----------|
| 💻 Laptops & Computers | 6 | MacBook Pro, Dell XPS, HP Spectre |
| 📱 Smartphones & Tablets | 8 | iPhone 15, Samsung Galaxy S24, iPad Pro |
| 🎧 Audio & Headphones | 8 | Sony WH-1000XM5, AirPods Pro, Bose QC45 |
| 🎮 Gaming Consoles | 8 | PS5, Xbox Series X, Nintendo Switch |
| ⌨️ Gaming Peripherals | 7 | Razer, Logitech, Corsair |
| 🏠 Smart Home & IoT | 10 | Echo Dot, Nest Hub, Ring Doorbell |
| ⌚ Wearables & Fitness | 7 | Apple Watch, Galaxy Watch, Fitbit |
| 📷 Cameras & Photography | 5 | Canon EOS, Sony A7, GoPro |
| 🖥️ Monitors & Displays | 5 | LG 4K, Samsung Odyssey, ASUS ROG |
| 💾 Storage & Accessories | 11 | SSDs, Chargers, Keyboards, Mice |
| 👕 Fashion & Apparel | 10 | Nike, Adidas, Under Armour T-shirts |

### 💳 Payment Gateway

- **Multiple Payment Methods**
  - Credit Card
  - Debit Card
  - PayPal
- **Card Features**
  - Auto-formatting (spaces every 4 digits)
  - Expiry date validation (MM/YY)
  - CVV security
  - Unique transaction ID generation

### 📍 Smart Location System

```
Country (10 options) → State/Province (Dynamic) → City (Dynamic)
```

- 🇺🇸 United States, 🇨🇦 Canada, 🇬🇧 UK, 🇦🇺 Australia
- 🇩🇪 Germany, 🇫🇷 France, 🇮🇳 India, 🇯🇵 Japan
- 🇨🇳 China, 🇧🇷 Brazil

### 🧮 Order Calculations

| Component | Details |
|-----------|---------|
| **Subtotal** | Sum of all cart items |
| **Tax** | 8% on subtotal |
| **Shipping** | $9.99 flat rate (FREE over $100) |
| **Discounts** | 5% off $200+ / 10% off $500+ |
| **Total** | Real-time calculation |

### 👤 User Management

- Complete shipping information capture
- User data persistence
- Order history tracking
- Profile management

---

## 🎬 Demo

### Application Flow

1. **Browse Products** → Search and filter 85+ items
2. **Add to Cart** → Real-time cart updates
3. **View Cart** → See detailed calculations
4. **Checkout** → Fill shipping details with smart dropdowns
5. **Payment** → Enter card information
6. **Confirmation** → Receive transaction ID and order details
7. **Track Orders** → View complete order history

### Screenshots

```
┌─────────────────────────────────────┐
│  🎠 Hero Slider (4 Promotional)     │
├─────────────────────────────────────┤
│  🔍 Search Bar                      │
├─────────────────────────────────────┤
│  📦 Product Grid (85+ Products)     │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐      │
│  │ 💻 │ │ 📱 │ │ 🎧 │ │ 🎮 │      │
│  └────┘ └────┘ └────┘ └────┘      │
└─────────────────────────────────────┘
```

---

## 🚀 Installation

### Prerequisites

- **Java 17** or higher
- **Maven 3.6+**
- **Git**

### Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/techstore-ecommerce.git
cd techstore-ecommerce

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

### Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| **Main Application** | http://localhost:8080 | - |
| **H2 Console** | http://localhost:8080/h2-console | Username: `sa`<br>Password: *(empty)* |

**H2 Database Configuration:**
```properties
JDBC URL: jdbc:h2:mem:ecommerce
Driver: org.h2.Driver
```

---

## 📖 Usage

### For Customers

1. **Browse Products**
   ```
   Navigate to http://localhost:8080
   Use search bar to filter products
   ```

2. **Shopping**
   ```
   Click "Add to Cart" on desired products
   View cart to see calculations
   Proceed to checkout
   ```

3. **Checkout Process**
   ```
   Fill shipping information
   Select country → state → city
   Enter payment details
   Place order
   ```

4. **Order Tracking**
   ```
   Click "My Orders" button
   View order history with details
   ```

### For Developers

#### Add New Products

```java
// In DataInitializer.java
new Product(null, "Product Name", "Description", 99.99, 50)
```

#### Modify Calculations

```java
// In CalculationService.java
private static final double TAX_RATE = 0.08; // 8% tax
private static final double SHIPPING_FLAT_RATE = 9.99;
private static final double FREE_SHIPPING_THRESHOLD = 100.0;
```

---

## 📚 API Documentation

### Products API

```http
GET    /api/products           # Get all products
GET    /api/products/{id}      # Get product by ID
POST   /api/products           # Create new product
PUT    /api/products/{id}      # Update product
DELETE /api/products/{id}      # Delete product
```

**Example Response:**
```json
{
  "id": 1,
  "name": "MacBook Pro 16\"",
  "description": "Apple M2 Pro chip, 16GB RAM, 512GB SSD",
  "price": 2499.99,
  "stock": 15
}
```

### Cart API

```http
GET    /api/cart/{userId}      # Get user's cart
POST   /api/cart               # Add item to cart
DELETE /api/cart/{id}          # Remove item from cart
```

**Add to Cart Request:**
```json
{
  "productId": 1,
  "quantity": 1,
  "userId": "user123"
}
```

### Orders API

```http
POST   /api/orders                    # Create order
GET    /api/orders/user/{userId}      # Get user's orders
GET    /api/orders/{id}               # Get order by ID
```

### Checkout API

```http
GET    /api/checkout/calculate/{userId}  # Calculate order totals
POST   /api/checkout/process             # Process payment
```

**Checkout Request:**
```json
{
  "userId": "user123",
  "userDetails": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "New York",
    "zipCode": "10001",
    "country": "United States"
  },
  "paymentDetails": {
    "paymentMethod": "credit-card",
    "cardNumber": "4111111111111111",
    "cardName": "John Doe",
    "expiryDate": "12/25",
    "cvv": "123"
  }
}
```

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend Layer                       │
│  HTML5 + CSS3 + Vanilla JavaScript                      │
│  - Hero Slider  - Product Grid  - Checkout Form         │
└────────────────────┬────────────────────────────────────┘
                     │ REST API (JSON)
┌────────────────────▼────────────────────────────────────┐
│                  Controller Layer                        │
│  @RestController - Handle HTTP Requests                 │
│  - ProductController  - CartController                   │
│  - OrderController    - CheckoutController               │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                   Service Layer                          │
│  @Service - Business Logic                              │
│  - ProductService     - CartService                      │
│  - OrderService       - PaymentService                   │
│  - CalculationService - UserService                      │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                 Repository Layer                         │
│  @Repository - Data Access (Spring Data JPA)            │
│  - ProductRepository  - CartItemRepository               │
│  - OrderRepository    - PaymentRepository                │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                   H2 Database                            │
│  In-Memory Database                                      │
│  Tables: Product, CartItem, Order, OrderItem,           │
│          Payment, User                                   │
└─────────────────────────────────────────────────────────┘
```

### Design Patterns

- **MVC Pattern** - Model-View-Controller architecture
- **Repository Pattern** - Data access abstraction
- **Service Layer Pattern** - Business logic separation
- **DTO Pattern** - Data transfer objects (Java Records)
- **Dependency Injection** - Spring IoC container

---

## 🛠️ Tech Stack

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 | Programming Language |
| Spring Boot | 3.2.0 | Application Framework |
| Spring Data JPA | 3.2.0 | Data Persistence |
| Hibernate | 6.3.1 | ORM Framework |
| H2 Database | 2.2.224 | In-Memory Database |
| Maven | 3.6+ | Build Tool |

### Frontend

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling (Gradients, Flexbox, Grid) |
| JavaScript (ES6+) | Interactivity |
| Fetch API | HTTP Requests |

### Java 17 Features Used

- ✅ **Records** - Immutable DTOs
- ✅ **Enhanced Switch** - Pattern matching
- ✅ **Text Blocks** - Multi-line strings
- ✅ **Sealed Classes** - Restricted inheritance
- ✅ **Pattern Matching** - instanceof improvements

---

## 📁 Project Structure

```
techstore-ecommerce/
├── src/
│   ├── main/
│   │   ├── java/com/ecommerce/
│   │   │   ├── controller/          # REST Controllers
│   │   │   │   ├── ProductController.java
│   │   │   │   ├── CartController.java
│   │   │   │   ├── OrderController.java
│   │   │   │   ├── CheckoutController.java
│   │   │   │   └── UserController.java
│   │   │   ├── service/              # Business Logic
│   │   │   │   ├── ProductService.java
│   │   │   │   ├── CartService.java
│   │   │   │   ├── OrderService.java
│   │   │   │   ├── PaymentService.java
│   │   │   │   ├── CalculationService.java
│   │   │   │   └── UserService.java
│   │   │   ├── repository/           # Data Access
│   │   │   │   ├── ProductRepository.java
│   │   │   │   ├── CartItemRepository.java
│   │   │   │   ├── OrderRepository.java
│   │   │   │   ├── PaymentRepository.java
│   │   │   │   └── UserRepository.java
│   │   │   ├── model/                # Entities
│   │   │   │   ├── Product.java
│   │   │   │   ├── CartItem.java
│   │   │   │   ├── Order.java
│   │   │   │   ├── OrderItem.java
│   │   │   │   ├── Payment.java
│   │   │   │   ├── User.java
│   │   │   │   └── OrderStatus.java
│   │   │   ├── dto/                  # Data Transfer Objects
│   │   │   │   ├── CartRequest.java
│   │   │   │   ├── OrderRequest.java
│   │   │   │   ├── CheckoutRequest.java
│   │   │   │   ├── UserDetailsDto.java
│   │   │   │   ├── PaymentDetailsDto.java
│   │   │   │   └── OrderCalculation.java
│   │   │   ├── config/               # Configuration
│   │   │   │   └── DataInitializer.java
│   │   │   └── EcommerceApplication.java
│   │   └── resources/
│   │       ├── static/               # Frontend Files
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── app.js
│   │       └── application.properties
│   └── test/                         # Test Files
├── pom.xml                           # Maven Configuration
├── README.md                         # Documentation
└── .gitignore                        # Git Ignore Rules
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow Java naming conventions
- Write meaningful commit messages
- Add comments for complex logic
- Update README for new features
- Test before submitting PR

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 TechStore

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- Spring Boot Team for the amazing framework
- H2 Database for in-memory database solution
- All open-source contributors

---

## 📊 Project Stats

- **Total Lines of Code**: 3000+
- **Total Features**: 15+
- **Products**: 85+
- **API Endpoints**: 12+
- **Categories**: 11
- **Payment Methods**: 3

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

Made with ❤️ using Spring Boot and Java 17

[Back to Top](#-techstore---premium-e-commerce-platform)

</div>
