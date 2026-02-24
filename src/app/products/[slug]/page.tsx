import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { mockProducts } from '@/data/mockProducts';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const product = mockProducts.find((p) => p.slug === resolvedParams.slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = mockProducts
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 3);

    return (
        <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans pb-20">

            {/* Back button */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-12">
                <Link href="/products" className="inline-flex items-center text-gray-400 hover:text-white transition-colors group">
                    <span className="mr-2 group-hover:-translate-x-1 transition-transform">&larr;</span>
                    Back to Collection
                </Link>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16">
                {/* Product Image - Frosted Glass Container with Neon Glow */}
                <div className="lg:w-1/2">
                    <div className="sticky top-28 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[2.5rem] p-4 aspect-square flex items-center justify-center overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-[0_0_50px_rgba(255,255,255,0.15)] group relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none"></div>
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-1000 ease-out"
                            priority
                        />
                    </div>
                </div>

                {/* Product Details & Buy Box */}
                <div className="lg:w-1/2 space-y-10 pt-4">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold tracking-widest text-gray-400 uppercase">{product.category}</span>
                            <span className="flex items-center space-x-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/5 text-sm">
                                <span className="text-yellow-400">★</span>
                                <span>{product.rating} / 5.0</span>
                            </span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">
                            {product.name}
                        </h1>
                        <p className="text-4xl font-semibold text-white tracking-tight">
                            ${product.price.toLocaleString()}
                        </p>
                    </div>

                    <p className="text-lg text-gray-400 leading-relaxed font-light">
                        {product.description}
                    </p>

                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-8 rounded-[2rem] space-y-6 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-10 -mt-10"></div>

                        <button className="relative w-full overflow-hidden bg-white text-black hover:text-white hover:bg-transparent border border-white py-5 rounded-2xl font-bold tracking-wide uppercase transition-all duration-300 group z-10">
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Add to Cart <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                            </span>
                            <div className="absolute inset-0 bg-white scale-x-100 origin-left transition-transform duration-300 ease-out group-hover:scale-x-0 z-0"></div>
                        </button>

                        <button className="w-full bg-white/5 border border-white/10 text-white py-5 rounded-2xl font-bold hover:bg-white/10 transition-colors uppercase tracking-wide">
                            Checkout with Apple Pay
                        </button>
                        <p className="text-xs text-center text-gray-500 font-medium">Secure, encrypted checkout. Taxes calculated at next step.</p>
                    </div>

                    {/* Features */}
                    <div className="space-y-6 pt-6">
                        <h3 className="text-xl font-bold tracking-tight border-b border-white/10 pb-4">Key Specifications</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {product.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center text-gray-300">
                                    <span className="w-1.5 h-1.5 rounded-full bg-white mr-3 opacity-50"></span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Accordions */}
                    <div className="pt-6 space-y-2 border-t border-white/10">
                        <details className="group">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none py-4 text-white hover:text-gray-300 transition-colors">
                                <span>Shipping & Returns</span>
                                <span className="transition group-open:rotate-180 text-gray-400">&#9660;</span>
                            </summary>
                            <div className="text-gray-400 mt-2 mb-6 leading-relaxed bg-white/5 p-5 rounded-2xl border border-white/5 backdrop-blur-sm text-sm">
                                <p>Complimentary expedited shipping on all orders worldwide.</p>
                                <p className="mt-2">If you are not entirely satisfied, we accept returns within 30 days of receipt in original condition and packaging.</p>
                            </div>
                        </details>
                        <details className="group border-t border-white/5">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none py-4 text-white hover:text-gray-300 transition-colors">
                                <span>The Flancker Guarantee</span>
                                <span className="transition group-open:rotate-180 text-gray-400">&#9660;</span>
                            </summary>
                            <div className="text-gray-400 mt-2 mb-6 leading-relaxed bg-white/5 p-5 rounded-2xl border border-white/5 backdrop-blur-sm text-sm">
                                <p>Every piece is individually serial numbered and vetted by our quality assurance team to guarantee lifetime resilience.</p>
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            {/* Related Products Slider */}
            {relatedProducts.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-40 pt-16 border-t border-white/10">
                    <div className="flex justify-between items-end mb-10">
                        <h2 className="text-3xl font-black tracking-tight">Complementary Pieces</h2>
                        <Link href="/products" className="text-sm font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest">
                            View All
                        </Link>
                    </div>

                    <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory">
                        {relatedProducts.map(rp => (
                            <Link
                                key={rp.id}
                                href={`/products/${rp.slug}`}
                                className="snap-start min-w-[320px] md:min-w-[400px] group relative flex flex-col backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:-translate-y-2 hover:border-white/30 cursor-pointer block"
                            >
                                <div className="relative h-72 w-full overflow-hidden bg-white/5">
                                    <Image
                                        src={rp.image}
                                        alt={rp.name}
                                        fill
                                        className="object-cover object-center group-hover:scale-110 group-hover:opacity-80 transition-all duration-700 ease-out"
                                    />
                                </div>
                                <div className="p-6">
                                    <p className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-widest">{rp.category}</p>
                                    <h3 className="text-lg font-bold text-white tracking-tight">{rp.name}</h3>
                                    <p className="mt-2 font-medium text-gray-300">${rp.price.toLocaleString()}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}