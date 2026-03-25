package com.smartcareer.portal.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import java.util.*;

@Service
public class GeminiService {

    @Value("${gemini.api.key:}")
    private String apiKey;

    private final String API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=";

    public String generateRoadmapResponse(String role) {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            return getMockResponse(role); // Fallback to mock so UI works out-of-the-box
        }

        RestTemplate restTemplate = new RestTemplate();
        String url = API_URL + apiKey;

        String prompt = "Create a structured Career Roadmap for a candidate learning to be a " + role + ". " +
                "You MUST return EXACTLY 3 stages in your JSON response array:\n" +
                "1. Stage 1: 'Essential Skills for the role' (List core fundamental skills with titles and descriptions)\n" +
                "2. Stage 2: 'Advanced & Modern Trends' (List current trending frameworks, tools, in-demand topics for this role)\n" +
                "3. Stage 3: 'Learning Resources & Path notes' (List node-topics with official Doc links and suggested video titles)\n" +
                "Structure MUST be EXACTLY: [ { \"stage\": \"Stage 1\", \"topics\": [ { \"title\": \"Topic\", \"description\": \"Details\", \"docLink\": \"url\", \"ytSearch\": \"search_text\" } ] } ]\n" +
                "Reply ONLY with the raw valid JSON text without Markdown wrapper tags like ```json.";

        Map<String, Object> requestBody = new HashMap<>();
        Map<String, Object> contentNode = new HashMap<>();
        Map<String, Object> partsNode = new HashMap<>();
        partsNode.put("text", prompt);
        contentNode.put("parts", Collections.singletonList(partsNode));
        requestBody.put("contents", Collections.singletonList(contentNode));

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
            if (response.getStatusCode() == HttpStatus.OK) {
                Map responseBody = response.getBody();
                List candidates = (List) responseBody.get("candidates");
                if (candidates != null && !candidates.isEmpty()) {
                    Map candidate = (Map) candidates.get(0);
                    Map content = (Map) candidate.get("content");
                    if (content != null) {
                        List parts = (List) content.get("parts");
                        if (parts != null && !parts.isEmpty()) {
                            Map part = (Map) parts.get(0);
                            String responseText = (String) part.get("text");
                            return responseText.trim().replaceAll("^```json|```$", "");
                        }
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return getMockResponse(role);
    }

    private String getMockResponse(String role) {
        return "[ {\"stage\": \"1. Foundation (" + role + ")\", \"topics\": [ { \"title\": \"HTML/CSS fundamentals\", \"description\": \"Basic responsive layouts design rules\", \"docLink\": \"https://developer.mozilla.org\", \"ytSearch\": \"html css tutorial\" }, { \"title\": \"Core programming paradigm\", \"description\": \"variables loops logic arrays\", \"docLink\": \"https://javascript.info\", \"ytSearch\": \"core programming tutorial\" } ] }, {\"stage\": \"2. Frameworks & SDK Tooling\", \"topics\": [ { \"title\": \"State Management Hooks\", \"description\": \"flux redux context layout hooks\", \"docLink\": \"https://angular.io\", \"ytSearch\": \"angular learning node flow\" } ] } ]";
    }
}
