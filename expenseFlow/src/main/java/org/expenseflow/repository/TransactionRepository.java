package org.expenseflow.repository;

import org.expenseflow.dto.CategoryExpenseResponse;
import org.expenseflow.entity.Transaction;
import org.expenseflow.entity.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction,Long> {
    List<Transaction> findByUser_Id(Long userId);
    List<Transaction> findByUser_IdOrderByTransactionDateDesc(Long userId);
    List<Transaction> findByUser_IdAndTypeOrderByTransactionDateDesc(
            Long userId, TransactionType type);
    @Query("""
    SELECT COALESCE(SUM(t.amount), 0)
    FROM Transaction t
    WHERE t.user.id = :userId
    AND t.type = :type
    """)
    BigDecimal calculateTotalByUserAndType(
            @Param("userId") Long userId,
            @Param("type") TransactionType type
    );

    @Query("""
    SELECT COALESCE(SUM(t.amount), 0)
    FROM Transaction t
    WHERE t.user.id = :userId
    AND t.type = :type
    AND t.transactionDate BETWEEN :startDate AND :endDate
    """)
    BigDecimal calculateMonthlyTotal(
            @Param("userId") Long userId,
            @Param("type") TransactionType type,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );

    List<Transaction> findTop5ByUser_IdOrderByTransactionDateDesc(
            Long userId
    );

    boolean existsByCategory_Id(Long categoryId);

    Page<Transaction> findByUser_IdOrderByTransactionDateDesc(
            Long userId,
            Pageable pageable
    );

    Page<Transaction>
    findByUser_IdAndTransactionDateBetweenOrderByTransactionDateDesc(
            Long userId,
            LocalDate startDate,
            LocalDate endDate,
            Pageable pageable
    );
    Page<Transaction> findByUser_IdAndTypeOrderByTransactionDateDesc(
            Long userId,
            TransactionType type,
            Pageable pageable
    );

    @Query("""
    SELECT new org.expenseflow.dto.CategoryExpenseResponse(
        COALESCE(c.name, 'Uncategorized'),
        SUM(t.amount)
    )
    FROM Transaction t
    LEFT JOIN t.category c
    WHERE t.user.id = :userId
    AND t.type = :type
    GROUP BY c.id, c.name
    ORDER BY SUM(t.amount) DESC
    """)
    List<CategoryExpenseResponse> getCategoryWiseSummary(
            @Param("userId") Long userId,
            @Param("type") TransactionType type);

    @Query("""
    SELECT new org.expenseflow.dto.CategoryExpenseResponse(
        COALESCE(c.name, 'Uncategorized'),
        SUM(t.amount)
    )
    FROM Transaction t
    LEFT JOIN t.category c
    WHERE t.user.id = :userId
    AND t.type = :type
    AND t.transactionDate BETWEEN :startDate AND :endDate
    GROUP BY c.id, c.name
    ORDER BY SUM(t.amount) DESC
    """)
    List<CategoryExpenseResponse> getMonthlyCategoryWiseSummary(
            @Param("userId") Long userId,
            @Param("type") TransactionType type,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
}
