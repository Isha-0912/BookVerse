package com.example.bookversebackend.controller;

import com.example.bookversebackend.dto.ReviewRequest;
import com.example.bookversebackend.entity.Review;
import com.example.bookversebackend.service.ReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:3000")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @PostMapping
    public Review addReview(@RequestBody ReviewRequest request) {

        return reviewService.addReview(request);

    }

    @GetMapping("/{bookId}")
    public List<Review> getReviews(@PathVariable String bookId) {

        return reviewService.getReviews(bookId);

    }
    @GetMapping("/average/{bookId}")
    public double getAverageRating(@PathVariable String bookId){

        return reviewService.getAverageRating(bookId);

    }

}