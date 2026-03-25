package com.smartcareer.portal.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "gov_jobs")
public class GovJob {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String jobTitle;
    private String organization;
    private String qualification;   // 10th, 12th, Diploma, Degree, Engineering
    private String location;        // State / location
    private String lastDate;

    @Column(length = 2048)
    private String applyLink;

    private LocalDateTime postedDate;

    @PrePersist
    protected void onCreate() {
        if (postedDate == null) {
            postedDate = LocalDateTime.now();
        }
    }
}
