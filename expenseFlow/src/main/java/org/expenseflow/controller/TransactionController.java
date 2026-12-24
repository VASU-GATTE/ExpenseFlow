package org.expenseflow.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.TransactionRequest;
import org.expenseflow.dto.TransactionResponse;
import org.expenseflow.entity.Transaction;
import org.expenseflow.entity.TransactionType;
import org.expenseflow.service.TransactionService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    @SecurityRequirement(name = "bearerAuth")
    @PostMapping
    public ResponseEntity<TransactionResponse> createTransaction(
            @Valid @RequestBody TransactionRequest request,
            @AuthenticationPrincipal Long userId
            ){
        Transaction transaction=transactionService.createTransaction(request,userId);

        TransactionResponse response=transactionService.toResponse(transaction);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);

    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping
    public ResponseEntity<List<TransactionResponse>> getMyTransactions(
            @AuthenticationPrincipal Long userId) {

        List<TransactionResponse> transactions =
                transactionService.getMyTransactions(userId);

        return ResponseEntity.ok(transactions);
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/filter")
    public ResponseEntity<List<TransactionResponse>> getTransactionsByType(
            @RequestParam TransactionType type,
            @AuthenticationPrincipal Long userId) {

        List<TransactionResponse> transactions =
                transactionService.getTransactionsByType(userId, type);

        return ResponseEntity.ok(transactions);
    }

    @SecurityRequirement(name = "bearerAuth")
    @PutMapping("/{id}")
    public ResponseEntity<TransactionResponse> updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request,
            @AuthenticationPrincipal Long userId) {

        TransactionResponse response =
                transactionService.updateTransaction(id, userId, request);

        return ResponseEntity.ok(response);
    }

    @SecurityRequirement(name = "bearerAuth")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaction(
            @PathVariable Long id,
            @AuthenticationPrincipal Long userId) {

        transactionService.deleteTransaction(id, userId);

        return ResponseEntity.noContent().build();
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/paginated")
    public ResponseEntity<Page<TransactionResponse>> getMyTransactionsPaginated(
            @AuthenticationPrincipal Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        if (page < 0 || size < 1 || size > 100) {
            throw new IllegalArgumentException(
                    "Page must be non-negative and size must be between 1 and 100"
            );
        }

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("transactionDate").descending()
                        .and(Sort.by("id").descending())
        );

        return ResponseEntity.ok(
                transactionService.getMyTransactions(userId, pageable)
        );
    }


    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/date-range")
    public ResponseEntity<Page<TransactionResponse>> getTransactionsByDateRange(
            @AuthenticationPrincipal Long userId,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int size) {

        if (page < 0 || size < 1 || size > 100) {
            throw new IllegalArgumentException(
                    "Invalid pagination parameters"
            );
        }

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("transactionDate").descending()
                        .and(Sort.by("id").descending())
        );

        return ResponseEntity.ok(
                transactionService.getTransactionsByDateRange(
                        userId, startDate, endDate, pageable
                )
        );
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/filter/paginated")
    public ResponseEntity<Page<TransactionResponse>> getTransactionsByTypePaginated(
            @AuthenticationPrincipal Long userId,
            @RequestParam TransactionType type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        if (page < 0 || size < 1 || size > 100) {
            throw new IllegalArgumentException(
                    "Invalid pagination parameters"
            );
        }

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("transactionDate").descending()
                        .and(Sort.by("id").descending())
        );

        return ResponseEntity.ok(
                transactionService.getTransactionsByType(
                        userId, type, pageable
                )
        );
    }


    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/sorted")
    public ResponseEntity<Page<TransactionResponse>> getSortedTransactions(
            @AuthenticationPrincipal Long userId,

            @RequestParam(defaultValue = "transactionDate") String sortBy,

            @RequestParam(defaultValue = "desc") String direction,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int size) {

        if (page < 0 || size < 1 || size > 100) {
            throw new IllegalArgumentException(
                    "Invalid pagination parameters"
            );
        }

        if (!sortBy.equals("transactionDate")
                && !sortBy.equals("amount")) {
            throw new IllegalArgumentException(
                    "Invalid sorting field"
            );
        }

        Sort.Direction sortDirection;

        try {
            sortDirection = Sort.Direction.fromString(direction);
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException(
                    "Direction must be asc or desc"
            );
        }

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(sortDirection, sortBy)
                        .and(Sort.by(Sort.Direction.DESC, "id"))
        );

        return ResponseEntity.ok(
                transactionService.getMyTransactions(userId, pageable)
        );
    }
}
