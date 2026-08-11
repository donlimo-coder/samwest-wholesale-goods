import { HelpCircle, MessageSquare, Phone, Mail, FileText, Search } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Search Section */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-8">How can we help you today?</h1>
          <div className="max-w-2xl mx-auto relative">
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
             <input 
              type="text" 
              placeholder="Search for articles, guides and solutions..." 
              className="w-full pl-16 pr-6 py-5 rounded-2xl text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-blue-400/50" 
             />
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Ordering", desc: "How to place wholesale orders, use bulk pricing and manage your cart.", icon: FileText },
                { title: "Payments", desc: "Understanding M-Pesa, card payments and bank transfers for business.", icon: HelpCircle },
                { title: "Deliveries", desc: "Tracking shipments, delivery areas and free shipping policies.", icon: MessageSquare }
              ].map((item, i) => (
                <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer">
                   <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                      <item.icon className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-bold text-blue-900 mb-4">{item.title}</h3>
                   <p className="text-gray-500 mb-6">{item.desc}</p>
                   <span className="text-blue-600 font-bold hover:underline">Read articles →</span>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20">
        <div className="container mx-auto px-4">
           <div className="bg-blue-900 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                 <h2 className="text-3xl font-black mb-4">Still need assistance?</h2>
                 <p className="text-blue-100 text-lg mb-8">Our dedicated wholesale support team is available to help you with any inquiries or issues you might have.</p>
                 <div className="flex flex-wrap gap-8">
                    <div className="flex items-center gap-3">
                       <Phone className="w-5 h-5 text-blue-400" />
                       <span className="font-bold">+254 700 000 000</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <Mail className="w-5 h-5 text-blue-400" />
                       <span className="font-bold">support@samwest.co.ke</span>
                    </div>
                 </div>
              </div>
              <button className="bg-white text-blue-900 px-10 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-2xl">
                 Chat With Support
              </button>
           </div>
        </div>
      </section>
    </div>
  );
}
