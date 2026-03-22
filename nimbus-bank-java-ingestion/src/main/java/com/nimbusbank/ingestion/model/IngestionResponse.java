package com.nimbusbank.ingestion.model;

public class IngestionResponse {
    private String status;
    private String docId;
    private int chunksProcessed;

    public IngestionResponse(String status, String docId, int chunksProcessed) {
        this.status = status;
        this.docId = docId;
        this.chunksProcessed = chunksProcessed;
    }

    public String getStatus() { return status; }
    public String getDocId() { return docId; }
    public int getChunksProcessed() { return chunksProcessed; }
}
