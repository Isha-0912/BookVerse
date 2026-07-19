package com.example.bookversebackend.dto;

import com.example.bookversebackend.enums.ReadingStatus;

public class UpdateStatusRequest {

    private Long userId;
    private String bookId;
    private ReadingStatus status;

    public UpdateStatusRequest() {
    }

    public UpdateStatusRequest(Long userId, String bookId, ReadingStatus status) {
        this.userId = userId;
        this.bookId = bookId;
        this.status = status;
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

    public ReadingStatus getStatus() {
        return status;
    }

    public void setStatus(ReadingStatus status) {
        this.status = status;
    }
}