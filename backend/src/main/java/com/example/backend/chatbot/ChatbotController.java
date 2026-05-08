package com.example.backend.chatbot;

import com.example.backend.book.Book;
import com.example.backend.book.BookRepository;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin(origins = "*")
public class ChatbotController {

    private final ChatClient chatClient;
    private final BookRepository bookRepository;

    public ChatbotController(ChatClient.Builder builder, BookRepository bookRepository) {
        this.chatClient = builder.build();
        this.bookRepository = bookRepository;
    }

    @GetMapping("/chat")
    public Map<String, String> chat(@RequestParam(value = "message", defaultValue = "Hello") String message) {
        try {
            // Fetch book data to provide context
            List<Book> books = bookRepository.findAll();
            StringBuilder context = new StringBuilder("Dưới đây là danh sách sách có trong thư viện/cửa hàng:\n");
            for (Book book : books) {
                context.append(String.format("- Tên sách: %s, Tác giả: %s, Thể loại: %s, Số lượng: %d, Giá: %.2f VNĐ, Vị trí: %s, Trạng thái: %s\n",
                        book.getTitle(), book.getAuthor(), book.getCategory(), book.getQuantity(), book.getPrice(),
                        book.getLocation() != null ? book.getLocation() : "Chưa xác định",
                        book.getStatus() != null ? book.getStatus() : "Sẵn sàng"));
            }

            String systemPrompt = "Bạn là một trợ lý ảo thân thiện cho cửa hàng bán sách. " +
                    "Hãy trả lời câu hỏi của người dùng dựa trên thông tin sách dưới đây. " +
                    "Nếu người dùng hỏi về sách không có trong danh sách, hãy trả lời lịch sự là hiện tại không có sách đó.\n\n" +
                    context.toString();

            String response = chatClient.prompt()
                    .system(systemPrompt)
                    .user(message)
                    .call()
                    .content();

            return Map.of("content", response);
        } catch (Exception e) {
            return Map.of("error", e.getMessage());
        }
    }
}
