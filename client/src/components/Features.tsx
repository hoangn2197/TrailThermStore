import { Thermometer, Mountain, Leaf } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Thermometer,
      title: "Temperature Control",
      description: "Advanced insulation technology keeps drinks hot for 12 hours, cold for 24 hours."
    },
    {
      icon: Mountain,
      title: "Adventure Ready",
      description: "Durable construction built to withstand the toughest outdoor conditions."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Made from sustainable materials with a commitment to environmental responsibility."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
            Why Choose TrailTherm?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover what makes our thermal bottles the perfect companion for every adventure
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl text-deep-blue mb-4 flex justify-center">
                  <IconComponent className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-semibold text-forest mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
