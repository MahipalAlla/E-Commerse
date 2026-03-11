package com.ecommerce.service;

import com.ecommerce.dto.PaymentDetailsDto;
import com.ecommerce.model.Order;
import com.ecommerce.model.Payment;
import com.ecommerce.repository.PaymentRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepository;
    
    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }
    
    public Payment processPayment(Order order, PaymentDetailsDto paymentDetails) {
        // Simulate payment processing
        String transactionId = "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        String cardLastFour = paymentDetails.cardNumber().substring(paymentDetails.cardNumber().length() - 4);
        
        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setPaymentMethod(paymentDetails.paymentMethod());
        payment.setTransactionId(transactionId);
        payment.setAmount(order.getTotalAmount());
        payment.setStatus("SUCCESS");
        payment.setPaymentDate(LocalDateTime.now());
        payment.setCardLastFour(cardLastFour);
        
        return paymentRepository.save(payment);
    }
}
