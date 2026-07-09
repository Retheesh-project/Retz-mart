package com.retzmart.service;

import com.retzmart.dto.ProductDTO;
import com.retzmart.entity.Product;
import com.retzmart.exception.ResourceNotFoundException;
import com.retzmart.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public Page<ProductDTO> search(String category, String keyword, Integer maxPrice,
                                    Double minRating, Double minDiscount, Boolean newOnly,
                                    String sort, int page, int size) {

        Specification<Product> spec = Specification.where(null);

        if (category != null && !category.equalsIgnoreCase("all")) {
            final String cat = category.toLowerCase(Locale.ROOT);
            spec = spec.and((root, query, cb) -> cb.equal(cb.lower(root.get("category")), cat));
        }

        if (keyword != null && !keyword.isBlank()) {
            final String kw = "%" + keyword.toLowerCase(Locale.ROOT) + "%";
            spec = spec.and((root, query, cb) -> cb.or(
                    cb.like(cb.lower(root.get("name")), kw),
                    cb.like(cb.lower(root.get("category")), kw)
            ));
        }

        if (maxPrice != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("price"), maxPrice));
        }

        if (minRating != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("rating"), minRating));
        }

        if (newOnly != null && newOnly) {
            spec = spec.and((root, query, cb) -> cb.isTrue(root.get("isNew")));
        }

        Sort sortObj = switch (sort == null ? "relevance" : sort) {
            case "low-to-high" -> Sort.by("price").ascending();
            case "high-to-low" -> Sort.by("price").descending();
            case "rating" -> Sort.by("rating").descending();
            default -> Sort.by("id").ascending(); // "relevance" and "discount" (discount filtered below) fall back to id order
        };

        Pageable pageable = PageRequest.of(page, size, sortObj);
        Page<Product> result = productRepository.findAll(spec, pageable);

        List<Product> content = result.getContent();

        // Discount filter/sort is computed (transient), so applied in-memory post query
        if (minDiscount != null) {
            content = content.stream().filter(p -> p.getDiscountPercent() >= minDiscount).toList();
        }
        if ("discount".equals(sort)) {
            content = content.stream()
                    .sorted((a, b) -> Double.compare(b.getDiscountPercent(), a.getDiscountPercent()))
                    .toList();
        }

        List<ProductDTO> dtos = content.stream().map(ProductDTO::from).toList();
        return new org.springframework.data.domain.PageImpl<>(dtos, pageable, result.getTotalElements());
    }

    public ProductDTO getById(Long id) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
        return ProductDTO.from(p);
    }

    public List<ProductDTO> getTopPicks(int limit) {
        return productRepository.findAll().stream()
                .filter(p -> p.getRating() >= 4.4)
                .limit(limit)
                .map(ProductDTO::from)
                .toList();
    }

    public List<ProductDTO> getDeals(int limit) {
        return productRepository.findAll().stream()
                .filter(p -> p.getDiscountPercent() >= 35)
                .limit(limit)
                .map(ProductDTO::from)
                .toList();
    }
}
