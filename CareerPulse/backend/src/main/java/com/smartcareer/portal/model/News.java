package com.smartcareer.portal.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "news")
public class News {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 2048)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String category; // Technology, Business, Politics, Sports, Entertainment, Education
    private String source;
    private String language; // english, tamil

    @Column(length = 2048)
    private String newsUrl;

    @Column(length = 2048)
    private String imageUrl;

    private LocalDateTime publishedDate;

    @PrePersist
    protected void onCreate() {
        if (publishedDate == null) {
            publishedDate = LocalDateTime.now();
        }
    }
}
