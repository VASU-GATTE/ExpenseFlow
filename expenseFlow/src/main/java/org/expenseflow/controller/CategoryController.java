package org.expenseflow.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.CategoryRequest;
import org.expenseflow.dto.CategoryResponse;
import org.expenseflow.entity.CategoryType;
import org.expenseflow.service.CategoryService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @SecurityRequirement(name = "bearerAuth")
    @PostMapping
    public ResponseEntity<CategoryResponse> createCategory(
            @Valid @RequestBody CategoryRequest request,
            @AuthenticationPrincipal Long userId) {

        CategoryResponse response =
                categoryService.createCategory(request, userId);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAllCategories(
            @AuthenticationPrincipal Long userId) {

        List<CategoryResponse> categories =
                categoryService.getAllCategories(userId);

        return ResponseEntity.ok(categories);
    }

    @SecurityRequirement(name = "bearerAuth")
    @GetMapping("/filter")
    public ResponseEntity<List<CategoryResponse>> getCategoriesByType(
            @RequestParam CategoryType type,
            @AuthenticationPrincipal Long userId) {

        List<CategoryResponse> categories =
                categoryService.getCategoriesByType(userId, type);

        return ResponseEntity.ok(categories);
    }

    @SecurityRequirement(name = "bearerAuth")
    @PutMapping("/{id}")
    public ResponseEntity<CategoryResponse> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CategoryRequest request,
            @AuthenticationPrincipal Long userId) {

        CategoryResponse response =
                categoryService.updateCategory(id, userId, request);

        return ResponseEntity.ok(response);
    }

    @SecurityRequirement(name = "bearerAuth")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long id,
            @AuthenticationPrincipal Long userId) {

        categoryService.deleteCategory(id, userId);

        return ResponseEntity.noContent().build();
    }
}