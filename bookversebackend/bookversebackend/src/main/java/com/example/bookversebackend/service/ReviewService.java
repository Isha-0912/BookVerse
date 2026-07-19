package com.example.bookversebackend.service;

import com.example.bookversebackend.dto.ReviewRequest;
import com.example.bookversebackend.entity.Review;
import com.example.bookversebackend.entity.User;
import com.example.bookversebackend.repository.ReviewRepository;
import com.example.bookversebackend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private UserRepository userRepository;

    public Review addReview(ReviewRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Review review = new Review();

        review.setBookId(request.getBookId());
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setUser(user);

        return reviewRepository.save(review);
    }

    public List<Review> getReviews(String bookId) {

        return reviewRepository.findByBookId(bookId);

    }
    public double getAverageRating(String bookId){

        List<Review> reviews = reviewRepository.findByBookId(bookId);

        if(reviews.isEmpty()){
            return 0;
        }

        return reviews.stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0);

    }

}