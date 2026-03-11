package com.ecommerce.service;

import com.ecommerce.dto.UserDetailsDto;
import com.ecommerce.model.User;
import com.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;
    
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    public User saveOrUpdateUser(String userId, UserDetailsDto details) {
        User user = userRepository.findByUserId(userId)
            .orElse(new User());
        
        user.setUserId(userId);
        user.setName(details.name());
        user.setEmail(details.email());
        user.setPhone(details.phone());
        user.setAddress(details.address());
        user.setCity(details.city());
        user.setState(details.state());
        user.setZipCode(details.zipCode());
        user.setCountry(details.country());
        
        return userRepository.save(user);
    }
    
    public User getUserByUserId(String userId) {
        return userRepository.findByUserId(userId).orElse(null);
    }
}
