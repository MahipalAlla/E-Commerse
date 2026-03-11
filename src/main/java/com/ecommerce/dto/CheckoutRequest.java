package com.ecommerce.dto;

public record CheckoutRequest(
    String userId,
    UserDetailsDto userDetails,
    PaymentDetailsDto paymentDetails
) {}
