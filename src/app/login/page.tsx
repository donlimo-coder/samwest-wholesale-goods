"use client";

import Link from "next/link";
import { Lock, Mail, ArrowRight, Share2, Globe } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <div className="text-center">
          <Link href="/" className="text-3xl font-black text-blue-600 mb-6 inline-block">
            <div className="bg-blue-600 text-white p-1 rounded inline-block mr-2">SWG</div>
            SAMWEST
          </Link>
          <h2 className="text-3xl font-black text-blue-900 mt-2">Welcome Back</h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access your wholesale account
          </p>
        </div>
        
        <form className="mt-8 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="Email address"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label className="ml-2 block text-gray-900 font-medium">Remember me</label>
            </div>
            <Link href="#" className="font-bold text-blue-600 hover:text-blue-500">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-black rounded-2xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg shadow-blue-200 transition-all"
          >
            Sign In <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm font-medium">
              <span className="px-4 bg-white text-gray-500 uppercase tracking-widest text-[10px]">Or continue with</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors font-bold text-sm">
              <Globe className="w-5 h-5" /> Google
            </button>
            <button className="flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors font-bold text-sm">
              <Share2 className="w-5 h-5" /> Social
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600 font-medium">
          Don't have a wholesale account?{" "}
          <Link href="/register" className="font-black text-blue-600 hover:text-blue-500">
            Register Now
          </Link>
        </p>
      </div>
    </div>
  );
}
