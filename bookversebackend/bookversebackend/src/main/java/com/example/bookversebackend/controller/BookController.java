package com.example.bookversebackend.controller;

import com.example.bookversebackend.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:3000")
public class BookController {

    @Autowired
    private BookService bookService;

    @GetMapping("/search")
    public String searchBooks(@RequestParam String query) {

        return bookService.searchBooks(query);

    }

    @GetMapping("/{bookId}")
    public String getBook(@PathVariable String bookId) {

        return bookService.getBookById(bookId);

    }

    @GetMapping("/trending")
    public String getTrendingBooks() {

        return bookService.getTrendingBooks();

    }

}