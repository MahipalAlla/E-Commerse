package com.ecommerce.service;

import com.ecommerce.dto.OrderCalculation;
import com.ecommerce.model.CartItem;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CalculationService {
    
    private static final double TAX_RATE = 0.08; // 8% tax
    private static final double SHIPPING_FLAT_RATE = 9.99;
    private static final double FREE_SHIPPING_THRESHOLD = 100.0;
    
    public OrderCalculation calculateOrder(List<CartItem> cartItems) {
        double subtotal = cartItems.stream()
            .mapToDouble(item -> item.getProduct().getPrice() * item.getQuantity())
            .sum();
        
        double shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0.0 : SHIPPING_FLAT_RATE;
        double tax = subtotal * TAX_RATE;
        double discount = calculateDiscount(subtotal);
        double total = subtotal + tax + shipping - discount;
        
        return new OrderCalculation(
            Math.round(subtotal * 100.0) / 100.0,
            Math.round(tax * 100.0) / 100.0,
            Math.round(shipping * 100.0) / 100.0,
            Math.round(discount * 100.0) / 100.0,
            Math.round(total * 100.0) / 100.0
        );
    }
    
    private double calculateDiscount(double subtotal) {
        if (subtotal >= 500) {
            return subtotal * 0.10; // 10% discount for orders over $500
        } else if (subtotal >= 200) {
            return subtotal * 0.05; // 5% discount for orders over $200
        }
        return 0.0;
    }
}
