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
            // Electronics - Laptops & Computers
            new Product(null, "MacBook Pro 16\"", "Apple M2 Pro chip, 16GB RAM, 512GB SSD", 2499.99, 15),
            new Product(null, "MacBook Air M2", "13-inch, 8GB RAM, 256GB SSD, Midnight", 1199.99, 20),
            new Product(null, "Dell XPS 15", "Intel i7, 16GB RAM, 1TB SSD, 4K Display", 1899.99, 12),
            new Product(null, "HP Spectre x360", "Intel i7, 16GB RAM, 512GB SSD, Convertible", 1599.99, 10),
            new Product(null, "Lenovo ThinkPad X1", "Intel i7, 16GB RAM, 512GB SSD, Business Laptop", 1799.99, 8),
            new Product(null, "ASUS ROG Zephyrus", "AMD Ryzen 9, RTX 4070, 32GB RAM, Gaming Laptop", 2299.99, 6),
            
            // Smartphones & Tablets
            new Product(null, "iPhone 15 Pro Max", "256GB, Titanium Blue, A17 Pro chip", 1199.99, 30),
            new Product(null, "iPhone 15", "128GB, Pink, Latest iOS", 799.99, 40),
            new Product(null, "Samsung Galaxy S24 Ultra", "256GB, Titanium Gray, S Pen included", 1299.99, 25),
            new Product(null, "Samsung Galaxy S24", "128GB, Phantom Black, Latest Android", 899.99, 35),
            new Product(null, "Google Pixel 8 Pro", "256GB, Obsidian, Best Camera Phone", 999.99, 20),
            new Product(null, "iPad Pro 12.9\"", "256GB, Wi-Fi, M2 chip, Space Gray", 1099.99, 18),
            new Product(null, "iPad Air", "10.9-inch, 64GB, Wi-Fi, Space Gray", 599.99, 25),
            new Product(null, "Samsung Galaxy Tab S9", "11-inch, 128GB, Graphite", 799.99, 15),
            
            // Audio & Headphones
            new Product(null, "Sony WH-1000XM5", "Wireless Noise-Canceling Headphones, Black", 399.99, 40),
            new Product(null, "AirPods Pro 2nd Gen", "Active Noise Cancellation, MagSafe Charging", 249.99, 50),
            new Product(null, "AirPods Max", "Over-ear, Spatial Audio, Silver", 549.99, 15),
            new Product(null, "Bose QuietComfort 45", "Wireless Headphones, Noise Canceling", 329.99, 30),
            new Product(null, "Sony WF-1000XM5", "True Wireless Earbuds, Premium Sound", 299.99, 35),
            new Product(null, "Beats Studio Pro", "Wireless Over-Ear Headphones", 349.99, 25),
            new Product(null, "JBL Flip 6", "Portable Bluetooth Speaker, Waterproof", 129.99, 60),
            new Product(null, "Sonos One", "Smart Speaker with Alexa, Black", 219.99, 40),
            
            // Gaming Consoles & Accessories
            new Product(null, "PlayStation 5", "Console with DualSense Controller", 499.99, 8),
            new Product(null, "PlayStation 5 Digital", "Digital Edition Console", 449.99, 10),
            new Product(null, "Xbox Series X", "1TB SSD, 4K Gaming Console", 499.99, 10),
            new Product(null, "Xbox Series S", "512GB SSD, Compact Console", 299.99, 15),
            new Product(null, "Nintendo Switch OLED", "White, 64GB Internal Storage", 349.99, 22),
            new Product(null, "Nintendo Switch Lite", "Turquoise, Portable Gaming", 199.99, 30),
            new Product(null, "Meta Quest 3", "VR Headset, 128GB, Mixed Reality", 499.99, 12),
            new Product(null, "Steam Deck", "512GB, Handheld Gaming PC", 649.99, 8),
            
            // Gaming Peripherals
            new Product(null, "Logitech G Pro X", "Wireless Gaming Headset", 199.99, 35),
            new Product(null, "Razer DeathAdder V3", "Wireless Gaming Mouse", 149.99, 45),
            new Product(null, "Logitech G502 X", "Wireless Gaming Mouse, RGB", 159.99, 40),
            new Product(null, "Corsair K95 RGB", "Mechanical Gaming Keyboard", 199.99, 28),
            new Product(null, "Razer BlackWidow V4", "Mechanical Gaming Keyboard, RGB", 229.99, 25),
            new Product(null, "SteelSeries Apex Pro", "Adjustable Mechanical Keyboard", 199.99, 20),
            new Product(null, "Elgato Stream Deck", "15 Keys, Content Creation Controller", 149.99, 30),
            
            // Smart Home & IoT
            new Product(null, "Amazon Echo Dot 5th Gen", "Smart Speaker with Alexa, Charcoal", 49.99, 100),
            new Product(null, "Amazon Echo Show 10", "10.1\" HD Display, Motion Tracking", 249.99, 40),
            new Product(null, "Google Nest Hub 2nd Gen", "7-inch Smart Display", 99.99, 60),
            new Product(null, "Google Nest Hub Max", "10-inch Smart Display with Camera", 229.99, 35),
            new Product(null, "Ring Video Doorbell Pro", "1080p HD Video, Motion Detection", 249.99, 40),
            new Product(null, "Ring Indoor Cam", "1080p HD Security Camera", 59.99, 80),
            new Product(null, "Philips Hue Starter Kit", "4 Smart LED Bulbs + Bridge", 199.99, 35),
            new Product(null, "Philips Hue Light Strip", "2m RGB LED Strip, Smart Control", 79.99, 50),
            new Product(null, "Nest Learning Thermostat", "Smart Temperature Control", 249.99, 25),
            new Product(null, "TP-Link Kasa Smart Plug", "4-Pack, Voice Control Compatible", 39.99, 100),
            
            // Wearables & Fitness
            new Product(null, "Apple Watch Series 9", "GPS, 45mm, Midnight Aluminum", 429.99, 25),
            new Product(null, "Apple Watch Ultra 2", "49mm, Titanium, Adventure Ready", 799.99, 15),
            new Product(null, "Samsung Galaxy Watch 6", "44mm, Graphite, Fitness Tracking", 329.99, 30),
            new Product(null, "Samsung Galaxy Watch 6 Classic", "47mm, Black, Rotating Bezel", 429.99, 20),
            new Product(null, "Fitbit Charge 6", "Advanced Fitness Tracker", 159.99, 50),
            new Product(null, "Garmin Forerunner 265", "GPS Running Watch, AMOLED Display", 449.99, 18),
            new Product(null, "Oura Ring Gen 3", "Smart Ring, Sleep & Health Tracking", 299.99, 25),
            
            // Cameras & Photography
            new Product(null, "Canon EOS R6 Mark II", "Mirrorless Camera Body", 2499.99, 8),
            new Product(null, "Sony A7 IV", "Full-Frame Mirrorless Camera", 2499.99, 10),
            new Product(null, "GoPro Hero 12 Black", "Action Camera, 5.3K Video", 399.99, 30),
            new Product(null, "DJI Mini 4 Pro", "Drone with 4K Camera", 759.99, 15),
            new Product(null, "Insta360 X3", "360° Action Camera", 449.99, 20),
            
            // Monitors & Displays
            new Product(null, "LG 27\" 4K Monitor", "UHD IPS Display, HDR10, USB-C", 449.99, 18),
            new Product(null, "Dell UltraSharp 32\"", "4K USB-C Hub Monitor", 699.99, 12),
            new Product(null, "Samsung Odyssey G9", "49\" Curved Gaming Monitor, 240Hz", 1299.99, 6),
            new Product(null, "ASUS ROG Swift", "27\" 1440p, 360Hz Gaming Monitor", 699.99, 10),
            new Product(null, "BenQ PD3220U", "32\" 4K Designer Monitor", 899.99, 8),
            
            // Storage & Accessories
            new Product(null, "Anker PowerCore 20K", "20000mAh Portable Charger", 49.99, 80),
            new Product(null, "Anker 747 Charger", "150W GaN Prime Charger", 109.99, 60),
            new Product(null, "Belkin USB-C Hub", "7-in-1 Multiport Adapter", 79.99, 55),
            new Product(null, "SanDisk 1TB SSD", "Extreme Portable External SSD", 129.99, 45),
            new Product(null, "Samsung T7 Shield", "2TB Portable SSD, Rugged", 199.99, 35),
            new Product(null, "WD My Passport 5TB", "Portable External Hard Drive", 129.99, 40),
            new Product(null, "Logitech MX Master 3S", "Wireless Performance Mouse", 99.99, 40),
            new Product(null, "Logitech MX Keys", "Wireless Keyboard, Backlit", 119.99, 35),
            new Product(null, "Apple Magic Keyboard", "with Touch ID, Space Gray", 149.99, 30),
            new Product(null, "Apple Magic Trackpad", "Multi-Touch Surface, Black", 149.99, 25),
            
            // Fashion - T-Shirts & Apparel
            new Product(null, "Nike Dri-FIT T-Shirt", "Men's Athletic Shirt, Black, Size M-XL", 29.99, 100),
            new Product(null, "Adidas Originals Tee", "Classic 3-Stripes T-Shirt, White", 34.99, 85),
            new Product(null, "Under Armour Tech Tee", "Performance T-Shirt, Navy Blue", 27.99, 90),
            new Product(null, "Champion Classic Tee", "Cotton Crew Neck, Gray", 24.99, 120),
            new Product(null, "Puma Essential Tee", "Logo T-Shirt, Red", 22.99, 95),
            new Product(null, "Levi's Graphic Tee", "Vintage Logo T-Shirt, Black", 32.99, 75),
            new Product(null, "Tommy Hilfiger Polo", "Classic Fit Polo Shirt, Navy", 49.99, 60),
            new Product(null, "Ralph Lauren Polo", "Custom Slim Fit, White", 89.99, 45),
            new Product(null, "H&M Basic Tee Pack", "3-Pack Cotton T-Shirts, Assorted", 19.99, 150),
            new Product(null, "Uniqlo Supima Tee", "Premium Cotton T-Shirt, Multiple Colors", 14.99, 200)
        ));
    }
}
