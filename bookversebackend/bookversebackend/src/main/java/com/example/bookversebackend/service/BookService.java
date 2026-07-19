package com.example.bookversebackend.service;

import com.example.bookversebackend.util.ApiConstants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class BookService {

    @Autowired
    private RestTemplate restTemplate;

    @Value("${google.books.api.key}")
    private String apiKey;

    public String searchBooks(String query) {

        String url = ApiConstants.GOOGLE_BOOKS_BASE_URL
                + "?q=" + query
                + "&key=" + apiKey;

        return restTemplate.getForObject(url, String.class);
    }

    public String getBookById(String bookId) {

        String url = ApiConstants.GOOGLE_BOOKS_BASE_URL
                + "/" + bookId
                + "?key=" + apiKey;

        return restTemplate.getForObject(url, String.class);
    }

    public String getTrendingBooks() {

        String url = ApiConstants.GOOGLE_BOOKS_BASE_URL
                + "?q=bestseller"
                + "&maxResults=20"
                + "&key=" + apiKey;

        return restTemplate.getForObject(url, String.class);
    }
}