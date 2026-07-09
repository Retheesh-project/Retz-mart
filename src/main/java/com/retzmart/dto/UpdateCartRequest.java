package com.retzmart.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateCartRequest {

    @NotNull
    private Long productId;

    // Positive delta increments quantity, negative decrements (removes at 0)
    @NotNull
    private Integer delta;
}
