package com.smartcareer.portal.controller;

import com.smartcareer.portal.model.ItJob;
import com.smartcareer.portal.repository.ItJobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/it-jobs")
public class ItJobController {

    @Autowired
    private ItJobRepository itJobRepository;

    // GET /api/it-jobs
    // GET /api/it-jobs?role=Java&location=Chennai&experience=1-3 years
    @GetMapping
    public List<ItJob> getAllJobs(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String experience) {

        boolean hasRole = role != null && !role.isEmpty();
        boolean hasLoc = location != null && !location.isEmpty();
        boolean hasExp = experience != null && !experience.isEmpty();

        if (hasRole || hasLoc || hasExp) {
            return itJobRepository.findFiltered(
                    hasRole ? role : null,
                    hasLoc ? location : null,
                    hasExp ? experience : null
            );
        }
        return itJobRepository.findAllByOrderByPostedDateDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ItJob> getJobById(@PathVariable Long id) {
        return itJobRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<ItJob> searchJobs(@RequestParam String q) {
        return itJobRepository.findByJobTitleContainingIgnoreCaseOrCompanyNameContainingIgnoreCase(q, q);
    }

    @PostMapping
    public ItJob createJob(@RequestBody ItJob job) {
        if (job.getPostedDate() == null) job.setPostedDate(LocalDateTime.now());
        return itJobRepository.save(job);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ItJob> updateJob(@PathVariable Long id, @RequestBody ItJob details) {
        return itJobRepository.findById(id)
                .map(job -> {
                    job.setCompanyName(details.getCompanyName());
                    job.setJobTitle(details.getJobTitle());
                    job.setEmploymentType(details.getEmploymentType());
                    job.setLocation(details.getLocation());
                    job.setExperienceRequired(details.getExperienceRequired());
                    job.setApplyLink(details.getApplyLink());
                    return ResponseEntity.ok(itJobRepository.save(job));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        if (!itJobRepository.existsById(id)) return ResponseEntity.notFound().build();
        itJobRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
