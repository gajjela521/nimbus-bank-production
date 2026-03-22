package com.nimbusbank.ingestion.service;

import com.vladsch.flexmark.html2md.converter.FlexmarkHtmlConverter;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class ScrapingService {

    /**
     * Extracts and converts target tags ('main' or 'article') into Markdown format
     * to prevent noise such as headers or footers, parsing HTML tables properly.
     */
    public String scrapeAndTransformToMarkdown(String url) throws IOException {
        // Validation logic to ensure source URLs are reachable
        Document doc = Jsoup.connect(url).get();

        // Targeted extraction
        Elements mainContent = doc.select("main, article");
        
        // If the targeted tags aren't present, fallback to body
        String htmlContent = mainContent.isEmpty() ? doc.body().html() : mainContent.html();

        // Transformation Layer: Flexmark mapping
        FlexmarkHtmlConverter converter = FlexmarkHtmlConverter.builder().build();
        return converter.convert(htmlContent);
    }
}
