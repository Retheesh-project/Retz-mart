package com.retzmart.service;

import com.retzmart.dto.*;
import com.retzmart.entity.CartItem;
import com.retzmart.entity.Product;
import com.retzmart.entity.PromoCode;
import com.retzmart.entity.User;
import com.retzmart.exception.BadRequestException;
import com.retzmart.exception.ResourceNotFoundException;
import com.retzmart.repository.CartItemRepository;
import com.retzmart.repository.ProductRepository;
import com.retzmart.repository.PromoCodeRepository;
import com.retzmart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CartService {

    private static final int FREE_SHIPPING_THRESHOLD = 499;
    private static final int STANDARD_SHIPPING_FEE = 40;

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final PromoCodeRepository promoCodeRepository;
    private final UserRepository userRepository;

    // Tracks the promo code each user currently has applied (kept in-memory for simplicity)
    private final Map<Long, String> appliedPromoByUser = new HashMap<>();

    public CartSummaryDTO addToCart(Long userId, AddToCartRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + request.getProductId()));

        CartItem item = cartItemRepository.findByUserIdAndProductId(userId, product.getId())
                .orElse(null);

        if (item == null) {
            User user = userRepository.getReferenceById(userId);
            item = CartItem.builder().user(user).product(product).quantity(0).build();
        }
        item.setQuantity(item.getQuantity() + (request.getQuantity() == null ? 1 : request.getQuantity()));
        cartItemRepository.save(item);

        return getCart(userId);
    }

    public CartSummaryDTO updateQuantity(Long userId, UpdateCartRequest request) {
        CartItem item = cartItemRepository.findByUserIdAndProductId(userId, request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Item not in cart"));

        int newQty = item.getQuantity() + request.getDelta();
        if (newQty <= 0) {
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(newQty);
            cartItemRepository.save(item);
        }
        return getCart(userId);
    }

    public CartSummaryDTO removeItem(Long userId, Long productId) {
        cartItemRepository.deleteByUserIdAndProductId(userId, productId);
        return getCart(userId);
    }

    public CartSummaryDTO applyPromo(Long userId, String code) {
        PromoCode promo = promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue(code)
                .orElseThrow(() -> new BadRequestException("Invalid coupon code"));
        appliedPromoByUser.put(userId, promo.getCode());
        return getCart(userId);
    }

    public CartSummaryDTO clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
        appliedPromoByUser.remove(userId);
        return getCart(userId);
    }

    public CartSummaryDTO getCart(Long userId) {
        List<CartItem> items = cartItemRepository.findByUserId(userId);

        List<CartItemDTO> itemDTOs = items.stream().map(ci -> CartItemDTO.builder()
                .product(ProductDTO.from(ci.getProduct()))
                .quantity(ci.getQuantity())
                .lineTotal(ci.getProduct().getPrice() * ci.getQuantity())
                .build()).toList();

        int subtotal = itemDTOs.stream().mapToInt(CartItemDTO::getLineTotal).sum();
        int totalItems = itemDTOs.stream().mapToInt(CartItemDTO::getQuantity).sum();

        String appliedCode = appliedPromoByUser.get(userId);
        int discount = 0;
        if (appliedCode != null) {
            PromoCode promo = promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue(appliedCode).orElse(null);
            if (promo != null) {
                discount = (int) Math.round(subtotal * promo.getDiscountRate());
            }
        }

        int shipping = (subtotal - discount) > FREE_SHIPPING_THRESHOLD || subtotal == 0 ? 0 : STANDARD_SHIPPING_FEE;
        int total = subtotal - discount + shipping;

        return CartSummaryDTO.builder()
                .items(itemDTOs)
                .totalItems(totalItems)
                .subtotal(subtotal)
                .appliedPromoCode(appliedCode)
                .discountAmount(discount)
                .shippingFee(shipping)
                .total(total)
                .build();
    }
}
