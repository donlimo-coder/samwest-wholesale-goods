import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">Contact Us</h1>
          <p className="text-gray-600 text-lg">Have a question or need assistance? Our team is here to help you with your wholesale orders.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <div className="flex items-start gap-4">
                  <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl">
                     <Phone className="w-6 h-6" />
                  </div>
                  <div>
                     <h3 className="font-bold text-blue-900 mb-1">Call Us</h3>
                     <p className="text-gray-600">+254 700 000 000</p>
                     <p className="text-gray-600">+254 711 000 000</p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <div className="flex items-start gap-4">
                  <div className="bg-green-50 text-green-600 p-3 rounded-2xl">
                     <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                     <h3 className="font-bold text-blue-900 mb-1">WhatsApp</h3>
                     <p className="text-gray-600">+254 700 000 000</p>
                     <p className="text-xs text-green-600 font-bold mt-1">Available 8 AM - 8 PM</p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <div className="flex items-start gap-4">
                  <div className="bg-purple-50 text-purple-600 p-3 rounded-2xl">
                     <Mail className="w-6 h-6" />
                  </div>
                  <div>
                     <h3 className="font-bold text-blue-900 mb-1">Email Us</h3>
                     <p className="text-gray-600">info@samwest.co.ke</p>
                     <p className="text-gray-600">support@samwest.co.ke</p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <div className="flex items-start gap-4">
                  <div className="bg-orange-50 text-orange-600 p-3 rounded-2xl">
                     <Clock className="w-6 h-6" />
                  </div>
                  <div>
                     <h3 className="font-bold text-blue-900 mb-1">Business Hours</h3>
                     <p className="text-gray-600">Mon - Fri: 8:00 AM - 6:00 PM</p>
                     <p className="text-gray-600">Sat: 9:00 AM - 4:00 PM</p>
                     <p className="text-gray-600 text-red-600">Sun: Closed</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
               <h2 className="text-2xl font-bold text-blue-900 mb-8">Send us a message</h2>
               <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Your Name</label>
                        <input type="text" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50" placeholder="John Doe" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                        <input type="email" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50" placeholder="john@example.com" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700">Subject</label>
                     <input type="text" className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50" placeholder="How can we help?" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700">Message</label>
                     <textarea className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50 min-h-[200px]" placeholder="Your message here..."></textarea>
                  </div>
                  <button type="submit" className="bg-blue-600 text-white font-bold px-10 py-4 rounded-xl flex items-center gap-3 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                     <Send className="w-5 h-5" />
                     Send Message
                  </button>
               </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
