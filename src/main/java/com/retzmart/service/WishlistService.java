package com.retzmart.service;

import com.retzmart.dto.ProductDTO;
import com.retzmart.entity.Product;
import com.retzmart.entity.User;
import com.retzmart.entity.WishlistItem;
import com.retzmart.exception.ResourceNotFoundException;
import com.retzmart.repository.ProductRepository;
import com.retzmart.repository.UserRepository;
import com.retzmart.repository.WishlistItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistItemRepository wishlistItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public List<ProductDTO> getWishlist(Long userId) {
        return wishlistItemRepository.findByUserId(userId).stream()
                .map(WishlistItem::getProduct)
                .map(ProductDTO::from)
                .toList();
    }

    /** Toggles wishlist membership and returns the updated state. */
    public Map<String, Object> toggle(Long userId, Long productId) {
        boolean exists = wishlistItemRepository.existsByUserIdAndProductId(userId, productId);

        if (exists) {
            wishlistItemRepository.deleteByUserIdAndProductId(userId, productId);
            return Map.of("wishlisted", false);
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + productId));
        User user = userRepository.getReferenceById(userId);

        wishlistItemRepository.save(WishlistItem.builder().user(user).product(product).build());
        return Map.of("wishlisted", true);
    }
}
