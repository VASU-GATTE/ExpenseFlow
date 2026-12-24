package org.expenseflow.service;

import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.CategoryExpenseResponse;
import org.expenseflow.dto.DashboardResponse;
import org.expenseflow.dto.MonthlySummaryResponse;
import org.expenseflow.dto.TransactionResponse;
import org.expenseflow.entity.Transaction;
import org.expenseflow.entity.TransactionType;
import org.expenseflow.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DashBoardService {

    private final TransactionRepository transactionRepository;

    private final TransactionService transactionService;

    @Transactional(readOnly = true)
    public BigDecimal getTotalIncome(Long userId) {

        return transactionRepository.calculateTotalByUserAndType(
                userId,
                TransactionType.INCOME
        );
    }

    @Transactional(readOnly = true)
    public BigDecimal getTotalExpense(Long userId) {

        return transactionRepository.calculateTotalByUserAndType(
                userId,
                TransactionType.EXPENSE
        );
    }

    @Transactional(readOnly = true)
    public BigDecimal getCurrentBalance(Long userId) {

        BigDecimal totalIncome =
                getTotalIncome(userId);

        BigDecimal totalExpenses =
                getTotalExpense(userId);

        return totalIncome.subtract(totalExpenses);
    }

    @Transactional(readOnly = true)
    public MonthlySummaryResponse getMonthlySummary(
            Long userId, int month, int year) {

        LocalDate startDate = LocalDate.of(year, month, 1);
        LocalDate endDate = startDate.withDayOfMonth(
                startDate.lengthOfMonth()
        );

        BigDecimal income =
                transactionRepository.calculateMonthlyTotal(
                        userId,
                        TransactionType.INCOME,
                        startDate,
                        endDate
                );

        BigDecimal expenses =
                transactionRepository.calculateMonthlyTotal(
                        userId,
                        TransactionType.EXPENSE,
                        startDate,
                        endDate
                );

        BigDecimal balance = income.subtract(expenses);

        return new MonthlySummaryResponse(
                month, year, income, expenses, balance
        );
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> getRecentTransactions(Long userId) {

        List<Transaction> transactions =
                transactionRepository
                        .findTop5ByUser_IdOrderByTransactionDateDesc(userId);

        return transactions.stream()
                .map(transactionService::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboard(Long userId) {

        BigDecimal income = getTotalIncome(userId);

        BigDecimal expenses = getTotalExpense(userId);

        BigDecimal balance = income.subtract(expenses);

        List<TransactionResponse> recent =
                getRecentTransactions(userId);

        return new DashboardResponse(
                income,
                expenses,
                balance,
                recent
        );
    }

    @Transactional(readOnly = true)
    public List<CategoryExpenseResponse> getCategoryWiseExpenses(
            Long userId) {

        return transactionRepository.getCategoryWiseSummary(
                userId,
                TransactionType.EXPENSE
        );
    }

    @Transactional(readOnly = true)
    public List<CategoryExpenseResponse> getMonthlyCategoryWiseExpenses(
            Long userId,
            int month,
            int year) {

        if (month < 1 || month > 12) {
            throw new IllegalArgumentException(
                    "Month must be between 1 and 12"
            );
        }

        if (year < 2000 || year > LocalDate.now().getYear()) {
            throw new IllegalArgumentException(
                    "Invalid year"
            );
        }

        LocalDate startDate = LocalDate.of(year, month, 1);

        LocalDate endDate = startDate.withDayOfMonth(
                startDate.lengthOfMonth()
        );

        return transactionRepository.getMonthlyCategoryWiseSummary(
                userId,
                TransactionType.EXPENSE,
                startDate,
                endDate
        );
    }
}