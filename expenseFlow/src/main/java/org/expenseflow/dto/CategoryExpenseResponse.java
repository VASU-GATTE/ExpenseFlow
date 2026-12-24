package org.expenseflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@AllArgsConstructor
public class CategoryExpenseResponse {

    private String categoryName;

    private BigDecimal totalAmount;
}