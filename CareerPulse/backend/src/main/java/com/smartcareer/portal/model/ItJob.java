package com.smartcareer.portal.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "it_jobs")
public class ItJob {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String companyName;
    private String jobTitle;
    private String location;
    private String experienceRequired;  // 0-1 years, 1-3 years, 3-5 years, 5+ years
    private String employmentType;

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
