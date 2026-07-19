package com.example.bookversebackend.entity;

import com.example.bookversebackend.enums.ReadingStatus;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "wishlist")
public class Wishlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String bookId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ReadingStatus status;

    @Column(nullable = false)
    private LocalDateTime addedAt;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public Wishlist() {
    }

    public Wishlist(Long id, String bookId, ReadingStatus status,
                    LocalDateTime addedAt, User user) {
        this.id = id;
        this.bookId = bookId;
        this.status = status;
        this.addedAt = addedAt;
        this.user = user;
    }

    @PrePersist
    public void prePersist() {
        this.addedAt = LocalDateTime.now();

        if (status == null) {
            status = ReadingStatus.WISHLIST;
        }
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

    public LocalDateTime getAddedAt() {
        return addedAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}