package com.example.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import com.example.backend.book.BookRepository;
import com.example.backend.book.Book;
import java.util.List;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner initData(BookRepository bookRepository) {
		return args -> {
			List<Book> books = bookRepository.findAll();
			
			String[] locations = {"Kệ A1", "Kệ B2", "Kệ C3", "Kệ D4"};
			String[] statuses = {"Sẵn sàng", "Đã mượn", "Bảo trì"};
			double[] prices = {50000.0, 75000.0, 120000.0, 45000.0, 90000.0};
			
			for (int i = 0; i < books.size(); i++) {
				Book book = books.get(i);
				// Cập nhật nếu chưa có giá hoặc giá bằng 0
				if (book.getPrice() == null || book.getPrice() == 0.0) {
					book.setPrice(prices[i % prices.length]);
				}
				// Cập nhật vị trí nếu chưa có
				if (book.getLocation() == null) {
					book.setLocation(locations[i % locations.length]);
				}
				// Cập nhật trạng thái nếu chưa có
				if (book.getStatus() == null) {
					book.setStatus(statuses[i % statuses.length]);
				}
				bookRepository.save(book);
			}
			System.out.println(">> Đã cập nhật thông tin giá và vị trí cho dữ liệu mẫu!");
		};
	}
}
