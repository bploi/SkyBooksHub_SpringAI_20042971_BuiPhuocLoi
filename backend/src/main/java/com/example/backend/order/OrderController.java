package com.example.backend.order;

import com.example.backend.book.Book;
import com.example.backend.book.BookRepository;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> request, Principal principal) {
        try {
            if (principal == null) {
                return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
            }

            String username = principal.getName();
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            List<Map<String, Object>> itemsList = (List<Map<String, Object>>) request.get("items");
            if (itemsList == null || itemsList.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("message", "Giỏ hàng trống"));
            }

            // Create Order
            Order order = new Order();
            order.setUser(user);
            order.setStatus("PENDING");

            List<OrderItem> orderItems = new ArrayList<>();
            Double totalAmount = 0.0;

            for (Map<String, Object> itemMap : itemsList) {
                Object bookIdObj = itemMap.get("bookId");
                Object quantityObj = itemMap.get("quantity");
                
                if (bookIdObj == null || quantityObj == null) {
                    return ResponseEntity.badRequest().body(Map.of("message", "Thiếu thông tin sách hoặc số lượng trong giỏ hàng. Vui lòng xóa sản phẩm khỏi giỏ và thêm lại."));
                }
                
                Long bookId = Long.valueOf(bookIdObj.toString());
                Integer quantity = Integer.valueOf(quantityObj.toString());

                Book book = bookRepository.findById(bookId)
                        .orElseThrow(() -> new RuntimeException("Book not found: " + bookId));

                if (book.getQuantity() < quantity) {
                    return ResponseEntity.badRequest().body(Map.of("message", "Không đủ số lượng cho sách: " + book.getTitle()));
                }

                OrderItem item = new OrderItem();
                item.setOrder(order);
                item.setBook(book);
                item.setQuantity(quantity);
                item.setPrice(book.getPrice());

                orderItems.add(item);
                totalAmount += book.getPrice() * quantity;

                // Decrease book quantity
                book.setQuantity(book.getQuantity() - quantity);
                bookRepository.save(book);
            }

            order.setTotalAmount(totalAmount);
            order.setOrderItems(orderItems);

            Order savedOrder = orderRepository.save(order);

            // Mock MoMo Payment URL
            String mockPayUrl = "https://test-payment.momo.vn/v2/gateway/api/create" +
                    "?partnerCode=MOMO" +
                    "&orderId=" + savedOrder.getId() +
                    "&amount=" + savedOrder.getTotalAmount() +
                    "&message=Giao dịch thành công" +
                    "&resultCode=0";

            return ResponseEntity.ok(Map.of(
                    "message", "Tạo đơn hàng thành công",
                    "orderId", savedOrder.getId(),
                    "payUrl", mockPayUrl
            ));

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/my-orders")
    public ResponseEntity<?> getMyOrders(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        String username = principal.getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Order> orders = orderRepository.findByUserId(user.getId());
        return ResponseEntity.ok(orders);
    }
}
