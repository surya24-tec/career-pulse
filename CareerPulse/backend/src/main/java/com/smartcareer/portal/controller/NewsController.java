package com.smartcareer.portal.controller;

import com.smartcareer.portal.model.News;
import com.smartcareer.portal.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/news")
public class NewsController {

    @Autowired
    private NewsRepository newsRepository;

    @Autowired
    private com.smartcareer.portal.scheduler.AutoFetchScheduler scheduler;

    @GetMapping("/fetch")
    public ResponseEntity<String> triggerFetch() {
        System.out.println("Manually triggering news fetch via endpoint...");
        scheduler.fetchNews();
        return ResponseEntity.ok("Fetch triggered for English and Tamil News!");
    }

    // GET /api/news
    // GET /api/news?language=english
    // GET /api/news?language=tamil
    // GET /api/news?language=english&category=Technology
    @GetMapping
    public List<News> getAllNews(
            @RequestParam(required = false) String language,
            @RequestParam(required = false) String category) {

        if (language != null && !language.isEmpty() && category != null && !category.isEmpty()) {
            return newsRepository.findByLanguageIgnoreCaseAndCategoryIgnoreCaseOrderByPublishedDateDesc(language, category);
        } else if (language != null && !language.isEmpty()) {
            return newsRepository.findByLanguageIgnoreCaseOrderByPublishedDateDesc(language);
        } else if (category != null && !category.isEmpty()) {
            return newsRepository.findByCategoryIgnoreCaseOrderByPublishedDateDesc(category);
        }
        return newsRepository.findAllByOrderByPublishedDateDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<News> getNewsById(@PathVariable Long id) {
        return newsRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<News> searchNews(@RequestParam String q) {
        return newsRepository.findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(q, q);
    }

    @PostMapping
    public News createNews(@RequestBody News news) {
        if (news.getPublishedDate() == null) news.setPublishedDate(LocalDateTime.now());
        if (news.getLanguage() == null) news.setLanguage("english");
        return newsRepository.save(news);
    }

    @PutMapping("/{id}")
    public ResponseEntity<News> updateNews(@PathVariable Long id, @RequestBody News details) {
        return newsRepository.findById(id)
                .map(news -> {
                    news.setTitle(details.getTitle());
                    news.setDescription(details.getDescription());
                    news.setSource(details.getSource());
                    news.setNewsUrl(details.getNewsUrl());
                    news.setImageUrl(details.getImageUrl());
                    news.setCategory(details.getCategory());
                    news.setLanguage(details.getLanguage());
                    return ResponseEntity.ok(newsRepository.save(news));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNews(@PathVariable Long id) {
        if (!newsRepository.existsById(id)) return ResponseEntity.notFound().build();
        newsRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
