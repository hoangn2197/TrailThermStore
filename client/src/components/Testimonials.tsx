import { useQuery } from "@tanstack/react-query";
import { type Review } from "@shared/schema";
import { Star } from "lucide-react";

export default function Testimonials() {
  const { data: reviews, isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              What Our Adventurers Say
            </h2>
            <p className="text-gray-600 text-lg">
              Real stories from real customers who trust TrailTherm
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-xl animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-16 bg-gray-200 rounded mb-4"></div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mr-3"></div>
                  <div>
                    <div className="h-4 w-24 bg-gray-200 rounded mb-1"></div>
                    <div className="h-3 w-20 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
            What Our Adventurers Say
          </h2>
          <p className="text-gray-600 text-lg">
            Real stories from real customers who trust TrailTherm
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="bg-slate-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-4">"{review.comment}"</p>
              <div className="flex items-center">
                {review.avatar && (
                  <img 
                    src={review.avatar} 
                    alt={review.customerName}
                    className="w-12 h-12 rounded-full object-cover mr-3"
                  />
                )}
                <div>
                  <div className="font-semibold text-forest">
                    {review.customerName}
                  </div>
                  {review.verified && (
                    <div className="text-gray-600 text-sm">
                      Verified Purchase
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
