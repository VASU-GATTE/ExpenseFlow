package org.expenseflow.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import org.expenseflow.entity.TransactionType;

import java.math.BigDecimal;
import java.time.LocalDate;
@Data
public class TransactionRequest {

    @NotBlank(message = "Title is Required")
    @Size(max=150,message = "Title cannot exceed 150 words")
    private String title;

    @NotNull(message = "Amount is Required")
    @DecimalMin(value="0.01",message="Amount must be greater than zero")
    @Digits(integer=10,fraction = 2,message ="Amount must have at most 10 integer digits and 2 decimal places" )
    private BigDecimal amount;

    @NotNull(message = "Transaction Type is required")
    private TransactionType type;

    @NotNull(message = "Transaction date is required")
    @PastOrPresent(message = "Transaction date cannot be in the future")
    private LocalDate transactionDate;

    @Size(max = 500,
            message = "Note cannot exceed 500 characters")
    private String note;

    private Long categoryId;

}
