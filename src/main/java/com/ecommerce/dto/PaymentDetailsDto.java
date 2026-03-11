package com.ecommerce.dto;

public record PaymentDetailsDto(
    String paymentMethod,
    String cardNumber,
    String cardName,
    String expiryDate,
    String cvv
) {}
