package com.example.bookversebackend.repository;

import com.example.bookversebackend.entity.ReadingStatusEntity;
import com.example.bookversebackend.enums.ReadingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReadingStatusRepository extends JpaRepository<ReadingStatusEntity, Long> {

    List<ReadingStatusEntity> findByUserId(Long userId);

    List<ReadingStatusEntity> findByUserIdAndStatus(Long userId, ReadingStatus status);

    Optional<ReadingStatusEntity> findByUserIdAndBookId(Long userId, String bookId);

    boolean existsByUserIdAndBookId(Long userId, String bookId);

    void deleteByUserIdAndBookId(Long userId, String bookId);

}