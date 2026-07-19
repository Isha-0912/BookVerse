package com.example.bookversebackend.entity;

import com.example.bookversebackend.enums.ReadingStatus;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "reading_status")
public class ReadingStatusEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String bookId;

    @Enumerated(EnumType.STRING)
    @Column(nullable =false)
    private ReadingStatus status;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @ManyToOne
    @JoinColumn(name="user_id", nullable = false)
    private User user;

    public ReadingStatusEntity() {
    }

    public ReadingStatusEntity(Long id,
                               String bookId,
                               ReadingStatus status,
                               LocalDateTime updatedAt,
                               User user) {
        this.id = id;
        this.bookId = bookId;
        this.status = status;
        this.updatedAt = updatedAt;
        this.user = user;
    }

    @PrePersist
    @PreUpdate
    public void updateTime() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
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

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}