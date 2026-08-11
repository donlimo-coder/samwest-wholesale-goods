"use client";

import Link from "next/link";
import { User, Mail, Lock, Phone, Briefcase, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full space-y-8 bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <div className="text-center">
          <Link href="/" className="text-3xl font-black text-blue-600 mb-6 inline-block">
            <div className="bg-blue-600 text-white p-1 rounded inline-block mr-2">SWG</div>
            SAMWEST
          </Link>
          <h2 className="text-3xl font-black text-blue-900 mt-2">Join Samwest Wholesale</h2>
          <p className="mt-2 text-sm text-gray-600">
            Start saving today with a wholesale business account
          </p>
        </div>
        
        <form className="mt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" required className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Full Name" />
            </div>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Business Name" />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="email" required className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Email address" />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="tel" required className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Phone Number" />
            </div>
            <div className="relative md:col-span-2">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="password" required className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Create Password" />
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
             <h4 className="text-sm font-bold text-blue-900 mb-2">Registration Type</h4>
             <div className="flex gap-4">
                <label className="flex-1 flex items-center gap-2 p-3 bg-white rounded-xl border cursor-pointer hover:border-blue-500">
                   <input type="radio" name="role" defaultChecked className="text-blue-600" />
                   <span className="text-xs font-bold">Individual / Family</span>
                </label>
                <label className="flex-1 flex items-center gap-2 p-3 bg-white rounded-xl border cursor-pointer hover:border-blue-500">
                   <input type="radio" name="role" className="text-blue-600" />
                   <span className="text-xs font-bold">Business Owner</span>
                </label>
             </div>
          </div>

          <button
            type="submit"
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-black rounded-2xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg shadow-blue-200 transition-all"
          >
            Create Account <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600 font-medium">
          Already have an account?{" "}
          <Link href="/login" className="font-black text-blue-600 hover:text-blue-500">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
