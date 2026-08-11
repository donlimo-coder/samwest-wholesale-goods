import { Briefcase, FileText, BarChart, Headphones, ShieldCheck, Mail, Phone, MessageSquare } from "lucide-react";

export default function WholesaleBuyersPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-blue-900 text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Grow Your Business With <br />
              <span className="text-blue-400">Samwest Wholesale</span>
            </h1>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              We provide retailers, restaurants, institutions, and bulk buyers with the most competitive prices in the market. Join thousands of businesses that trust us for their supply chain needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#quote-form" className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                Request a Bulk Quote
              </a>
              <a href="/register?role=wholesale" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                Register as Wholesale Buyer
              </a>
            </div>
          </div>
        </div>
        {/* Background pattern */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-800/30 -skew-x-12 translate-x-1/4"></div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Why Partner With Us?</h2>
            <p className="text-gray-600 font-medium">We understand the needs of business owners and have built a system to help you succeed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart,
                title: "Volume Discounts",
                description: "The more you buy, the less you pay. Our multi-tier pricing is designed to maximize your profit margins."
              },
              {
                icon: Briefcase,
                title: "Dedicated Support",
                description: "Wholesale buyers get a dedicated account manager to assist with orders, quotes, and logistics."
              },
              {
                icon: ShieldCheck,
                title: "Quality Assurance",
                description: "We source directly from manufacturers, ensuring you get authentic products with long shelf lives."
              },
              {
                icon: Headphones,
                title: "Custom Quotes",
                description: "Need something not in our catalog? Or ordering in massive quantities? Request a custom quote anytime."
              },
              {
                icon: FileText,
                title: "Flexible Invoicing",
                description: "Get professional tax-compliant invoices for all your business purchases to simplify your accounting."
              },
              {
                icon: MessageSquare,
                title: "Priority Fulfillment",
                description: "Wholesale orders are prioritized in our warehouse and dispatched through our fastest delivery channels."
              }
            ].map((b, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="bg-blue-50 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <b.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote-form" className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/3 bg-blue-600 text-white p-12">
               <h3 className="text-3xl font-bold mb-6">Request a Bulk Quote</h3>
               <p className="text-blue-100 mb-10">Fill out the form and our wholesale team will get back to you within 2-4 hours with a customized price proposal.</p>
               
               <div className="space-y-6">
                  <div className="flex items-center gap-4">
                     <div className="bg-blue-500 p-2 rounded-lg"><Phone className="w-5 h-5" /></div>
                     <span>+254 700 000 000</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="bg-blue-500 p-2 rounded-lg"><Mail className="w-5 h-5" /></div>
                     <span>wholesale@samwest.co.ke</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="bg-blue-500 p-2 rounded-lg"><MessageSquare className="w-5 h-5" /></div>
                     <span>WhatsApp Support</span>
                  </div>
               </div>
            </div>
            
            <div className="flex-1 p-12">
               <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700">Full Name</label>
                     <input type="text" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700">Business Name</label>
                     <input type="text" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Your shop/company name" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700">Email Address</label>
                     <input type="email" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Email for the quote" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700">Phone Number</label>
                     <input type="tel" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="+254..." />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                     <label className="text-sm font-bold text-gray-700">Products & Quantities</label>
                     <textarea className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[150px]" placeholder="List the products you need and their quantities (e.g. 50 cartons of Pembe Oil, 100 bags of Rice 25kg)"></textarea>
                  </div>
                  <div className="md:col-span-2">
                     <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
                        Submit Quote Request
                     </button>
                  </div>
               </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
