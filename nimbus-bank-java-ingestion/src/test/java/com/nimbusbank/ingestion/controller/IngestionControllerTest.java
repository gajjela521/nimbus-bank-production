package com.nimbusbank.ingestion.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.nimbusbank.ingestion.model.IngestionRequest;
import com.nimbusbank.ingestion.service.ScrapingService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(IngestionController.class)
public class IngestionControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ScrapingService scrapingService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testValidIngestionRequest() throws Exception {
        IngestionRequest request = new IngestionRequest();
        request.setDocId("DOC-123");
        request.setSourceUrl("https://example.com/rates");
        request.setCategory("Interest Rates");

        Mockito.when(scrapingService.scrapeAndTransformToMarkdown("https://example.com/rates"))
               .thenReturn("# Example Interest\\n\\nSome formatted JSoup HTML to Markdown text...");

        mockMvc.perform(post("/api/v1/ingestion/process")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("SUCCESS"))
                .andExpect(jsonPath("$.docId").value("DOC-123"));
    }

    @Test
    public void testInvalidUrlRejectsIngestion() throws Exception {
        IngestionRequest request = new IngestionRequest();
        request.setDocId("DOC-999");
        request.setSourceUrl("invalid_url"); // Expected to fail @Pattern
        request.setCategory("Policies");

        mockMvc.perform(post("/api/v1/ingestion/process")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest()); // Controller validation should trigger 400 Validation Error
    }
}
