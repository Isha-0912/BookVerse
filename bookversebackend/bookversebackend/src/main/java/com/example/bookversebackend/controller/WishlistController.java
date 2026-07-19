package com.example.bookversebackend.controller;

import com.example.bookversebackend.dto.UpdateStatusRequest;
import com.example.bookversebackend.dto.WishlistRequest;
import com.example.bookversebackend.entity.Wishlist;
import com.example.bookversebackend.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "http://localhost:3000")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @PostMapping
    public Wishlist addBook(@RequestBody WishlistRequest request) {

        return wishlistService.addBook(request);

    }

    @GetMapping("/{userId}")
    public List<Wishlist> getWishlist(@PathVariable Long userId) {

        return wishlistService.getWishlist(userId);

    }
    @PutMapping("/status")
    public Wishlist updateStatus(@RequestBody UpdateStatusRequest request) {

        return wishlistService.updateStatus(request);

    }

    @DeleteMapping("/{id}")
    public void removeBook(@PathVariable Long id) {

        wishlistService.removeBook(id);

    }

}