package com.ecommerce.dto;

public record UserDetailsDto(
    String name,
    String email,
    String phone,
    String address,
    String city,
    String state,
    String zipCode,
    String country
) {}
