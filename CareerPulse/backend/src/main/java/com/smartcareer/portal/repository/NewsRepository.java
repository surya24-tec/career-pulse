package com.smartcareer.portal.repository;

import com.smartcareer.portal.model.News;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NewsRepository extends JpaRepository<News, Long> {
    List<News> findAllByOrderByPublishedDateDesc();

    List<News> findByLanguageIgnoreCaseOrderByPublishedDateDesc(String language);

    List<News> findByCategoryIgnoreCaseOrderByPublishedDateDesc(String category);

    List<News> findByLanguageIgnoreCaseAndCategoryIgnoreCaseOrderByPublishedDateDesc(String language, String category);

    List<News> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String title, String description);

    boolean existsByNewsUrl(String newsUrl);

    @Query("SELECT n FROM News n WHERE " +
            "(:language IS NULL OR LOWER(n.language) = LOWER(:language)) AND " +
            "(:category IS NULL OR LOWER(n.category) = LOWER(:category)) " +
            "ORDER BY n.publishedDate DESC")
    List<News> findFiltered(@Param("language") String language, @Param("category") String category);
}
