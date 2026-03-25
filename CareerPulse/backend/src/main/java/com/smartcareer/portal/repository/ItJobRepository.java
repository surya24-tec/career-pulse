package com.smartcareer.portal.repository;

import com.smartcareer.portal.model.ItJob;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItJobRepository extends JpaRepository<ItJob, Long> {
    List<ItJob> findAllByOrderByPostedDateDesc();

    List<ItJob> findByJobTitleContainingIgnoreCaseOrCompanyNameContainingIgnoreCase(String role, String company);

    boolean existsByApplyLink(String link);

    @Query("SELECT j FROM ItJob j WHERE " +
           "(:role IS NULL OR LOWER(j.jobTitle) LIKE LOWER(CONCAT('%', :role, '%'))) AND " +
           "(:location IS NULL OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:experience IS NULL OR j.experienceRequired = :experience) " +
           "ORDER BY j.postedDate DESC")
    List<ItJob> findFiltered(@Param("role") String role,
                             @Param("location") String location,
                             @Param("experience") String experience);
}
