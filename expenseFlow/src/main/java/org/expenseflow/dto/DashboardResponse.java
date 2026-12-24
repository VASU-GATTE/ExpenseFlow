package org.expenseflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@AllArgsConstructor
public class DashboardResponse {

    private BigDecimal totalIncome;

    private BigDecimal totalExpenses;

    private BigDecimal balance;

    private List<TransactionResponse> recentTransactions;
}