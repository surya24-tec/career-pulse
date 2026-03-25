package com.smartcareer.portal.service;

import com.smartcareer.portal.model.GovJob;
import com.smartcareer.portal.repository.GovJobRepository;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class GovtJobFetchService {

    @Autowired
    private GovJobRepository govJobRepository;

    public void fetchGovtJobs() {
        String url = "https://www.tn.gov.in/job_opportunity.php";
        System.out.println("Scraping TN Govt jobs from " + url);
        try {
            Document doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                    .timeout(5000)
                    .get();

            Elements links = doc.select(".content a, .content-area a");
            int count = 0;
            for (Element link : links) {
                String title = link.text().trim();
                String href = link.absUrl("href");

                if (!title.isEmpty() && title.length() > 10 && !href.isEmpty()) {
                    if (!govJobRepository.existsByApplyLink(href)) {
                        GovJob job = new GovJob();
                        job.setJobTitle(title);
                        job.setOrganization("Government of Tamil Nadu");
                        job.setQualification("See Link Details");
                        job.setLocation("Tamil Nadu");
                        job.setLastDate("Check Notification");
                        job.setApplyLink(href);
                        job.setPostedDate(LocalDateTime.now());

                        govJobRepository.save(job);
                        count++;
                        if (count >= 15) break;
                    }
                }
            }
            System.out.println("Fetched " + count + " TN Govt jobs.");
        } catch (Exception e) {
            System.err.println("Error scraping Govt jobs: " + e.getMessage());
        }
    }
}
