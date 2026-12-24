
package org.expenseflow.service;

import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.TransactionRequest;
import org.expenseflow.dto.TransactionResponse;
import org.expenseflow.entity.Category;
import org.expenseflow.entity.Transaction;
import org.expenseflow.entity.TransactionType;
import org.expenseflow.entity.User;
import org.expenseflow.exception.InvalidCategoryException;
import org.expenseflow.exception.ResourceNotFoundException;
import org.expenseflow.repository.CategoryRepository;
import org.expenseflow.repository.TransactionRepository;
import org.expenseflow.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;


    @Transactional
    public Transaction createTransaction(
            TransactionRequest request,
            Long userId) {

        validateTransactionAmount(request.getAmount());

        // 1. Find the authenticated user
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found"
                        )
                );

        // 2. Create a new transaction
        Transaction transaction = new Transaction();

        transaction.setTitle(request.getTitle());
        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setTransactionDate(request.getTransactionDate());
        transaction.setNote(request.getNote() == null ? "" : request.getNote());

        // 3. Assign the transaction owner
        transaction.setUser(user);

        // 4. Validate and assign category if provided
        if (request.getCategoryId() != null) {

            Category category = validateCategory(
                    request.getCategoryId(),
                    userId,
                    request.getType()
            );

            transaction.setCategory(category);
        }

        // 5. Save transaction to MySQL
        return transactionRepository.save(transaction);
    }


    public TransactionResponse toResponse(Transaction transaction) {

        Long categoryId = null;
        String categoryName = null;

        if (transaction.getCategory() != null) {
            categoryId = transaction.getCategory().getId();
            categoryName = transaction.getCategory().getName();
        }

        return new TransactionResponse(
                transaction.getId(),
                transaction.getTitle(),
                transaction.getAmount(),
                transaction.getType().name(),
                transaction.getTransactionDate(),
                transaction.getNote(),
                categoryId,
                categoryName
        );
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> getMyTransactions(Long userId) {

        List<Transaction> transactions =
                transactionRepository.findByUser_IdOrderByTransactionDateDesc(userId);

        return transactions.stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> getTransactionsByType(
            Long userId, TransactionType type) {

        List<Transaction> transactions =
                transactionRepository
                        .findByUser_IdAndTypeOrderByTransactionDateDesc(userId, type);

        return transactions.stream()
                .map(this::toResponse)
                .toList();
    }


    @Transactional
    public TransactionResponse updateTransaction(
            Long transactionId,
            Long userId,
            TransactionRequest request) {


        validateTransactionAmount(request.getAmount());
        // 1. Find the transaction
        Transaction transaction = transactionRepository
                .findById(transactionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Transaction not found"
                        )
                );

        // 2. Verify transaction ownership
        if (transaction.getUser() == null ||
                transaction.getUser().getId() == null ||
                !transaction.getUser().getId().equals(userId)) {

            throw new ResourceNotFoundException(
                    "Transaction not found"
            );
        }

        // 3. Update transaction details
        transaction.setTitle(request.getTitle());
        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setTransactionDate(request.getTransactionDate());
        transaction.setNote(request.getNote() == null ? "" : request.getNote());

        // 4. Validate and update category
        if (request.getCategoryId() != null) {

            Category category = validateCategory(
                    request.getCategoryId(),
                    userId,
                    request.getType()
            );

            transaction.setCategory(category);

        } else {
            transaction.setCategory(null);
        }

        // 5. Save updated transaction
        Transaction updated = transactionRepository.save(transaction);

        // 6. Convert entity into response DTO
        return toResponse(updated);
    }



    @Transactional
    public void deleteTransaction(Long transactionId, Long userId) {

        // 1. Find the transaction
        Transaction transaction = transactionRepository
                .findById(transactionId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Transaction not found"
                        )
                );

        // 2. Verify transaction ownership
        if (transaction.getUser() == null ||
                transaction.getUser().getId() == null ||
                !transaction.getUser().getId().equals(userId)) {

            throw new ResourceNotFoundException(
                    "Transaction not found"
            );
        }

        // 3. Delete transaction
        transactionRepository.delete(transaction);
    }



    private Category validateCategory(
            Long categoryId,
            Long userId,
            TransactionType transactionType) {

        // 1. Find category
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Category not found"
                        )
                );

        // 2. Check category ownership
        if (category.getUser() != null &&
                !category.getUser().getId().equals(userId)) {

            throw new ResourceNotFoundException(
                    "Category not found"
            );
        }

        // 3. Check category type
        // 3. Check category type
        if (category.getType() == null ||
                transactionType == null ||
                !category.getType().name().equals(transactionType.name())) {

            throw new InvalidCategoryException(
                    "Category type must match transaction type"
            );
        }

        return category;
    }

    private void validateTransactionAmount(BigDecimal amount) {

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {

            throw new IllegalArgumentException(
                    "Transaction amount must be greater than zero"
            );
        }
    }


    @Transactional(readOnly = true)
    public Page<TransactionResponse> getMyTransactions(
            Long userId,
            Pageable pageable) {

        return transactionRepository
                .findByUser_IdOrderByTransactionDateDesc(userId, pageable)
                .map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactionsByDateRange(
            Long userId,
            LocalDate startDate,
            LocalDate endDate,
            Pageable pageable) {

        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException(
                    "Start date and end date are required"
            );
        }

        if (startDate.isAfter(endDate)) {
            throw new IllegalArgumentException(
                    "Start date cannot be after end date"
            );
        }

        return transactionRepository
                .findByUser_IdAndTransactionDateBetweenOrderByTransactionDateDesc(
                        userId, startDate, endDate, pageable
                )
                .map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactionsByType(
            Long userId,
            TransactionType type,
            Pageable pageable) {

        return transactionRepository
                .findByUser_IdAndTypeOrderByTransactionDateDesc(
                        userId, type, pageable
                )
                .map(this::toResponse);
    }

}
