package com.example.bookversebackend.dto;

public class ReviewRequest {

    private String bookId;
    private int rating;
    private String comment;
    private Long userId;

    public ReviewRequest() {
    }

    public ReviewRequest(String bookId, int rating, String comment, Long userId) {
        this.bookId = bookId;
        this.rating = rating;
        this.comment = comment;
        this.userId = userId;
    }

    public String getBookId() {
        return bookId;
    }

    public void setBookId(String bookId) {
        this.bookId = bookId;
    }

    public int getRating() {
        return rating;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}