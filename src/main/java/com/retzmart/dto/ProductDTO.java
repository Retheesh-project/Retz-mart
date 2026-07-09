package com.retzmart.dto;

import com.retzmart.entity.Product;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.Map;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class ProductDTO {
    private Long id;
    private String name;
    private Integer price;
    private Integer oldPrice;
    private Double rating;
    private String ratingCount;
    private String category;
    private String icon;
    private boolean isNew;
    private String description;
    private Map<String, String> specs;
    private double discountPercent;

    public static ProductDTO from(Product p) {
        return ProductDTO.builder()
                .id(p.getId())
                .name(p.getName())
                .price(p.getPrice())
                .oldPrice(p.getOldPrice())
                .rating(p.getRating())
                .ratingCount(p.getRatingCount())
                .category(p.getCategory())
                .icon(p.getIcon())
                .isNew(p.isNew())
                .description(p.getDescription())
                .specs(p.getSpecs())
                .discountPercent(p.getDiscountPercent())
                .build();
    }
}
