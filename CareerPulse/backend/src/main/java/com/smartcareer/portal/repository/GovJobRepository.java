package com.smartcareer.portal.repository;

import com.smartcareer.portal.model.GovJob;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GovJobRepository extends JpaRepository<GovJob, Long> {
    List<GovJob> findAllByOrderByPostedDateDesc();

    List<GovJob> findByJobTitleContainingIgnoreCaseOrOrganizationContainingIgnoreCase(String title, String org);

    boolean existsByApplyLink(String link);

    @Query("SELECT g FROM GovJob g WHERE " +
           "(:qualification IS NULL OR LOWER(g.qualification) LIKE LOWER(CONCAT('%', :qualification, '%'))) AND " +
           "(:state IS NULL OR LOWER(g.location) LIKE LOWER(CONCAT('%', :state, '%'))) " +
           "ORDER BY g.postedDate DESC")
    List<GovJob> findFiltered(@Param("qualification") String qualification,
                              @Param("state") String state);
}
