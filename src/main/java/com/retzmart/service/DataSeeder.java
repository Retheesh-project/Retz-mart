package com.retzmart.service;

import com.retzmart.entity.Product;
import com.retzmart.entity.PromoCode;
import com.retzmart.repository.ProductRepository;
import com.retzmart.repository.PromoCodeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Seeds the in-memory H2 database with a realistic product catalog on startup,
 * mirroring the categories and hero products from the original frontend mock data.
 * Swap this out for a real data-import job (CSV/DB migration) in production.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final PromoCodeRepository promoCodeRepository;
    private final Random random = new Random(42); // fixed seed for reproducible demo data

    public DataSeeder(ProductRepository productRepository, PromoCodeRepository promoCodeRepository) {
        this.productRepository = productRepository;
        this.promoCodeRepository = promoCodeRepository;
    }

    private static final Map<String, Map<String, String>> SPECS = Map.of(
            "electronics", Map.of("Warranty", "1 Year Manufacturer", "Origin", "India", "Model Year", "2025", "Connectivity", "Bluetooth, Wi-Fi"),
            "fashion", Map.of("Material", "Premium Breathable Blend", "Fit", "Regular / Fit to Size", "Wash", "Machine Washable", "Gender", "Unisex"),
            "furniture", Map.of("Material", "Teak Wood & Fabric", "Assembly", "Carpenter Provided", "Warranty", "3 Year Warranty", "Finish", "Natural Wood"),
            "appliances", Map.of("Power", "750W / 220V AC", "Warranty", "2 Year Product", "Star Rating", "5-Star Energy Saved", "Control", "Smart Digital Touch"),
            "grocery", Map.of("Type", "Organic / FSSAI Approved", "Expiry", "6 Months from Packing", "Storage", "Cool and Dry Place", "Pack Type", "Bio-degradable"),
            "beauty", Map.of("Type", "Dermatologically Tested", "Paraben Free", "Yes", "Cruelty Free", "Yes", "Skin Type", "All Skin Types"),
            "sports", Map.of("Material", "Heavy-duty Grade", "Waterproof", "Water-resistant", "Warranty", "6 Months replacement", "Ideal for", "Ages 10 & Above"),
            "toys", Map.of("Safety Standard", "EN71 Certified", "Battery Required", "No / Manual Play", "Material", "Non-toxic ABS Plastic", "Age Limit", "3+ Years"),
            "travel", Map.of("Waterproof", "Yes", "Lock Type", "TSA Approved", "Material", "Polycarbonate Shell", "Wheels", "360-degree Spinner")
    );

    private static final Map<String, String> DESC = Map.of(
            "electronics", "Top tier performance meeting stunning design. Experience premium engineering, smart connectivity, and lasting battery life.",
            "fashion", "Tailored to perfection with soft, durable fabrics. Elevate your everyday style with this versatile piece designed for optimal comfort.",
            "furniture", "Handcrafted comfort that compliments your home style. Features heavy-duty framing, sleek profiles, and premium fabric texture.",
            "appliances", "Engineered for efficient daily chores. Features smart energy-saving modes, elegant layouts, and quick-action digital controls.",
            "grocery", "100% organic, handpicked directly from the fields. Processed under strict sanitary measures to ensure maximum health and purity.",
            "beauty", "Nourishing formula that revitalizes and glows. Crafted with natural botanicals, free of harmful synthetic chemicals and parabens.",
            "sports", "High-end athletic equipment designed to boost performance. Resists severe impacts, fits comfortably, and assists in workout tracking.",
            "toys", "Fosters creativity, visual tracking, and cognitive learning in young minds. Crafted with child-safe, rounded-edge materials.",
            "travel", "Lightweight, ultra-durable luggage designed for the global traveler. Secure locking systems, glide-wheels, and scratch-resistant panels."
    );

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            seedProducts();
        }
        if (promoCodeRepository.count() == 0) {
            promoCodeRepository.save(PromoCode.builder().code("WELCOME10").discountRate(0.10).active(true).build());
        }
    }

    private void seedProducts() {
        List<Product> products = new ArrayList<>();
        products.addAll(heroProducts());

        Map<String, String[]> brands = Map.of(
                "electronics", new String[]{"Dell", "HP", "Lenovo", "Asus", "Xiaomi", "Realme", "Sony", "Boat", "JBL", "OnePlus", "Logitech", "Anker"},
                "fashion", new String[]{"Puma", "Adidas", "Reebok", "Levis", "Wrangler", "Allen Solly", "Biba", "Bata", "Fossil", "Ray-Ban", "Tommy Hilfiger"},
                "furniture", new String[]{"Godrej Interio", "Sleepwell", "Wakefit", "Home Centre", "IKEA", "Durian", "Pepperfry"},
                "appliances", new String[]{"Philips", "Bajaj", "Prestige", "Usha", "Samsung", "LG", "Whirlpool", "Morphy Richards", "Havells"},
                "grocery", new String[]{"Tata", "Catch", "Fortune", "Aashirvaad", "Nestle", "Dabur", "Saffola", "Britannia", "Cadbury"},
                "beauty", new String[]{"Nivea", "Dove", "Neutrogena", "Mamaearth", "Maybelline", "The Body Shop", "Lakme", "Biotique"},
                "sports", new String[]{"Yonex", "Nivia", "Cosco", "Quechua", "MuscleBlaze", "Speedo", "USI", "Fitkit"},
                "toys", new String[]{"Funskool", "Fisher-Price", "Barbie", "Monopoly", "NERF", "LEGO", "Claymation"},
                "travel", new String[]{"American Tourister", "Skybags", "VIP", "Wildcraft", "Safari", "Quechua"}
        );

        Map<String, String[]> nouns = Map.of(
                "electronics", new String[]{"Gaming Monitor", "Wireless Mouse", "Mechanical Keyboard", "Power Bank 20000mAh", "Bluetooth Speaker", "HD Webcam", "4K Smart TV", "Dual Band Router", "USB-C Fast Charger", "SSD External 1TB", "Action Camera", "Earbuds TWS Pro", "Smart Fitness Watch"},
                "fashion", new String[]{"Slim Fit Chinos", "Cotton Crewneck Tee", "Running Joggers", "Sports Track Jacket", "Premium Leather Belt", "Polarized Sunglasses", "Aviator Specs", "Crossbody Tote Bag", "Canvas Casual Shoes", "Formal Leather Oxfords", "Printed Summer Saree", "Traditional Kurta Set"},
                "furniture", new String[]{"Orthopedic Queen Bed", "Accent Armchair", "5-Tier Bookshelf", "Coffee Table Glass Top", "Dining Set 4-Seater", "Wall Hanging Mirror", "LED Desk Study Lamp", "Bamboo Laundry Basket", "Metal Shoe Storage Rack", "Wooden Bedside Drawer", "Corner L-Shape Sofa Set"},
                "appliances", new String[]{"Convection Microwave 23L", "Steam Iron 2000W", "Digital Induction Cooktop", "Food Processor & Mixer", "Electric Kettle 1.8L", "Air Purifier HEPA Filter", "1.5 Ton Split Inverter AC", "Double Door Refrigerator", "Juicer Blender Extractor"},
                "grocery", new String[]{"Whole Wheat Atta 10kg", "Pure Cow Ghee 1L", "Refined Sunflower Oil 5L", "Organic Green Tea Pack", "Premium Almonds Dry Fruit", "Rich Cocoa Milk Chocolate", "Natural Forest Honey 500g", "Iodized Table Salt 1kg", "Mixed Fruit Jam Jar"},
                "beauty", new String[]{"Sunscreen SPF 50 Gel", "Hydrating Face Wash", "Vitamin C Daily Serum", "Moisturizing Body Lotion", "Matte Nail Polish Pack", "Exfoliating Scrub Apricot", "Tea Tree Acne Gel", "Conditioning Hair Mask", "Waterproof Eye Mascara"},
                "sports", new String[]{"Carbon Fiber Badminton Racket", "Premium Latex Yoga Mat", "Dumbbells Set 10kg", "Pro Swimming Goggles", "Heavy Gym Resistance Bands", "Whey Protein Isolate 1kg", "Graphite Tennis Racket", "Adjustable Speed Jump Rope", "Hydration Flask Insulated"},
                "toys", new String[]{"DIY Chemistry Lab Kit", "Magnetic Building Blocks", "Interactive Plush Puppy", "Classic Monopoly Board Game", "Dual Blaster Dart Gun", "Educational Wooden Abacus", "Remote Control Racing Car", "Watercolor Paint Set", "Multi-shape Jigsaw Puzzle"},
                "travel", new String[]{"Waterproof Trekking Backpack", "Canvas Waist Pouch", "Compact Memory Foam Pillow", "Universal Travel Adapter", "Anti-theft Daypack", "Foldable Hanging Toiletry Bag", "Underseat Cabin Duffle Bag", "Premium Eye Sleep Mask", "Hard Case Toiletries Kit"}
        );

        Map<String, String[]> icons = Map.of(
                "electronics", new String[]{"📱", "📺", "🎧", "💻", "📷", "🔊", "⌚", "🎮", "🔋", "🔌"},
                "fashion", new String[]{"👕", "👖", "👗", "🧥", "👚", "👔", "👟", "👞", "👠", "👜", "🎒", "🕶️", "🧳"},
                "furniture", new String[]{"🛋️", "🛏️", "🪑", "🗄️", "📚", "💡", "🖼️"},
                "appliances", new String[]{"🍳", "🫧", "🧊", "❄️", "🧹", "🔌"},
                "grocery", new String[]{"🌾", "🧴", "🥫", "🍫", "🍵", "🍎", "🥕", "🧂"},
                "beauty", new String[]{"💄", "🧴", "💅", "🧼", "💈"},
                "sports", new String[]{"⚽", "🏀", "🏏", "🏋️", "🚴", "🛹", "🏸"},
                "toys", new String[]{"🧸", "🏎️", "🎮", "🎨", "🧩", "🛹"},
                "travel", new String[]{"✈️", "🧳", "🏕️", "🎒", "🗺️"}
        );

        double[] discountRates = {0.15, 0.20, 0.30, 0.40, 0.50, 0.60};
        final int targetPerCategory = 36;

        for (String category : brands.keySet()) {
            long existing = products.stream().filter(p -> p.getCategory().equals(category)).count();
            String[] brandArr = brands.get(category);
            String[] nounArr = nouns.get(category);
            String[] iconArr = icons.get(category);

            for (long i = existing; i < targetPerCategory; i++) {
                String brand = brandArr[random.nextInt(brandArr.length)];
                String noun = nounArr[random.nextInt(nounArr.length)];
                String icon = iconArr[random.nextInt(iconArr.length)];
                String name = brand + " " + noun + " " + (i + 10);

                int price = generatePrice(category);
                double discountRate = discountRates[random.nextInt(discountRates.length)];
                int oldPrice = (int) Math.floor(price / (1 - discountRate));
                double rating = Math.round((random.nextDouble() * 1.5 + 3.5) * 10) / 10.0;
                int countNum = random.nextInt(12) + 1;
                String ratingCount = countNum > 5 ? countNum + "K" : (countNum * 120) + "";

                products.add(Product.builder()
                        .name(name)
                        .price(price)
                        .oldPrice(oldPrice)
                        .rating(rating)
                        .ratingCount(ratingCount)
                        .category(category)
                        .icon(icon)
                        .isNew(random.nextDouble() > 0.75)
                        .description(name + " is built to deliver. " + DESC.get(category) + " Engineered premium components guarantee top performance.")
                        .specs(new HashMap<>(SPECS.get(category)))
                        .build());
            }
        }

        productRepository.saveAll(products);
    }

    private int generatePrice(String category) {
        return switch (category) {
            case "electronics" -> (random.nextInt(80) + 3) * 1000 + 499;
            case "fashion" -> (random.nextInt(30) + 3) * 150 + 99;
            case "furniture" -> (random.nextInt(25) + 3) * 800 + 299;
            case "appliances" -> (random.nextInt(40) + 5) * 400 + 199;
            case "grocery" -> (random.nextInt(25) + 2) * 20 + 9;
            case "beauty" -> (random.nextInt(30) + 3) * 40 + 29;
            case "sports" -> (random.nextInt(30) + 2) * 80 + 49;
            case "toys" -> (random.nextInt(20) + 2) * 70 + 49;
            case "travel" -> (random.nextInt(40) + 3) * 120 + 99;
            default -> 999;
        };
    }

    /** Handcrafted flagship products, mirroring the frontend's curated hero list. */
    private List<Product> heroProducts() {
        List<Product> list = new ArrayList<>();
        list.add(product("iPhone 15 Pro Max 256GB", 139999, 159999, 4.8, "3.4K", "electronics", "📱", true));
        list.add(product("Samsung Galaxy S24 Ultra", 124999, 144999, 4.7, "2.1K", "electronics", "📱", true));
        list.add(product("MacBook Pro M3 Max 16\"", 249900, 279900, 4.9, "912", "electronics", "💻", true));
        list.add(product("Sony WH-1000XM5 ANC Headset", 26990, 34990, 4.6, "5.1K", "electronics", "🎧", false));

        list.add(product("Nike Air Max 270 Sneakers", 9995, 14995, 4.5, "8.4K", "fashion", "👟", true));
        list.add(product("Zara Denim Overcoat Blue", 3999, 5999, 4.3, "1.2K", "fashion", "🧥", false));
        list.add(product("Casio G-Shock Sport Watch", 7999, 9999, 4.7, "4.8K", "fashion", "⌚", false));

        list.add(product("Urban Ladder 3-Seater Sofa", 34999, 49999, 4.5, "1.1K", "furniture", "🛋️", false));
        list.add(product("Ergonomic Office Chair Mesh", 8999, 14999, 4.4, "3.7K", "furniture", "🪑", true));

        list.add(product("LG Front Load Smart Washer 8kg", 32990, 42990, 4.6, "2.8K", "appliances", "🫧", false));
        list.add(product("Dyson V11 Absolute Vacuum Cleaner", 49900, 59900, 4.7, "674", "appliances", "🧹", true));

        list.add(product("Organic Cold Pressed Mustard Oil 1L", 240, 299, 4.4, "12K", "grocery", "🧴", false));
        list.add(product("Premium Basmati Rice Aromatic 5kg", 699, 850, 4.6, "9.4K", "grocery", "🌾", false));

        list.add(product("L'Oreal Paris Revitalift Serum", 899, 1299, 4.3, "16K", "beauty", "🧴", false));
        list.add(product("Matte Liquid Lipstick Velvet Red", 499, 799, 4.2, "5.2K", "beauty", "💄", true));

        list.add(product("Decathlon Gym Kettlebell 16kg", 2199, 2999, 4.6, "1.9K", "sports", "🏋️", false));
        list.add(product("Spalding Official NBA Basketball", 1899, 2499, 4.5, "3.1K", "sports", "🏀", false));

        list.add(product("LEGO Creator 3-in-1 Space Shuttle", 2499, 3499, 4.8, "875", "toys", "🧸", true));
        list.add(product("Hot Wheels Premium Racing Set", 1299, 1999, 4.5, "6.4K", "toys", "🏎️", false));

        list.add(product("Safari Hard Shell Trolley Suitcase Lg", 4999, 9999, 4.4, "7.8K", "travel", "🧳", false));
        list.add(product("Quechua Camping Tent 3-Person", 3499, 4999, 4.5, "2.1K", "travel", "🏕️", true));
        return list;
    }

    private Product product(String name, int price, int old, double rating, String count,
                             String category, String icon, boolean isNew) {
        return Product.builder()
                .name(name).price(price).oldPrice(old).rating(rating).ratingCount(count)
                .category(category).icon(icon).isNew(isNew)
                .description(name + " is built to deliver. " + DESC.get(category) + " Engineered premium components guarantee top performance.")
                .specs(new HashMap<>(SPECS.get(category)))
                .build();
    }
}
