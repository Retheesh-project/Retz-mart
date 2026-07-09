package com.retzmart.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class OrderDTO {
    private Long id;
    private String orderNumber;
    private LocalDateTime placedAt;
    private List<OrderItemDTO> items;
    private String shippingName;
    private String status;
    private Integer subtotal;
    private Integer discountAmount;
    private Integer shippingFee;
    private Integer total;
}
