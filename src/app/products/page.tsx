"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { mockProducts } from '@/data/mockProducts';

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [maxPrice, setMaxPrice] = useState<number>(25000);
    const [sortBy, setSortBy] = useState<string>('newest');

    const categories = Array.from(new Set(mockProducts.map(p => p.category)));

    const filteredProducts = useMemo(() => {
        let result = [...mockProducts];

        if (selectedCategory) {
            result = result.filter(p => p.category === selectedCategory);
        }

        result = result.filter(p => p.price <= maxPrice);

        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [selectedCategory, maxPrice, sortBy]);

    return (
        <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans">

                <div className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
                    <div>
                        <Link href="/" className="text-gray-500 hover:text-white transition text-sm mb-4 inline-block">&larr; Back to Home</Link>
                        <h1 className="text-5xl font-black tracking-tighter">The Collection</h1>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* LEFT SIDEBAR - FILTERS */}
                    <aside className="w-full lg:w-72 flex-shrink-0 space-y-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 h-fit sticky top-8 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h2 className="text-xl font-bold tracking-tight">Filters</h2>
                            <button
                                onClick={() => { setSelectedCategory(null); setMaxPrice(25000); setSortBy('newest'); }}
                                className="text-xs text-gray-400 hover:text-white uppercase tracking-wider transition-colors"
                            >
                                Clear All
                            </button>
                        </div>

                        {/* Categories */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-widest">Category</h3>
                            <div className="space-y-2">
                                {categories.map(cat => (
                                    <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded bg-white/10 border border-white/30 checked:bg-white checked:border-transparent accent-white cursor-pointer"
                                            checked={selectedCategory === cat}
                                            onChange={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                                        />
                                        <span className="text-gray-400 group-hover:text-white transition-colors">{cat}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="space-y-4 pt-4 border-t border-white/10">
                            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-widest">Price Limit</h3>
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>$0</span>
                                <span>${maxPrice.toLocaleString()}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="25000"
                                step="50"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-white h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                    </aside>

                    {/* RIGHT SIDE - PRODUCT GRID */}
                    <div className="flex-1 space-y-8">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                            <span className="text-gray-400 font-medium">
                                Showing <strong className="text-white">{filteredProducts.length}</strong> results
                            </span>

                            <div className="flex items-center space-x-3">
                                <span className="text-sm text-gray-400">Sort:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-black border border-white/20 text-white text-sm rounded-lg focus:ring-white focus:border-white block p-2.5 outline-none cursor-pointer hover:border-white/40 transition-colors"
                                >
                                    <option value="newest">Curated (Default)</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <Link
                                    key={product.id}
                                    href={`/products/${product.slug}`}
                                    className="group relative flex flex-col backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:-translate-y-2 hover:border-white/30"
                                >
                                    <div className="relative aspect-square w-full overflow-hidden bg-white/5">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover object-center group-hover:scale-110 group-hover:opacity-80 transition-all duration-700 ease-out"
                                        />
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                            <span className="text-xs font-bold tracking-wider text-white flex items-center gap-1">
                                                ★ {product.rating}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-1 justify-between">
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">{product.category}</p>
                                            <h3 className="text-xl font-bold text-white tracking-tight mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                                {product.name}
                                            </h3>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <p className="text-lg font-semibold text-white">
                                                ${product.price.toLocaleString()}
                                            </p>
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                                                →
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                                <p className="text-2xl font-bold text-white mb-2">No pieces found</p>
                                <p className="text-gray-400">Try adjusting your filters to discover more items.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
