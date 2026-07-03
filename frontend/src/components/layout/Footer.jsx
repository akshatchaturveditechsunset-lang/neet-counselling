import React from 'react';

export default function Footer() {
  return (
    <footer className="!bg-orange-400 text-white pt-16 pb-8 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-brand-orange font-bold text-xl">N</div>
            <span className="text-2xl font-bold">NEET Support</span>
          </div>
          <p className="text-orange-50 text-sm leading-relaxed">
            Your trusted companion for NEET PG and MDS counselling guidance. We empower medical aspirants to make smarter, data-driven decisions for their careers.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 border-b border-orange-400 pb-2 inline-block">Quick Links</h4>
          <ul className="space-y-3 text-sm text-orange-50">
            <li><a href="#" className="hover:text-white transition-colors">Fee Stipend & Bond</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cut-off Allotment</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Universities & Institutes</a></li>
            <li><a href="#" className="hover:text-white transition-colors">College Compare</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 border-b border-orange-400 pb-2 inline-block">Contact & Support</h4>
          <ul className="space-y-3 text-sm text-orange-50">
            <li>Email: support@neetsupport.com</li>
            <li>Helpline: +91 98765 43210</li>
            <li>Location: New Delhi, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-orange-400/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-orange-100">
        <p>© {new Date().getFullYear()} NEET Support. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}