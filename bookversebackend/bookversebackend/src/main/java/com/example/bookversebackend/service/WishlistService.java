package com.example.bookversebackend.service;

import com.example.bookversebackend.dto.UpdateStatusRequest;
import com.example.bookversebackend.dto.WishlistRequest;
import com.example.bookversebackend.entity.User;
import com.example.bookversebackend.entity.Wishlist;
import com.example.bookversebackend.repository.UserRepository;
import com.example.bookversebackend.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    @Autowired
    private UserRepository userRepository;

    public Wishlist addBook(WishlistRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Wishlist wishlist = new Wishlist();

        wishlist.setBookId(request.getBookId());
        wishlist.setUser(user);

        return wishlistRepository.save(wishlist);
    }

    public List<Wishlist> getWishlist(Long userId) {

        return wishlistRepository.findByUserId(userId);

    }

    public void removeBook(Long id) {

        wishlistRepository.deleteById(id);

    }
    public Wishlist updateStatus(UpdateStatusRequest request) {

        Wishlist wishlist = wishlistRepository
                .findByUserIdAndBookId(request.getUserId(), request.getBookId())
                .orElse(null);

        if (wishlist == null) {

            User user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            wishlist = new Wishlist();
            wishlist.setBookId(request.getBookId());
            wishlist.setUser(user);
        }

        wishlist.setStatus(request.getStatus());

        return wishlistRepository.save(wishlist);
    }

}