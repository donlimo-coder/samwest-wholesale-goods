import { ShieldCheck, Truck, Clock, Headphones, Award, Briefcase } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Wholesale Prices",
    description: "Competitive prices for bulk purchases every day.",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description: "Reliable commodities from trusted suppliers.",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Reliable delivery to your shop or doorstep.",
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  {
    icon: Briefcase,
    title: "Business Support",
    description: "Dedicated support for our wholesale customers.",
    color: "text-purple-600",
    bg: "bg-purple-50"
  }
];

export default function TrustSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">Why Shop With Samwest?</h2>
          <p className="text-gray-600">We are committed to providing the best value for your money and supporting your business growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="text-center p-8 rounded-2xl hover:shadow-xl transition-shadow border border-gray-50">
              <div className={`${f.bg} ${f.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-blue-900">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
