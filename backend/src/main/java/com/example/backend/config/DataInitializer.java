package com.example.backend.config;

import com.example.backend.book.Book;
import com.example.backend.book.BookRepository;
import com.example.backend.user.Role;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import com.example.backend.order.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize Users
        if (!userRepository.existsByUsername("user")) {
            userRepository.save(new User("user", passwordEncoder.encode("user123"), Role.ROLE_USER));
        }
        if (!userRepository.existsByUsername("admin")) {
            userRepository.save(new User("admin", passwordEncoder.encode("admin123"), Role.ROLE_ADMIN));
        }

        // Initialize Books (Clear and seed new data)
        orderRepository.deleteAll();
        bookRepository.deleteAll();
        
        String[] titles = {
            "The Hobbit", "Dune", "Foundation", "Neuromancer", "Snow Crash", 
            "Hyperion", "Project Hail Mary", "The Martian", "Contact", "Cosmos",
            "A Brief History of Time", "Sapiens", "Homo Deus", "Atomic Habits", "Thinking Fast and Slow",
            "Deep Work", "Grit", "Quiet", "The Alchemist", "1984",
            "Brave New World", "Fahrenheit 451", "The Great Gatsby", "To Kill a Mockingbird", "The Catcher in the Rye"
        };
        String[] authors = {
            "J.R.R. Tolkien", "Frank Herbert", "Isaac Asimov", "William Gibson", "Neal Stephenson",
            "Dan Simmons", "Andy Weir", "Andy Weir", "Carl Sagan", "Carl Sagan",
            "Stephen Hawking", "Yuval Noah Harari", "Yuval Noah Harari", "James Clear", "Daniel Kahneman",
            "Cal Newport", "Angela Duckworth", "Susan Cain", "Paulo Coelho", "George Orwell",
            "Aldous Huxley", "Ray Bradbury", "F. Scott Fitzgerald", "Harper Lee", "J.D. Salinger"
        };
        String[] categories = {
            "Fantasy", "Sci-Fi", "Sci-Fi", "Cyberpunk", "Cyberpunk",
            "Sci-Fi", "Sci-Fi", "Sci-Fi", "Sci-Fi", "Science",
            "Science", "History", "Future", "Self-Help", "Psychology",
            "Self-Help", "Psychology", "Psychology", "Fiction", "Dystopian",
            "Dystopian", "Dystopian", "Classic", "Classic", "Classic"
        };
        String[] images = {
            "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=500&auto=format",
            "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=500&auto=format",
            "https://images.unsplash.com/photo-1512820790803-739769a1bc40?w=500&auto=format",
            "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&auto=format",
            "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&auto=format"
        };

        for (int i = 0; i < titles.length; i++) {
            Book b = new Book();
            b.setTitle(titles[i]);
            b.setAuthor(authors[i]);
            b.setCategory(categories[i]);
            b.setPublisher("SkyBooks Publishing");
            b.setPublishedYear(2000 + (i % 24));
            b.setQuantity(10 + (i % 20));
            b.setPrice(120000.0 + (i * 15000));
            b.setLocation("Zone " + (char)('A' + (i % 5)) + (i % 10));
            b.setStatus("Còn sách");
            b.setImageUrl(images[i % images.length]);
            bookRepository.save(b);
        }
    }
}
