// src/lib/woocommerce.ts
const WOOCOMMERCE_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || '';
const CONSUMER_KEY = process.env.WOOCOMMERCE_CONSUMER_KEY || '';
const CONSUMER_SECRET = process.env.WOOCOMMERCE_CONSUMER_SECRET || '';

// Helper to fetch products with elegant fallback to mock data
export const fetchProducts = async () => {
    if (!WOOCOMMERCE_URL || !CONSUMER_KEY || !CONSUMER_SECRET) {
        console.warn("⚠️ WooCommerce API keys not found. Returning premium mock data.");
        return getMockProducts();
    }

    try {
        const authHeader = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');

        // We use Next.js fetch with default caching strategies for speed
        const url = new URL(`${WOOCOMMERCE_URL}/wp-json/wc/v3/products`);
        url.searchParams.append('per_page', '20');

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Authorization': `Basic ${authHeader}`,
                'Content-Type': 'application/json',
            },
            next: { revalidate: 3600 } // Cache for 1 hour to ensure best app performance
        });

        if (!response.ok) {
            throw new Error(`WooCommerce API Error: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("❌ Error fetching products:", error);
        return getMockProducts();
    }
};

const getMockProducts = () => {
    return [
        {
            id: 1,
            name: "Premium Wireless Headphones",
            price: "299.99",
            images: [{ src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" }],
            categories: [{ name: "Electronics" }],
            slug: "premium-wireless-headphones"
        },
        {
            id: 2,
            name: "Minimalist Smartwatch",
            price: "199.50",
            images: [{ src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80" }],
            categories: [{ name: "Accessories" }],
            slug: "minimalist-smartwatch"
        },
        {
            id: 3,
            name: "Ergonomic Office Chair",
            price: "450.00",
            images: [{ src: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=800&q=80" }],
            categories: [{ name: "Furniture" }],
            slug: "ergonomic-office-chair"
        },
        {
            id: 4,
            name: "Mechanical Keyboard",
            price: "129.99",
            images: [{ src: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80" }],
            categories: [{ name: "Electronics" }],
            slug: "mechanical-keyboard"
        }
    ];
};
