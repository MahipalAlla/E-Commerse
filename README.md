# Basic E-Commerce Application

A full-stack e-commerce application built with Spring Boot (Java 17) and vanilla JavaScript.

## Features

- Browse products
- Add items to shopping cart
- Place orders
- Admin product management (via REST APIs)
- H2 in-memory database
- RESTful API architecture

## Tech Stack

**Backend:**
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database
- Lombok

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript

## Architecture

- **Controller Layer**: REST API endpoints
- **Service Layer**: Business logic
- **Repository Layer**: Data access with JPA

## Getting Started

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

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Cart
- `GET /api/cart/{userId}` - Get user's cart
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/{id}` - Remove item from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/{userId}` - Get user's orders
- `GET /api/orders/{id}` - Get order by ID

## Sample Data

The application initializes with 5 sample products on startup.

## Java 17 Features Used

- Records for DTOs
- Enhanced switch expressions
- Modern language features

## License

MIT
