package com.smartcareer.portal.service;

import com.smartcareer.portal.model.News;
import com.smartcareer.portal.repository.NewsRepository;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class NewsFetchService {

    @Autowired
    private NewsRepository newsRepository;

    public void fetchAllNews() {
        fetchEnglishNews();
        fetchTamilNews();
    }

    public void fetchEnglishNews() {
        String url = "https://www.thehindu.com/feeder/default.rss";
        System.out.println("Scraping English news from RSS: " + url);
        try {
            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                    .timeout(5000)
                    .get();

            Elements items = doc.select("item");
            int count = 0;
            for (Element item : items) {
                String title = item.select("title").text().trim();
                String href = item.select("link").text().trim();
                String description = item.select("description").text().trim();

                if (!title.isEmpty() && !href.isEmpty()) {
                    saveArticleScraped(title, description, href, null, "General", "The Hindu", "english");
                    count++;
                    if (count >= 15) break; 
                }
            }
            System.out.println("Fetched " + count + " English News items from RSS.");
            
            // If RSS fails or empty, attempt direct index fallback
            if (count == 0) {
                fetchEnglishNewsFallback();
            }
            
        } catch (Exception e) {
            System.err.println("Error scraping The Hindu RSS: " + e.getMessage());
            fetchEnglishNewsFallback();
        }
    }

    private void fetchEnglishNewsFallback() {
        String url = "https://www.thehindu.com";
        try {
            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0")
                    .timeout(5000)
                    .get();
            Elements links = doc.select("a");
            int count = 0;
            for (Element link : links) {
                String title = link.text().trim();
                String href = link.absUrl("href");
                if (title.length() > 20 && href.contains("thehindu.com/news/")) {
                    saveArticleScraped(title, "", href, null, "General", "The Hindu", "english");
                    count++;
                    if (count >= 10) break;
                }
            }
        } catch (Exception e) {
             System.err.println("Fallback scraping failed: " + e.getMessage());
        }
    }

    public void fetchTamilNews() {
        String url = "https://polimernews.com";
        System.out.println("Scraping Tamil news from " + url);
        try {
            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                    .timeout(5000)
                    .get();

            Elements articles = doc.select("a.gh-card-title-link");
            int count = 0;
            for (Element article : articles) {
                String title = article.text().trim();
                String href = article.absUrl("href");

                if (!title.isEmpty() && !href.isEmpty()) {
                    saveArticleScraped(title, "", href, null, "General", "Polimer News", "tamil");
                    count++;
                    if (count >= 15) break;
                }
            }
            System.out.println("Fetched " + count + " Tamil News items.");
        } catch (Exception e) {
            System.err.println("Error scraping Polimer News: " + e.getMessage());
        }
    }

    private void saveArticleScraped(String title, String description, String url, String imageUrl, String category, String source, String language) {
        if (url != null && !url.isEmpty() && !newsRepository.existsByNewsUrl(url)) {
            News news = new News();
            news.setTitle(title.length() > 2000 ? title.substring(0, 1997) + "..." : title);
            news.setDescription(description);
            news.setNewsUrl(url);
            news.setImageUrl(imageUrl);
            news.setCategory(category);
            news.setLanguage(language);
            news.setSource(source);
            news.setPublishedDate(LocalDateTime.now());
            newsRepository.save(news);
        }
    }
}
