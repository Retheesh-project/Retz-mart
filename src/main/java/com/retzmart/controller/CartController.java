package com.retzmart.controller;

import com.retzmart.dto.AddToCartRequest;
import com.retzmart.dto.CartSummaryDTO;
import com.retzmart.dto.PromoRequest;
import com.retzmart.dto.UpdateCartRequest;
import com.retzmart.security.UserPrincipal;
import com.retzmart.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<CartSummaryDTO> getCart(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(cartService.getCart(principal.getId()));
    }

    @PostMapping("/add")
    public ResponseEntity<CartSummaryDTO> add(@AuthenticationPrincipal UserPrincipal principal,
                                               @Valid @RequestBody AddToCartRequest request) {
        return ResponseEntity.ok(cartService.addToCart(principal.getId(), request));
    }

    @PutMapping("/update")
    public ResponseEntity<CartSummaryDTO> update(@AuthenticationPrincipal UserPrincipal principal,
                                                  @Valid @RequestBody UpdateCartRequest request) {
        return ResponseEntity.ok(cartService.updateQuantity(principal.getId(), request));
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<CartSummaryDTO> remove(@AuthenticationPrincipal UserPrincipal principal,
                                                  @PathVariable Long productId) {
        return ResponseEntity.ok(cartService.removeItem(principal.getId(), productId));
    }

    @PostMapping("/promo")
    public ResponseEntity<CartSummaryDTO> applyPromo(@AuthenticationPrincipal UserPrincipal principal,
                                                       @Valid @RequestBody PromoRequest request) {
        return ResponseEntity.ok(cartService.applyPromo(principal.getId(), request.getCode()));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<CartSummaryDTO> clear(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(cartService.clearCart(principal.getId()));
    }
}
