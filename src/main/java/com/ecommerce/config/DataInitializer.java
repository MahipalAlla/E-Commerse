package com.ecommerce.config;

import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {
    private final ProductRepository productRepository;
    
    public DataInitializer(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }
    
    @Override
    public void run(String... args) {
        productRepository.saveAll(List.of(
            // Electronics
            new Product(null, "MacBook Pro 16\"", "Apple M2 Pro chip, 16GB RAM, 512GB SSD", 2499.99, 15),
            new Product(null, "iPhone 15 Pro", "256GB, Titanium Blue, A17 Pro chip", 1199.99, 30),
            new Product(null, "Samsung Galaxy S24", "128GB, Phantom Black, Latest Android", 899.99, 25),
            new Product(null, "iPad Air", "10.9-inch, 64GB, Wi-Fi, Space Gray", 599.99, 20),
            new Product(null, "Sony WH-1000XM5", "Wireless Noise-Canceling Headphones", 399.99, 40),
            new Product(null, "AirPods Pro", "2nd Generation with MagSafe Charging", 249.99, 50),
            new Product(null, "Dell XPS 15", "Intel i7, 16GB RAM, 1TB SSD, 4K Display", 1899.99, 12),
            new Product(null, "LG 27\" 4K Monitor", "UHD IPS Display, HDR10, USB-C", 449.99, 18),
            
            // Gaming
            new Product(null, "PlayStation 5", "Console with DualSense Controller", 499.99, 8),
            new Product(null, "Xbox Series X", "1TB SSD, 4K Gaming Console", 499.99, 10),
            new Product(null, "Nintendo Switch OLED", "White, 64GB Internal Storage", 349.99, 22),
            new Product(null, "Logitech G Pro X", "Wireless Gaming Headset", 199.99, 35),
            new Product(null, "Razer DeathAdder V3", "Wireless Gaming Mouse", 149.99, 45),
            new Product(null, "Corsair K95 RGB", "Mechanical Gaming Keyboard", 199.99, 28),
            
            // Smart Home
            new Product(null, "Amazon Echo Dot", "5th Gen Smart Speaker with Alexa", 49.99, 100),
            new Product(null, "Google Nest Hub", "7-inch Smart Display", 99.99, 60),
            new Product(null, "Ring Video Doorbell", "1080p HD Video, Motion Detection", 99.99, 40),
            new Product(null, "Philips Hue Starter Kit", "4 Smart LED Bulbs + Bridge", 199.99, 35),
            
            // Wearables
            new Product(null, "Apple Watch Series 9", "GPS, 45mm, Midnight Aluminum", 429.99, 25),
            new Product(null, "Samsung Galaxy Watch 6", "44mm, Graphite, Fitness Tracking", 329.99, 30),
            new Product(null, "Fitbit Charge 6", "Advanced Fitness Tracker", 159.99, 50),
            
            // Accessories
            new Product(null, "Anker PowerCore 20K", "20000mAh Portable Charger", 49.99, 80),
            new Product(null, "Belkin USB-C Hub", "7-in-1 Multiport Adapter", 79.99, 55),
            new Product(null, "SanDisk 1TB SSD", "Extreme Portable External SSD", 129.99, 45),
            new Product(null, "Logitech MX Master 3S", "Wireless Performance Mouse", 99.99, 40)
        ));
    }
}
