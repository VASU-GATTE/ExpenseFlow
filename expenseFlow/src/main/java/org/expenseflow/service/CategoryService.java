package org.expenseflow.service;

import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.CategoryRequest;
import org.expenseflow.dto.CategoryResponse;
import org.expenseflow.entity.Category;
import org.expenseflow.entity.CategoryType;
import org.expenseflow.entity.User;
import org.expenseflow.exception.CategoryInUseException;
import org.expenseflow.exception.ResourceNotFoundException;
import org.expenseflow.repository.CategoryRepository;
import org.expenseflow.repository.TransactionRepository;
import org.expenseflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;

    @Transactional
    public CategoryResponse createCategory(
            CategoryRequest request, Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Category category = new Category();

        category.setName(request.getName());
        category.setType(request.getType());
        category.setUser(user);

        Category savedCategory = categoryRepository.save(category);

        return new CategoryResponse(
                savedCategory.getId(),
                savedCategory.getName(),
                savedCategory.getType().name()
        );
    }

    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllCategories(Long userId) {

        List<Category> categories =
                categoryRepository.findByUserIsNullOrUser_Id(userId);

        return categories.stream()
                .map(category -> new CategoryResponse(
                        category.getId(),
                        category.getName(),
                        category.getType().name()
                ))
                .toList();
    }
    @Transactional(readOnly = true)
    public List<CategoryResponse> getCategoriesByType(
            Long userId, CategoryType type) {

        List<Category> categories =
                categoryRepository.findAvailableCategoriesByType(userId, type);

        return categories.stream()
                .map(category -> new CategoryResponse(
                        category.getId(),
                        category.getName(),
                        category.getType().name()
                ))
                .toList();
    }

    @Transactional
    public CategoryResponse updateCategory(
            Long categoryId,
            Long userId,
            CategoryRequest request) {

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found"));

        // Check ownership
        if (category.getUser() == null ||
                !category.getUser().getId().equals(userId)) {

            throw new ResourceNotFoundException("Category not found");
        }

        // Changing the type would mismatch existing transactions
        if (category.getType() != request.getType()
                && transactionRepository.existsByCategory_Id(categoryId)) {
            throw new CategoryInUseException(
                    "Cannot change the type of a category that has transactions");
        }

        category.setName(request.getName());
        category.setType(request.getType());

        Category updated = categoryRepository.save(category);

        return new CategoryResponse(
                updated.getId(),
                updated.getName(),
                updated.getType().name()
        );
    }

    @Transactional
    public void deleteCategory(Long categoryId, Long userId) {

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found"));

        // Verify category ownership
        if (category.getUser() == null ||
                !category.getUser().getId().equals(userId)) {

            throw new ResourceNotFoundException("Category not found");
        }

        boolean isUsed = transactionRepository
                .existsByCategory_Id(categoryId);

        if (isUsed) {
            throw new CategoryInUseException(
                    "Cannot delete category because it is used by existing transactions"
            );
        }

        categoryRepository.delete(category);
    }
}