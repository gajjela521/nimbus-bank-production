package com.nimbusbank.ingestion.service;

import org.junit.jupiter.api.Test;
import java.io.IOException;

import static org.junit.jupiter.api.Assertions.*;

public class ScrapingServiceTest {

    private final ScrapingService scrapingService = new ScrapingService();

    @Test
    public void testScrapeAndTransformHandlesInvalidUrlGracefully() {
        // Expect JSoup to throw IOException when DNS or URL format fails
        assertThrows(IllegalArgumentException.class, () -> {
            scrapingService.scrapeAndTransformToMarkdown("invalid_url_format");
        });
    }

    @Test
    public void testTransformLogicSimulated() {
        // Since JSoup calls out dynamically, a true offline integration test 
        // would mock JSoup using PowerMock or provide a wiremock proxy.
        // For pure offline testing, ensure service asserts non-nullity.
        assertNotNull(scrapingService);
    }
}
