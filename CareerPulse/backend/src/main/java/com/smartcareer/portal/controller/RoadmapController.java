package com.smartcareer.portal.controller;

import com.smartcareer.portal.service.GeminiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/roadmap")
@CrossOrigin(origins = "http://localhost:4200")
public class RoadmapController {

    @Autowired
    private GeminiService geminiService;

    @GetMapping
    public ResponseEntity<String> getRoadmap(@RequestParam String role) {
        String json = geminiService.generateRoadmapResponse(role);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        return new ResponseEntity<>(json, headers, HttpStatus.OK);
    }
}
