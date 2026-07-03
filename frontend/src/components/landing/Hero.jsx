import React from 'react';

export default function Hero({ onOpenModal }) {
  return (
    <section className="pt-28 pb-16 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 animate-fade-in">
      
        <div className="md:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-brand-green text-xs font-semibold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
            NEET PG & MDS 2026 Counselling
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Find the Best MD/MS Seat Matching <span className="text-brand-orange underline decoration-orange-200 decoration-wavy">Your Rank</span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            Make smarter, data-driven decisions with AI-powered predictive allotment, real-time fee structures, and state-wise bond penalties.
          </p>

       
          <ul className="space-y-3 pt-2 text-gray-700 font-medium">
            {[
              'AI Enabled College Predictor & Rank Matrix',
              'Past 3 Years Round-wise Cut-off Analysis',
              'Verified College-wise Fee, Stipend & Bond Details'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5">
              Explore College Predictor
            </button>
            <button 
              onClick={onOpenModal} 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Get Free Counselling
            </button>
            <button className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-semibold text-lg shadow-sm transition-all duration-200">
              View Seat Matrix
            </button>
          </div>
        </div>
        
        <div className="md:w-1/2 w-full">
          <div className="relative bg-gradient-to-tr from-brand-peach/80 to-orange-50 border border-orange-100 rounded-3xl p-8 aspect-square flex flex-col justify-center items-center shadow-xl shadow-orange-900/5">
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
              <span className="text-xs font-bold text-gray-700">72,500+ Seats Tracked</span>
            </div>

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-sm font-bold text-gray-800">Allotment Probability</span>
                <span className="text-xs font-semibold px-2 py-1 bg-emerald-100 text-emerald-800 rounded-md">High Chance</span>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-100 rounded-md w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-100 rounded-md w-1/2 animate-pulse"></div>
              </div>
              <div className="pt-2 flex justify-between items-center text-xs text-gray-500 font-medium">
                <span>Expected Branch: Radio Diagnosis</span>
                <span className="text-brand-orange font-bold">Round 2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20 border-y border-gray-200 py-8 bg-white shadow-sm rounded-2xl overflow-hidden relative">
        <p className="text-center text-xs text-gray-400 mb-6 font-bold uppercase tracking-widest">
          Trusted Data Across Top Medical Institutions Nationwide
        </p>
        
        <div className="flex overflow-x-hidden relative w-full">
          <div className="flex space-x-16 animate-infinite-scroll whitespace-nowrap py-2">
            {[
              'AIIMS New Delhi', 'PGIMER Chandigarh', 'CMC Vellore', 
              'JIPMER Puducherry', 'KGMU Lucknow', 'MAMC New Delhi', 
              'AFMC Pune', 'Grant Medical College Mumbai', 'St. Johns Bangalore'
            ].map((college, index) => (
              <span key={index} className="text-lg font-bold text-gray-600 tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
                {college}
              </span>
            ))}
          </div>
          <div className="flex space-x-16 animate-infinite-scroll whitespace-nowrap py-2 pl-16" aria-hidden="true">
            {[
              'AIIMS New Delhi', 'PGIMER Chandigarh', 'CMC Vellore', 
              'JIPMER Puducherry', 'KGMU Lucknow', 'MAMC New Delhi', 
              'AFMC Pune', 'Grant Medical College Mumbai', 'St. Johns Bangalore'
            ].map((college, index) => (
              <span key={`dup-${index}`} className="text-lg font-bold text-gray-600 tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
                {college}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}