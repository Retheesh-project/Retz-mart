package com.retzmart.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/categories")
public class CategoryController {

    // Static list mirroring the frontend's category bar; move to a DB table if categories need to be editable.
    private static final List<Map<String, String>> CATEGORIES = List.of(
            Map.of("id", "all", "name", "All Products", "icon", "🛍️"),
            Map.of("id", "electronics", "name", "Electronics", "icon", "📱"),
            Map.of("id", "fashion", "name", "Fashion", "icon", "👗"),
            Map.of("id", "furniture", "name", "Furniture", "icon", "🛋️"),
            Map.of("id", "appliances", "name", "Appliances", "icon", "🍳"),
            Map.of("id", "grocery", "name", "Grocery", "icon", "🛒"),
            Map.of("id", "beauty", "name", "Beauty", "icon", "💄"),
            Map.of("id", "sports", "name", "Sports", "icon", "⚽"),
            Map.of("id", "toys", "name", "Toys", "icon", "🧸"),
            Map.of("id", "travel", "name", "Travel", "icon", "✈️")
    );

    @GetMapping
    public List<Map<String, String>> getCategories() {
        return CATEGORIES;
    }
}
