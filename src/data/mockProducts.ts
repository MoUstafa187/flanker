export interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    category: string;
    rating: number;
    image: string;
    description: string;
    features: string[];
}

export const mockProducts: Product[] = [
    {
        id: "1",
        name: "Aetherial Chronograph",
        slug: "aetherial-chronograph",
        price: 18500,
        category: "Watches",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop",
        description: "Forged in aerospace-grade titanium.",
        features: ["Tourbillon Movement"]
    },
    {
        id: "2",
        name: "Noir Acoustic Resonance",
        slug: "noir-acoustic-resonance",
        price: 1250,
        category: "Audio",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        description: "Audiophile-grade wireless headphones.",
        features: ["Planar Magnetic Drivers"]
    },
    {
        id: "3",
        name: "Monolith Desk V2",
        slug: "monolith-desk-v2",
        price: 4900,
        category: "Furniture",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800&auto=format&fit=crop",
        description: "Sustainably sourced black walnut desk.",
        features: ["Solid Black Walnut"]
    },
    {
        id: "4",
        name: "Spectra Optic Shield",
        slug: "spectra-optic-shield",
        price: 450,
        category: "Accessories",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop",
        description: "Polarized eyewear carved from acetate.",
        features: ["Adaptive Polarization"]
    },
    {
        id: "5",
        name: "Nova Espresso Engine",
        slug: "nova-espresso-engine",
        price: 3200,
        category: "Appliances",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1520209268518-aec60b8bb5ca?q=80&w=800&auto=format&fit=crop",
        description: "Commercial-grade extraction pressure.",
        features: ["Dual Boiler System"]
    },
    {
        id: "6",
        name: "Lumina Scent Diffuser",
        slug: "lumina-scent-diffuser",
        price: 280,
        category: "Home",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=800&auto=format&fit=crop",
        description: "Ultrasonic vapor diffusion.",
        features: ["Cold-Air Diffusion"]
    },
    {
        id: "7",
        name: "Onyx Mechanical Board",
        slug: "onyx-mechanical-board",
        price: 650,
        category: "Electronics",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop",
        description: "Gasket-mounted masterpiece.",
        features: ["Brass Weight Plate"]
    },
    {
        id: "8",
        name: "Vanguard Overcoat",
        slug: "vanguard-overcoat",
        price: 1850,
        category: "Apparel",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=800&auto=format&fit=crop",
        description: "Tailored Italian cashmere-blend.",
        features: ["Italian Cashmere"]
    },
    {
        id: "9",
        name: "Zenith Executive Chair",
        slug: "zenith-executive-chair",
        price: 2100,
        category: "Furniture",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop",
        description: "Ergonomic brilliance with leather.",
        features: ["Dynamic Lumbar"]
    },
    {
        id: "10",
        name: "Carbon Duffel",
        slug: "carbon-duffel",
        price: 890,
        category: "Accessories",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
        description: "Sleek weekend traveler crafted from carbon.",
        features: ["Dyneema Body"]
    },
    {
        id: "11",
        name: "Stellar Telescope",
        slug: "stellar-telescope",
        price: 4500,
        category: "Electronics",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?q=80&w=800&auto=format&fit=crop",
        description: "Smart astrophotography telescope.",
        features: ["Apochromatic Triplet"]
    },
    {
        id: "12",
        name: "Pinnacle Fountain Pen",
        slug: "pinnacle-fountain-pen",
        price: 1150,
        category: "Accessories",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1585336261022-680e2a5ce241?q=80&w=800&auto=format&fit=crop",
        description: "Aerospace grade titanium with 18k gold nib.",
        features: ["18k Gold Nib"]
    }
];
