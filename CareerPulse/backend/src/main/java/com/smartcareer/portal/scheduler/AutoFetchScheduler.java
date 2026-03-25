package com.smartcareer.portal.scheduler;

import com.smartcareer.portal.service.GovtJobFetchService;
import com.smartcareer.portal.service.ITJobFetchService;
import com.smartcareer.portal.service.NewsFetchService;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class AutoFetchScheduler {

    @Autowired
    private NewsFetchService newsFetchService;

    @Autowired
    private ITJobFetchService itJobFetchService;

    @Autowired
    private GovtJobFetchService govtJobFetchService;

    @PostConstruct
    public void init() {
        fetchNews();
        fetchITJobs();
        fetchGovtJobs();
    }

    // Every 6 hours
    @Scheduled(fixedRate = 21600000)
    public void fetchNews() {
        System.out.println("Fetching News automatically...");
        newsFetchService.fetchAllNews();
    }

    // Every 6 hours
    @Scheduled(fixedRate = 21600000)
    public void fetchITJobs() {
        System.out.println("Fetching IT Jobs automatically...");
        itJobFetchService.fetchITJobs();
    }

    // Every 12 hours
    @Scheduled(fixedRate = 43200000)
    public void fetchGovtJobs() {
        System.out.println("Fetching Government Jobs automatically...");
        govtJobFetchService.fetchGovtJobs();
    }
}
