package com.example.backend.book;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "books")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Tên sách không được để trống")
    @Size(max = 255, message = "Tên sách không được quá 255 ký tự")
    @Column(nullable = false, length = 255)
    private String title;

    @NotBlank(message = "Tác giả không được để trống")
    @Size(max = 150, message = "Tác giả không được quá 150 ký tự")
    @Column(nullable = false, length = 150)
    private String author;

    @Size(max = 100, message = "Thể loại không được quá 100 ký tự")
    @Column(length = 100)
    private String category;

    @Size(max = 150, message = "Nhà xuất bản không được quá 150 ký tự")
    @Column(length = 150)
    private String publisher;

    @Min(value = 1000, message = "Năm xuất bản phải từ năm 1000")
    @Max(value = 2100, message = "Năm xuất bản không hợp lệ")
    @Column(name = "published_year")
    private Integer publishedYear;

    @Min(value = 0, message = "Số lượng không được âm")
    @Column(nullable = false)
    private Integer quantity = 0;

    @Min(value = 0, message = "Giá tiền không được âm")
    @Column(nullable = false)
    private Double price = 0.0;

    @Size(max = 50, message = "Vị trí không được quá 50 ký tự")
    @Column(length = 50)
    private String location;

    @Size(max = 20, message = "Trạng thái không được quá 20 ký tự")
    @Column(length = 20)
    private String status;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Size(max = 255, message = "Link ảnh không được quá 255 ký tự")
    @Column(name = "image_url", length = 255)
    private String imageUrl;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public Integer getPublishedYear() {
        return publishedYear;
    }

    public void setPublishedYear(Integer publishedYear) {
        this.publishedYear = publishedYear;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
