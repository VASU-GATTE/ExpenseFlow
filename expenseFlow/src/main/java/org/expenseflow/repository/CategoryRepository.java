package org.expenseflow.repository;

import org.expenseflow.entity.Category;
import org.expenseflow.entity.CategoryType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category,Long> {
    List<Category> findByUser_Id(Long userId);
    List<Category> findByUserIsNullOrUser_Id(Long userId);
    @Query("""
    SELECT c FROM Category c
    WHERE (c.user IS NULL OR c.user.id = :userId)
    AND c.type = :type
    """)
    List<Category> findAvailableCategoriesByType(
            @Param("userId") Long userId,
            @Param("type") CategoryType type);
}
