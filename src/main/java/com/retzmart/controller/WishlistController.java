package com.retzmart.controller;

import com.retzmart.dto.ProductDTO;
import com.retzmart.security.UserPrincipal;
import com.retzmart.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @GetMapping
    public ResponseEntity<List<ProductDTO>> getWishlist(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(wishlistService.getWishlist(principal.getId()));
    }

    @PostMapping("/toggle/{productId}")
    public ResponseEntity<Map<String, Object>> toggle(@AuthenticationPrincipal UserPrincipal principal,
                                                        @PathVariable Long productId) {
        return ResponseEntity.ok(wishlistService.toggle(principal.getId(), productId));
    }
}
