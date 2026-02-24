import Navbar from "@/components/Navbar";
import { fetchProducts } from "@/lib/woocommerce";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const products = await fetchProducts();

  return (
    <main className="min-h-screen bg-gray-50 selection:bg-black selection:text-white">
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-white">
        {/* Background Image Setup */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Background"
            fill
            className="object-cover opacity-[0.15]"
            priority
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center space-y-8 max-w-4xl px-4 flex flex-col items-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-gray-500">Welcome to Flancker</p>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-neutral-900 drop-shadow-sm">
            Define Your <br className="hidden sm:block" /> Style.
          </h1>
          <p className="text-lg md:text-2xl text-neutral-600 max-w-2xl mx-auto font-medium">
            Discover a highly curated collection of premium goods crafted for excellence and built for tomorrow.
          </p>
          <div className="pt-6">
            <button className="bg-black text-white px-10 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-neutral-800 transition-all transform hover:scale-105 hover:shadow-2xl active:scale-95">
              Explore Collection
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Trending Now</h2>
            <p className="text-gray-500 mt-2 font-medium">Curated essentials for your dynamic lifestyle.</p>
          </div>
          <Link href="/products" className="hidden sm:block text-sm font-bold text-black hover:text-gray-600 tracking-wide uppercase transition-colors">
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product: any) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="group relative block overflow-hidden rounded-2xl bg-white/50 backdrop-blur-sm shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="relative h-80 w-full overflow-hidden bg-gray-100 rounded-t-2xl">
                {product.images?.[0]?.src ? (
                  <Image
                    src={product.images[0].src}
                    alt={product.name}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                )}
                {/* Overlay cart add button hint */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <button className="w-full bg-black/90 backdrop-blur-md text-white py-3 rounded-xl font-semibold text-sm shadow-lg hover:bg-black transition-colors">
                    View Product
                  </button>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-widest">
                  {product.categories?.[0]?.name || 'Uncategorized'}
                </p>
                <h3 className="text-lg font-bold text-gray-900 truncate tracking-tight">
                  {product.name}
                </h3>
                <p className="mt-2 text-md font-medium text-neutral-700">
                  ${product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center sm:hidden">
          <Link href="/products" className="inline-block border-2 border-black text-black px-8 py-3 rounded-full font-bold text-sm tracking-wide uppercase hover:bg-black hover:text-white transition-colors">
            View All Products
          </Link>
        </div>
      </section>
    </main>
  );
}
