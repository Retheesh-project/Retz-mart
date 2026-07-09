package com.retzmart.service;

import com.retzmart.dto.*;
import com.retzmart.entity.*;
import com.retzmart.exception.BadRequestException;
import com.retzmart.repository.CartItemRepository;
import com.retzmart.repository.OrderRepository;
import com.retzmart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
@RequiredArgsConstructor
public class OrderService {

    private static final int COD_HANDLING_FEE = 15;

    private final CartItemRepository cartItemRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CartService cartService;

    public OrderDTO checkout(Long userId, CheckoutRequest request) {
        List<CartItem> cartItems = cartItemRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            throw new BadRequestException("Cannot checkout with an empty cart");
        }

        validatePayment(request);

        CartSummaryDTO cartSummary = cartService.getCart(userId);
        int codFee = "cod".equalsIgnoreCase(request.getPaymentMethod()) ? COD_HANDLING_FEE : 0;
        int finalShipping = cartSummary.getShippingFee() + codFee;
        int finalTotal = cartSummary.getSubtotal() - cartSummary.getDiscountAmount() + finalShipping;

        User user = userRepository.getReferenceById(userId);

        Address address = new Address(
                request.getName(), request.getPhone(), request.getAddress(),
                request.getCity(), request.getState(), request.getPincode()
        );
        // Remember address for next time (auto-fill at checkout)
        user.setSavedAddress(address);
        userRepository.save(user);

        Order order = Order.builder()
                .orderNumber(generateOrderNumber())
                .user(user)
                .shippingAddress(address)
                .paymentMethod(request.getPaymentMethod())
                .subtotal(cartSummary.getSubtotal())
                .discountAmount(cartSummary.getDiscountAmount())
                .shippingFee(finalShipping)
                .total(finalTotal)
                .status(OrderStatus.PLACED)
                .build();

        List<OrderItem> orderItems = cartItems.stream().map(ci -> OrderItem.builder()
                .order(order)
                .product(ci.getProduct())
                .quantity(ci.getQuantity())
                .priceAtPurchase(ci.getProduct().getPrice())
                .build()).toList();

        order.setItems(orderItems);
        orderRepository.save(order);

        // Clear the cart after a successful order
        cartService.clearCart(userId);

        return toDTO(order);
    }

    public List<OrderDTO> getOrdersForUser(Long userId) {
        return orderRepository.findByUserIdOrderByPlacedAtDesc(userId).stream()
                .map(this::toDTO)
                .toList();
    }

    private void validatePayment(CheckoutRequest request) {
        String method = request.getPaymentMethod();
        if (method == null) {
            throw new BadRequestException("Payment method is required");
        }
        switch (method.toLowerCase()) {
            case "card" -> {
                String num = request.getCardNumber();
                if (num == null || num.length() != 16 || request.getCardExpiry() == null
                        || request.getCardCvv() == null || request.getCardCvv().length() != 3) {
                    throw new BadRequestException("Invalid card details");
                }
            }
            case "upi" -> {
                if (request.getUpiId() == null || !request.getUpiId().contains("@")) {
                    throw new BadRequestException("Invalid UPI ID structure");
                }
            }
            case "cod" -> { /* nothing extra to validate */ }
            default -> throw new BadRequestException("Unsupported payment method: " + method);
        }
    }

    private String generateOrderNumber() {
        int random = ThreadLocalRandom.current().nextInt(100000, 999999);
        return "RM-" + random;
    }

    private OrderDTO toDTO(Order order) {
        List<OrderItemDTO> itemDTOs = order.getItems().stream().map(oi -> OrderItemDTO.builder()
                .product(ProductDTO.from(oi.getProduct()))
                .quantity(oi.getQuantity())
                .priceAtPurchase(oi.getPriceAtPurchase())
                .build()).toList();

        return OrderDTO.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .placedAt(order.getPlacedAt())
                .items(itemDTOs)
                .shippingName(order.getShippingAddress().getName())
                .status(order.getStatus().name())
                .subtotal(order.getSubtotal())
                .discountAmount(order.getDiscountAmount())
                .shippingFee(order.getShippingFee())
                .total(order.getTotal())
                .build();
    }
}
