package com.ecommerce.dto;

public record OrderCalculation(
    Double subtotal,
    Double tax,
    Double shipping,
    Double discount,
    Double total
) {}
