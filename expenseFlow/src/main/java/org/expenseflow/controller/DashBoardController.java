package org.expenseflow.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.CategoryExpenseResponse;
import org.expenseflow.dto.DashboardResponse;
import org.expenseflow.dto.MonthlySummaryResponse;
import org.expenseflow.dto.TransactionResponse;
import org.expenseflow.service.DashBoardService;
import org.expenseflow.service.DashBoardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashBoardController {

    private final DashBoardService dashboardService;

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/total-income")
    public ResponseEntity<BigDecimal> getTotalIncome(
            @AuthenticationPrincipal Long userId) {

        BigDecimal totalIncome =
                dashboardService.getTotalIncome(userId);

        return ResponseEntity.ok(totalIncome);
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/total-expense")
    public ResponseEntity<BigDecimal> getTotalExpense(
            @AuthenticationPrincipal Long userId) {

        BigDecimal totalExpense =
                dashboardService.getTotalExpense(userId);

        return ResponseEntity.ok(totalExpense);
    }

    @SecurityRequirement(name="bearerAuth")
    @GetMapping("/balance")
    public ResponseEntity<BigDecimal> getCurrentBalance(
            @AuthenticationPrincipal Long userId) {

        BigDecimal balance =
                dashboardService.getCurrentBalance(userId);

        return ResponseEntity.ok(balance);
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/monthly-summary")
    public ResponseEntity<MonthlySummaryResponse> getMonthlySummary(
            @RequestParam int month,
            @RequestParam int year,
            @AuthenticationPrincipal Long userId) {

        MonthlySummaryResponse response =
                dashboardService.getMonthlySummary(userId, month, year);

        return ResponseEntity.ok(response);
    }

    @SecurityRequirement(name="bearerAuth")
    @GetMapping("/recent-transactions")
    public ResponseEntity<List<TransactionResponse>> getRecentTransactions(
            @AuthenticationPrincipal Long userId) {

        List<TransactionResponse> transactions =
                dashboardService.getRecentTransactions(userId);

        return ResponseEntity.ok(transactions);
    }

    @SecurityRequirement(name="bearerAuth")
    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard(
            @AuthenticationPrincipal Long userId) {

        return ResponseEntity.ok(
                dashboardService.getDashboard(userId)
        );
    }

    @SecurityRequirement(name="bearerAuth")
    @GetMapping("/category-wise-expenses")
    public ResponseEntity<List<CategoryExpenseResponse>>
    getCategoryWiseExpenses(
            @AuthenticationPrincipal Long userId) {

        return ResponseEntity.ok(
                dashboardService.getCategoryWiseExpenses(userId)
        );
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/monthly-category-expenses")
    public ResponseEntity<List<CategoryExpenseResponse>>
    getMonthlyCategoryWiseExpenses(
            @AuthenticationPrincipal Long userId,
            @RequestParam int month,
            @RequestParam int year) {

        return ResponseEntity.ok(
                dashboardService.getMonthlyCategoryWiseExpenses(
                        userId, month, year
                )
        );
    }
}