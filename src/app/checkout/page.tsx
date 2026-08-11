"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, Truck, User, MapPin, ArrowLeft, ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  
  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const steps = [
    { id: 1, name: "Customer", icon: User },
    { id: 2, name: "Delivery", icon: MapPin },
    { id: 3, name: "Payment", icon: CreditCard },
    { id: 4, name: "Review", icon: CheckCircle2 }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
           <Link href="/cart" className="bg-white p-2 rounded-full border shadow-sm hover:text-blue-600">
             <ArrowLeft className="w-5 h-5" />
           </Link>
           <h1 className="text-3xl font-black text-blue-900">Secure Checkout</h1>
        </div>

        {/* Progress Tracker */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 overflow-x-auto">
           <div className="flex items-center justify-between min-w-[500px] px-4">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center">
                  <div className="flex flex-col items-center gap-2">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
                       step === s.id ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200' : 
                       step > s.id ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-200 text-gray-400'
                     }`}>
                        {step > s.id ? <CheckCircle2 className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
                     </div>
                     <span className={`text-xs font-bold ${step === s.id ? 'text-blue-600' : 'text-gray-400'}`}>{s.name}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-20 md:w-32 h-0.5 mx-4 ${step > s.id ? 'bg-green-500' : 'bg-gray-100'}`}></div>
                  )}
                </div>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Form Section */}
           <div className="lg:col-span-2 space-y-8">
              {step === 1 && (
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in duration-500">
                   <h2 className="text-2xl font-bold text-blue-900 mb-8 flex items-center gap-3">
                      <User className="w-6 h-6" /> Customer Information
                   </h2>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Full Name</label>
                         <input type="text" className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Business Name (Optional)</label>
                         <input type="text" className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Samwest Retailers" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Email Address</label>
                         <input type="email" className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="john@example.com" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Phone Number</label>
                         <input type="tel" className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+254 700 000 000" />
                      </div>
                   </div>
                   <div className="mt-10 flex justify-end">
                      <button onClick={nextStep} className="bg-blue-600 text-white font-black px-10 py-4 rounded-xl flex items-center gap-3 hover:bg-blue-700 shadow-lg shadow-blue-200">
                         Continue to Delivery <ArrowRight className="w-5 h-5" />
                      </button>
                   </div>
                </div>
              )}

              {step === 2 && (
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in duration-500">
                   <h2 className="text-2xl font-bold text-blue-900 mb-8 flex items-center gap-3">
                      <MapPin className="w-6 h-6" /> Delivery Information
                   </h2>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">County</label>
                         <select className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none">
                            <option>Nairobi</option>
                            <option>Mombasa</option>
                            <option>Kisumu</option>
                            <option>Kiambu</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-bold text-gray-700">Town / City</label>
                         <input type="text" className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Westlands" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                         <label className="text-sm font-bold text-gray-700">Physical Address / Building</label>
                         <input type="text" className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Plot 45, Riverside Drive" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                         <label className="text-sm font-bold text-gray-700">Special Delivery Instructions</label>
                         <textarea className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]" placeholder="e.g. Leave at the security desk"></textarea>
                      </div>
                   </div>
                   <div className="mt-10 flex justify-between">
                      <button onClick={prevStep} className="text-gray-500 font-bold px-8 py-4 hover:text-blue-600 transition-colors">Back</button>
                      <button onClick={nextStep} className="bg-blue-600 text-white font-black px-10 py-4 rounded-xl flex items-center gap-3 hover:bg-blue-700 shadow-lg shadow-blue-200">
                         Continue to Payment <ArrowRight className="w-5 h-5" />
                      </button>
                   </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in duration-500">
                   <h2 className="text-2xl font-bold text-blue-900 mb-8 flex items-center gap-3">
                      <CreditCard className="w-6 h-6" /> Payment Method
                   </h2>
                   
                   <div className="space-y-4 mb-10">
                      {[
                        { id: 'mpesa', name: 'M-Pesa Express', icon: 'M', color: 'bg-green-500' },
                        { id: 'card', name: 'Credit / Debit Card', icon: 'C', color: 'bg-blue-500' },
                        { id: 'bank', name: 'Bank Transfer', icon: 'B', color: 'bg-blue-900' },
                        { id: 'cod', name: 'Cash on Delivery', icon: 'D', color: 'bg-gray-700' }
                      ].map(method => (
                        <label key={method.id} className="flex items-center justify-between p-6 border rounded-2xl cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition-all group">
                           <div className="flex items-center gap-4">
                              <div className={`${method.color} text-white w-10 h-10 rounded-full flex items-center justify-center font-black shadow-sm`}>{method.icon}</div>
                              <span className="font-bold text-gray-900 group-hover:text-blue-900">{method.name}</span>
                           </div>
                           <input type="radio" name="payment" className="w-5 h-5 text-blue-600 focus:ring-blue-500" />
                        </label>
                      ))}
                   </div>

                   <div className="mt-10 flex justify-between">
                      <button onClick={prevStep} className="text-gray-500 font-bold px-8 py-4 hover:text-blue-600 transition-colors">Back</button>
                      <button onClick={nextStep} className="bg-blue-600 text-white font-black px-10 py-4 rounded-xl flex items-center gap-3 hover:bg-blue-700 shadow-lg shadow-blue-200">
                         Final Review <ArrowRight className="w-5 h-5" />
                      </button>
                   </div>
                </div>
              )}

              {step === 4 && (
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in duration-500 text-center">
                   <div className="bg-green-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500">
                      <CheckCircle2 className="w-12 h-12" />
                   </div>
                   <h2 className="text-3xl font-black text-blue-900 mb-4">Confirm Your Order</h2>
                   <p className="text-gray-600 mb-10 text-lg">Please review your order details before placing your final wholesale order.</p>
                   
                   <div className="bg-gray-50 p-8 rounded-3xl border text-left mb-10 space-y-6">
                      <div className="grid grid-cols-2 gap-8">
                         <div>
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Customer</h4>
                            <p className="font-bold text-blue-900">Jane Doe</p>
                            <p className="text-sm text-gray-600">jane@example.com</p>
                         </div>
                         <div>
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Delivery To</h4>
                            <p className="font-bold text-blue-900">Nairobi, Kenya</p>
                            <p className="text-sm text-gray-600">Westlands, Plot 45</p>
                         </div>
                      </div>
                      <div className="pt-6 border-t grid grid-cols-2 gap-8">
                         <div>
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Payment</h4>
                            <p className="font-bold text-blue-900">M-Pesa Express</p>
                         </div>
                         <div>
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Order Total</h4>
                            <p className="font-bold text-blue-900 text-xl">{formatPrice(124500)}</p>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col sm:flex-row gap-4">
                      <button onClick={prevStep} className="flex-1 border-2 border-gray-200 text-gray-500 font-bold px-8 py-4 rounded-xl hover:bg-gray-50">Back to Payment</button>
                      <button className="flex-[2] bg-blue-600 text-white font-black px-10 py-4 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200">
                         Place Wholesale Order
                      </button>
                   </div>
                </div>
              )}
           </div>

           {/* Summary Sidebar */}
           <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                 <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" /> Order Summary
                 </h3>
                 
                 <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-4">
                         <div className="w-16 h-16 bg-gray-50 rounded-xl shrink-0 overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=100&q=80" alt="" className="w-full h-full object-cover" />
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm text-gray-900 truncate">Pembe Cooking Oil 5L</p>
                            <p className="text-xs text-gray-500">Qty: 10 units</p>
                            <p className="font-bold text-xs text-blue-600 mt-1">{formatPrice(11000)}</p>
                         </div>
                      </div>
                    ))}
                 </div>

                 <div className="space-y-3 pt-6 border-t">
                    <div className="flex justify-between text-sm text-gray-500">
                       <span>Subtotal</span>
                       <span>{formatPrice(135000)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-green-600 font-bold">
                       <span>Wholesale Savings</span>
                       <span>-{formatPrice(12500)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                       <span>Delivery Fee</span>
                       <span>{formatPrice(2000)}</span>
                    </div>
                    <div className="pt-4 flex justify-between items-end">
                       <span className="font-black text-blue-900">Total</span>
                       <span className="text-2xl font-black text-blue-900">{formatPrice(124500)}</span>
                    </div>
                 </div>

                 <div className="mt-8 p-4 bg-blue-50 rounded-2xl flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-blue-800 leading-relaxed">
                       Your order is protected by our wholesale buyer protection policy. We ensure delivery of quality goods as per your order specifications.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
