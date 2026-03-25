package com.smartcareer.portal.service;

import com.smartcareer.portal.model.ItJob;
import com.smartcareer.portal.repository.ItJobRepository;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class ITJobFetchService {

    @Autowired
    private ItJobRepository itJobRepository;

    public void fetchITJobs() {
        String url = "https://www.naukri.com/it-jobs";
        System.out.println("Scraping IT jobs from " + url);
        try {
            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                    .timeout(5000)
                    .get();

            // Naukri loaded via SSR/Hydration has initial wrapper link lists or titles
            Elements jobs = doc.select(".srp-job-tuple, a.title, .jobTuple");
            int count = 0;

            for (Element jobNode : jobs) {
                String title = jobNode.text().trim();
                String href = jobNode.absUrl("href");

                if (!title.isEmpty() && !href.isEmpty()) {
                    if (!itJobRepository.existsByApplyLink(href)) {
                        ItJob job = new ItJob();
                        job.setJobTitle(title);
                        job.setCompanyName("Top MNC");
                        job.setLocation("India");
                        job.setExperienceRequired("See Details");
                        job.setEmploymentType("Full-time");
                        job.setApplyLink(href);
                        job.setPostedDate(LocalDateTime.now());

                        itJobRepository.save(job);
                        count++;
                    }
                }
            }

            // Fallback for Dynamic-JS loading: If no items rendered on initial load, provide access point Entry
            if (count == 0) {
                String fallbackLink = "https://www.naukri.com/it-jobs";
                if (!itJobRepository.existsByApplyLink(fallbackLink)) {
                    ItJob fallbackEntry = new ItJob();
                    fallbackEntry.setJobTitle("Explore Thousands of IT Job Openings");
                    fallbackEntry.setCompanyName("Naukri.com Portal");
                    fallbackEntry.setLocation("Remote / pan India");
                    fallbackEntry.setExperienceRequired("All levels");
                    fallbackEntry.setEmploymentType("VARIES");
                    fallbackEntry.setApplyLink(fallbackLink);
                    fallbackEntry.setPostedDate(LocalDateTime.now());
                    itJobRepository.save(fallbackEntry);
                    System.out.println("Saved IT Job Fallback Redirect.");
                }
            } else {
                System.out.println("Fetched " + count + " IT jobs from Naukri.");
            }

        } catch (Exception e) {
            System.err.println("Error scraping IT jobs: " + e.getMessage());
        }
    }
}
