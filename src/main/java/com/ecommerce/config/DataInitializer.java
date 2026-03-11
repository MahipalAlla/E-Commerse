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
            new Product(null, "Laptop", "High-performance laptop", 999.99, 10),
            new Product(null, "Smartphone", "Latest smartphone", 699.99, 20),
            new Product(null, "Headphones", "Wireless headphones", 149.99, 30),
            new Product(null, "Keyboard", "Mechanical keyboard", 89.99, 15),
            new Product(null, "Mouse", "Gaming mouse", 49.99, 25)
        ));
    }
}
