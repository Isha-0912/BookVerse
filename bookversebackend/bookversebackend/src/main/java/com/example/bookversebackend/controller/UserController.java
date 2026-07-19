package com.example.bookversebackend.controller;

import com.example.bookversebackend.dto.UserResponse;
import com.example.bookversebackend.entity.User;
import com.example.bookversebackend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/{id}")
    public UserResponse getUser(@PathVariable Long id) {

        return userService.getUserById(id);

    }

    @PutMapping("/{id}")
    public UserResponse updateUser(@PathVariable Long id,
                                   @RequestBody User user) {

        return userService.updateUser(id, user);

    }

}