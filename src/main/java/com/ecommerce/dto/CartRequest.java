package com.ecommerce.dto;

public record CartRequest(Long productId, Integer quantity, String userId) {}
