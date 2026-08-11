"use client";

import { useState } from "react";
import { Search, Package, CheckCircle2, Truck, Clock, MapPin } from "lucide-react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [tracking, setTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId) setTracking(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-blue-600 p-12 text-white text-center">
            <h1 className="text-4xl font-black mb-4">Track Your Order</h1>
            <p className="text-blue-100 text-lg max-w-xl mx-auto">Enter your order number to see the current status of your wholesale delivery.</p>
            
            <form onSubmit={handleTrack} className="mt-8 max-w-lg mx-auto flex gap-4">
              <input 
                type="text" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Order Number (e.g. SWG-12345)" 
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-400/50"
                required
              />
              <button type="submit" className="bg-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-black transition-colors shadow-lg">
                Track
              </button>
            </form>
          </div>

          {tracking ? (
            <div className="p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
                 <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Order Status</h3>
                    <p className="text-2xl font-black text-blue-900">Out for Delivery</p>
                 </div>
                 <div className="text-right">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Arrival</h3>
                    <p className="text-2xl font-black text-green-600">Today, 2:30 PM</p>
                 </div>
              </div>

              {/* Progress Steps */}
              <div className="relative space-y-12 before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                 {[
                   { status: "Delivered", date: "TBD", icon: CheckCircle2, active: false, current: false },
                   { status: "Out for Delivery", date: "Today, 10:45 AM", icon: Truck, active: true, current: true },
                   { status: "Dispatched from Warehouse", date: "Today, 6:30 AM", icon: Package, active: true, current: false },
                   { status: "Processing & Packing", date: "Yesterday, 4:15 PM", icon: Clock, active: true, current: false },
                   { status: "Order Received", date: "Yesterday, 2:30 PM", icon: MapPin, active: true, current: false }
                 ].map((step, i) => (
                   <div key={i} className="relative flex gap-8 items-start">
                      <div className={`z-10 w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-sm ${
                        step.current ? 'bg-blue-600 text-white animate-pulse' : 
                        step.active ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                         <step.icon className="w-6 h-6" />
                      </div>
                      <div>
                         <h4 className={`font-bold ${step.active ? 'text-gray-900' : 'text-gray-400'}`}>{step.status}</h4>
                         <p className="text-sm text-gray-500">{step.date}</p>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="mt-16 pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                       <Package className="w-6 h-6" />
                    </div>
                    <div>
                       <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Courier Info</p>
                       <p className="font-bold text-gray-900">Samwest Express Delivery</p>
                    </div>
                 </div>
                 <button className="bg-blue-50 text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-100 transition-colors">
                    Contact Courier
                 </button>
              </div>
            </div>
          ) : (
            <div className="p-20 text-center">
               <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
                  <Package className="w-12 h-12" />
               </div>
               <p className="text-gray-500 text-lg">Enter your order number above to view real-time tracking information.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
