import { Check } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-forest mb-6">
              Our Adventure Story
            </h1>
            <p className="text-gray-700 text-lg mb-6">
              Born from a passion for outdoor exploration, TrailTherm was created by adventurers who understand the importance of staying hydrated with beverages at the perfect temperature. Our journey began on mountain trails where we realized existing bottles just weren't meeting our needs.
            </p>
            <p className="text-gray-700 text-lg mb-6">
              Every TrailTherm bottle is engineered with precision, tested in extreme conditions, and crafted with sustainable materials. We believe in creating products that enhance your adventures while protecting the environments we love to explore.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Check className="text-deep-blue h-6 w-6 mr-3" />
                <span className="text-gray-700 font-medium">
                  Tested in extreme conditions (-20°F to 120°F)
                </span>
              </div>
              <div className="flex items-center">
                <Check className="text-deep-blue h-6 w-6 mr-3" />
                <span className="text-gray-700 font-medium">
                  Made from 100% recyclable materials
                </span>
              </div>
              <div className="flex items-center">
                <Check className="text-deep-blue h-6 w-6 mr-3" />
                <span className="text-gray-700 font-medium">
                  Lifetime warranty on all products
                </span>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="TrailTherm team and brand story" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Mission & Values */}
        <section className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Our Mission & Values
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              We're committed to creating products that enhance your outdoor experiences while protecting the planet we all share.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-deep-blue text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">Q</span>
              </div>
              <h3 className="text-xl font-semibold text-forest mb-3">Quality</h3>
              <p className="text-gray-600">
                Every product undergoes rigorous testing to ensure it meets our highest standards for performance and durability.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-adventure-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">S</span>
              </div>
              <h3 className="text-xl font-semibold text-forest mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We're committed to using eco-friendly materials and processes that minimize our environmental impact.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-forest text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">A</span>
              </div>
              <h3 className="text-xl font-semibold text-forest mb-3">Adventure</h3>
              <p className="text-gray-600">
                We design products for real adventurers who need gear they can rely on in any condition.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
