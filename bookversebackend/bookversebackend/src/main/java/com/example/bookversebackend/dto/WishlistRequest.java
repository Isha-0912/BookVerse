package com.example.bookversebackend.dto;

public class WishlistRequest {

    private Long userId;

    private String bookId;

    public WishlistRequest() {
    }

    public WishlistRequest(Long userId, String bookId) {
        this.userId = userId;
        this.bookId = bookId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getBookId() {
        return bookId;
    }

    public void setBookId(String bookId) {
        this.bookId = bookId;
    }
}