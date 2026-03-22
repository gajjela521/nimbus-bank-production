package com.nimbusbank.ingestion.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class IngestionRequest {
    
    @NotBlank(message = "Document ID is required.")
    private String docId;
    
    @NotBlank(message = "Source URL is required.")
    @Pattern(regexp = "^(http|https)://.*$", message = "Must be a valid URL.")
    private String sourceUrl;
    
    @NotBlank(message = "Category must be specified (e.g., LoanAmount, BankInfo).")
    private String category;

    public String getDocId() { return docId; }
    public void setDocId(String docId) { this.docId = docId; }

    public String getSourceUrl() { return sourceUrl; }
    public void setSourceUrl(String sourceUrl) { this.sourceUrl = sourceUrl; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}
