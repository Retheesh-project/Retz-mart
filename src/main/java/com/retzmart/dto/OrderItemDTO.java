package com.retzmart.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class OrderItemDTO {
    private ProductDTO product;
    private Integer quantity;
    private Integer priceAtPurchase;
}
