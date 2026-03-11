package com.ecommerce.controller;

import com.ecommerce.dto.CheckoutRequest;
import com.ecommerce.dto.OrderCalculation;
import com.ecommerce.model.CartItem;
import com.ecommerce.model.Order;
import com.ecommerce.model.Payment;
import com.ecommerce.model.User;
import com.ecommerce.service.*;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/checkout")
@CrossOrigin(origins = "*")
public class CheckoutController {
    private final CartService cartService;
    private final OrderService orderService;
    private final UserService userService;
    private final PaymentService paymentService;
    private final CalculationService calculationService;
    
    public CheckoutController(CartService cartService, OrderService orderService, 
                            UserService userService, PaymentService paymentService,
                            CalculationService calculationService) {
        this.cartService = cartService;
        this.orderService = orderService;
        this.userService = userService;
        this.paymentService = paymentService;
        this.calculationService = calculationService;
    }
    
    @GetMapping("/calculate/{userId}")
    public OrderCalculation calculateOrder(@PathVariable String userId) {
        List<CartItem> cartItems = cartService.getCartItems(userId);
        return calculationService.calculateOrder(cartItems);
    }
    
    @PostMapping("/process")
    public Map<String, Object> processCheckout(@RequestBody CheckoutRequest request) {
        // Save user details
        User user = userService.saveOrUpdateUser(request.userId(), request.userDetails());
        
        // Create order
        Order order = orderService.createOrderWithCalculation(request.userId());
        
        // Process payment
        Payment payment = paymentService.processPayment(order, request.paymentDetails());
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("orderId", order.getId());
        response.put("transactionId", payment.getTransactionId());
        response.put("amount", payment.getAmount());
        response.put("message", "Order placed successfully!");
        
        return response;
    }
}
