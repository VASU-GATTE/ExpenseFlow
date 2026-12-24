
package org.expenseflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class TransactionResponse {

    private Long id;
    private String title;
    private BigDecimal amount;
    private String type;
    private LocalDate transactionDate;
    private String note;
    private Long categoryId;
    private String categoryName;
}
