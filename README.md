ok
# TechStore - Premium E-Commerce Application

A modern, full-stack e-commerce application built with Spring Boot (Java 17) and vanilla JavaScript featuring a beautiful gradient UI design, payment gateway, and comprehensive product catalog.

## ✨ Complete Features

### 🎨 Beautiful UI & Design
- **Hero Slider**: 4 stunning promotional slides with auto-rotation (5-second intervals)
  - Summer Sale promotion
  - Latest Tech showcase
  - Free Shipping offer
  - Gaming Zone highlight
- **Modern Gradient Theme**: Purple to blue gradients throughout
- **Smooth Animations**: Slide-up effects, hover transitions, toast notifications
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Card-based Layout**: Modern product cards with hover effects

### 🛍️ Massive Product Catalog (85+ Products)
- **Electronics - Laptops & Computers** (6 models): MacBook Pro, Dell XPS, HP Spectre, Lenovo ThinkPad, ASUS ROG
- **Smartphones & Tablets** (8 models): iPhone 15 series, Samsung Galaxy S24, Google Pixel, iPad Pro
- **Audio & Headphones** (8 models): Sony WH-1000XM5, AirPods Pro, Bose QC45, Beats Studio
- **Gaming Consoles** (8 models): PS5, Xbox Series X/S, Nintendo Switch, Meta Quest 3, Steam Deck
- **Gaming Peripherals** (7 models): Logitech, Razer, Corsair keyboards and mice
- **Smart Home & IoT** (10 models): Echo Dot, Nest Hub, Ring Doorbell, Philips Hue
- **Wearables & Fitness** (7 models): Apple Watch, Galaxy Watch, Fitbit, Garmin, Oura Ring
- **Cameras & Photography** (5 models): Canon EOS, Sony A7, GoPro, DJI drones
- **Monitors & Displays** (5 models): LG 4K, Dell UltraSharp, Samsung Odyssey gaming monitors
- **Storage & Accessories** (11 models): Anker chargers, SSDs, keyboards, mice
- **Fashion - Apparel** (10 models): Nike, Adidas, Under Armour, Champion t-shirts and polos

### 📍 Smart Location System
- **Country Selector**: 10 countries with flag emojis (🇺🇸 🇨🇦 🇬🇧 🇦🇺 🇩🇪 🇫🇷 🇮🇳 🇯🇵 🇨🇳 🇧🇷)
- **Dynamic State/Province Dropdown**: Auto-populates based on country selection
- **Dynamic City Dropdown**: Auto-populates based on state selection
- **Beautiful Custom Styling**: Gradient arrows and smooth transitions

### 💳 Payment Gateway Integration
- **Multiple Payment Methods**:
  - Credit Card
  - Debit Card
  - PayPal
- **Card Input Features**:
  - Auto-formatting for card numbers (spaces every 4 digits)
  - Expiry date formatting (MM/YY)
  - CVV validation
  - Cardholder name capture
- **Transaction Processing**:
  - Unique transaction ID generation
  - Payment status tracking
  - Secure payment confirmation

### 🧮 Advanced Order Calculations
- **Subtotal**: Sum of all cart items
- **Tax Calculation**: 8% tax rate
- **Smart Shipping**:
  - $9.99 flat rate
  - FREE shipping on orders over $100
- **Automatic Discounts**:
  - 5% off orders over $200
  - 10% off orders over $500
- **Real-time Total**: Updates as cart changes

### 👤 User Management
- **Shipping Information Capture**:
  - Full name
  - Email address
  - Phone number
  - Street address
  - Country, State, City (dropdowns)
  - ZIP/Postal code
- **User Data Persistence**: Saves user details for future orders
- **Order History**: Track all past orders with details

### 🛒 Shopping Experience
- **Real-time Search**: Filter products instantly
- **Stock Indicators**: Visual badges (In Stock / Low Stock)
- **Add to Cart**: One-click add with notifications
- **Cart Management**: View, update, remove items
- **Order Tracking**: Complete order history with status

