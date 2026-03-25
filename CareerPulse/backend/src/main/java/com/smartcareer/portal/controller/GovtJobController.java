package com.smartcareer.portal.controller;

import com.smartcareer.portal.model.GovJob;
import com.smartcareer.portal.repository.GovJobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/govt-jobs")
public class GovtJobController {

    @Autowired
    private GovJobRepository govJobRepository;

    // GET /api/govt-jobs
    // GET /api/govt-jobs?qualification=Degree&state=Tamil Nadu
    @GetMapping
    public List<GovJob> getAllJobs(
            @RequestParam(required = false) String qualification,
            @RequestParam(required = false) String state) {

        boolean hasQual = qualification != null && !qualification.isEmpty();
        boolean hasState = state != null && !state.isEmpty();

        if (hasQual || hasState) {
            return govJobRepository.findFiltered(
                    hasQual ? qualification : null,
                    hasState ? state : null
            );
        }
        return govJobRepository.findAllByOrderByPostedDateDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<GovJob> getJobById(@PathVariable Long id) {
        return govJobRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<GovJob> searchJobs(@RequestParam String q) {
        return govJobRepository.findByJobTitleContainingIgnoreCaseOrOrganizationContainingIgnoreCase(q, q);
    }

    @PostMapping
    public GovJob createJob(@RequestBody GovJob job) {
        if (job.getPostedDate() == null) job.setPostedDate(LocalDateTime.now());
        return govJobRepository.save(job);
    }

    @PutMapping("/{id}")
    public ResponseEntity<GovJob> updateJob(@PathVariable Long id, @RequestBody GovJob details) {
        return govJobRepository.findById(id)
                .map(job -> {
                    job.setJobTitle(details.getJobTitle());
                    job.setOrganization(details.getOrganization());
                    job.setQualification(details.getQualification());
                    job.setLocation(details.getLocation());
                    job.setLastDate(details.getLastDate());
                    job.setApplyLink(details.getApplyLink());
                    return ResponseEntity.ok(govJobRepository.save(job));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        if (!govJobRepository.existsById(id)) return ResponseEntity.notFound().build();
        govJobRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
