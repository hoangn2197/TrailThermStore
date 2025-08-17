import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ProductGrid from "@/components/ProductGrid";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Featured Collection
            </h2>
            <p className="text-gray-600 text-lg">
              Discover our premium thermal bottles designed for outdoor enthusiasts and everyday adventurers
            </p>
          </div>
          <ProductGrid limit={6} showViewAll={true} />
        </div>
      </section>

      <Testimonials />
      <Newsletter />
    </div>
  );
}