### 🎯 Technical Features
- **RESTful API Architecture**: Clean separation of concerns
- **Spring Boot 3.2.0**: Latest framework features
- **Java 17**: Modern language features (Records, enhanced switch)
- **H2 Database**: In-memory database for development
- **JPA/Hibernate**: Object-relational mapping
- **Layered Architecture**: Controller → Service → Repository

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

### Checkout
```
GET    /api/checkout/calculate/{userId} - Calculate order totals
POST   /api/checkout/process            - Process payment and create order
```

### Users
```
GET    /api/users/{userId}  - Get user details
```

## 🏗️ Architecture

```
┌─────────────────┐
│   Frontend      │  HTML5, CSS3, Vanilla JS
│   (Static)      │  Hero Slider, Dropdowns, Forms
└────────┬────────┘
         │
         │ REST API
         │
┌────────▼────────┐
│   Controller    │  @RestController
│   Layer         │  Product, Cart, Order, Checkout, User
└────────┬────────┘
         │
┌────────▼────────┐
│   Service       │  Business Logic
│   Layer         │  Calculation, Payment, User Management
└────────┬────────┘
         │
┌────────▼────────┐
│   Repository    │  Spring Data JPA
│   Layer         │  Database Operations
└────────┬────────┘
         │
┌────────▼────────┐
│   H2 Database   │  In-memory Storage
│                 │  Products, Orders, Users, Payments
└─────────────────┘
```

## 📦 Tech Stack

**Backend:**
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database
- Maven

**Frontend:**
- HTML5
- CSS3 (Gradients, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Fetch API

## 🎨 UI Components

### Hero Slider
- 4 promotional slides with different gradients
- Auto-rotation every 5 seconds
- Manual navigation (arrows and dots)
- Smooth fade transitions

### Product Cards
- Gradient hover effects
- Stock status badges
- Price display
- Add to cart button

### Checkout Form
- Two-column layout
- Shipping information section
- Payment details section
- Order summary sidebar
- Form validation

### Success Modal
- Animated popup
- Transaction details
- Order confirmation
- Smooth transitions

## 🔧 Java 17 Features Used

- **Records**: DTOs (CartRequest, OrderRequest, UserDetailsDto, PaymentDetailsDto, OrderCalculation)
- **Enhanced Switch Expressions**: Modern syntax
- **Improved Type Inference**: Cleaner code
- **Modern Language Constructs**: Latest Java features

## 💡 Key Highlights

1. **85+ Products**: Comprehensive catalog across 11 categories
2. **Smart Calculations**: Automatic tax, shipping, and discount calculations
3. **Location Intelligence**: Cascading dropdowns for country/state/city
4. **Payment Processing**: Simulated payment gateway with transaction IDs
5. **Beautiful UI**: Modern gradient design with smooth animations
6. **Responsive**: Works on all devices
7. **Real-time Updates**: Live cart and calculation updates

## 🚀 Deployment

### Push to GitHub

```bash
# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/techstore-ecommerce.git
git branch -M main
git push -u origin main
```

## 📸 Features Showcase

The application includes:
- ✅ Hero slider with 4 promotional banners
- ✅ 85+ products across 11 categories
- ✅ Real-time product search
- ✅ Smart location dropdowns
- ✅ Payment gateway integration
- ✅ Order calculations (tax, shipping, discounts)
- ✅ User management system
- ✅ Order history tracking
- ✅ Success modal with transaction details
- ✅ Toast notifications
- ✅ Responsive design

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🎓 Learning Objectives

This project demonstrates:
- Full-stack development with Spring Boot
- RESTful API design and implementation
- Modern frontend development without frameworks
- Database integration with JPA/Hibernate
- Payment gateway integration
- Order calculation logic
- User management system
- Responsive UI design with CSS Grid and Flexbox
- State management in vanilla JavaScript
- Form validation and data handling

---

Built with ❤️ using Spring Boot, Java 17, and Modern Web Technologies

**Total Lines of Code**: 3000+  
**Total Features**: 15+  
**Products**: 85+  
**API Endpoints**: 12+
