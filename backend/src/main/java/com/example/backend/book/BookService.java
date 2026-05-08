package com.example.backend.book;

import java.time.Year;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.example.backend.exception.ResourceNotFoundException;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public List<Book> findAll() {
        return bookRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    public Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + id));
    }

    public Book create(Book book) {
        validatePublishedYear(book.getPublishedYear());
        return bookRepository.save(book);
    }

    public Book update(Long id, Book request) {
        Book book = findById(id);
        validatePublishedYear(request.getPublishedYear());

        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setCategory(request.getCategory());
        book.setPublisher(request.getPublisher());
        book.setPublishedYear(request.getPublishedYear());
        book.setQuantity(request.getQuantity());
        book.setDescription(request.getDescription());
        book.setImageUrl(request.getImageUrl());

        return bookRepository.save(book);
    }

    public void delete(Long id) {
        Book book = findById(id);
        bookRepository.delete(book);
    }

    public List<Book> search(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return findAll();
        }
        return bookRepository.search(keyword.trim());
    }

    private void validatePublishedYear(Integer year) {
        if (year == null) {
            return;
        }

        int maxYear = Year.now().getValue() + 1;
        if (year < 1000 || year > maxYear) {
            throw new IllegalArgumentException("Published year must be between 1000 and " + maxYear);
        }
    }
}
