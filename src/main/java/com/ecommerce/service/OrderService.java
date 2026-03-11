package com.ecommerce.service;

import com.ecommerce.dto.OrderRequest;
import com.ecommerce.model.*;
import com.ecommerce.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final CartService cartService;
    private final CalculationService calculationService;
    
    public OrderService(OrderRepository orderRepository, CartService cartService, CalculationService calculationService) {
        this.orderRepository = orderRepository;
        this.cartService = cartService;
        this.calculationService = calculationService;
    }
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        List<CartItem> cartItems = cartService.getCartItems(request.userId());
        
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }
        
        List<OrderItem> orderItems = cartItems.stream()
            .map(ci -> new OrderItem(null, ci.getProduct(), ci.getQuantity(), ci.getProduct().getPrice()))
            .collect(Collectors.toList());
        
        double total = orderItems.stream()
            .mapToDouble(oi -> oi.getPrice() * oi.getQuantity())
            .sum();
        
        Order order = new Order();
        order.setUserId(request.userId());
        order.setItems(orderItems);
        order.setTotalAmount(total);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);
        
        Order savedOrder = orderRepository.save(order);
        cartService.clearCart(request.userId());
        
        return savedOrder;
    }
    
    @Transactional
    public Order createOrderWithCalculation(String userId) {
        List<CartItem> cartItems = cartService.getCartItems(userId);
        
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }
        
        var calculation = calculationService.calculateOrder(cartItems);
        
        List<OrderItem> orderItems = cartItems.stream()
            .map(ci -> new OrderItem(null, ci.getProduct(), ci.getQuantity(), ci.getProduct().getPrice()))
            .collect(Collectors.toList());
        
        Order order = new Order();
        order.setUserId(userId);
        order.setItems(orderItems);
        order.setTotalAmount(calculation.total());
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.CONFIRMED);
        
        Order savedOrder = orderRepository.save(order);
        cartService.clearCart(userId);
        
        return savedOrder;
    }
    
    public List<Order> getUserOrders(String userId) {
        return orderRepository.findByUserId(userId);
    }
    
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found"));
    }
}
