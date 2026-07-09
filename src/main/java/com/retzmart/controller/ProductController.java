package com.retzmart.controller;

import com.retzmart.dto.ProductDTO;
import com.retzmart.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;


    @GetMapping
    public ResponseEntity<Page<ProductDTO>> search(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer maxPrice,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false) Double minDiscount,
            @RequestParam(required = false) Boolean newOnly,
            @RequestParam(defaultValue = "relevance") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "24") int size
    ) {
        return ResponseEntity.ok(productService.search(category, keyword, maxPrice, minRating, minDiscount, newOnly, sort, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getById(id));
    }

    /** Powers the homepage "Top Picks For You" grid. */
    @GetMapping("/top-picks")
    public ResponseEntity<List<ProductDTO>> topPicks(@RequestParam(defaultValue = "12") int limit) {
        return ResponseEntity.ok(productService.getTopPicks(limit));
    }

    /** Powers the homepage "Deals of the Day" carousel. */
    @GetMapping("/deals")
    public ResponseEntity<List<ProductDTO>> deals(@RequestParam(defaultValue = "12") int limit) {
        return ResponseEntity.ok(productService.getDeals(limit));
    }
}
