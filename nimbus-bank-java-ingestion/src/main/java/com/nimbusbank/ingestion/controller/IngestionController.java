package com.nimbusbank.ingestion.controller;

import com.nimbusbank.ingestion.model.IngestionRequest;
import com.nimbusbank.ingestion.model.IngestionResponse;
import com.nimbusbank.ingestion.service.ScrapingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ingestion")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class IngestionController {

    private final ScrapingService scrapingService;

    @Autowired
    public IngestionController(ScrapingService scrapingService) {
        this.scrapingService = scrapingService;
    }

    @PostMapping("/process")
    public ResponseEntity<IngestionResponse> processIngestion(@Valid @RequestBody IngestionRequest request) {
        try {
            // Initiate JSoup Scraping pipeline & Flexmark transformation
            String markdown = scrapingService.scrapeAndTransformToMarkdown(request.getSourceUrl());

            // Here we would implement the "Small-to-Large" chunking logic 
            // and trigger an Azure Event Grid subscription as per architectural design.
            int chunkCount = (markdown.length() / 500) + 1; // Simulated chunk amount based on characters

            return ResponseEntity.ok(
                new IngestionResponse("SUCCESS", request.getDocId(), chunkCount)
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new IngestionResponse("FAILED - " + e.getMessage(), request.getDocId(), 0));
        }
    }
}
