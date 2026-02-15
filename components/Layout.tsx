
import React from 'react';
import { AppRoute } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeRoute, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => onNavigate(AppRoute.HOME)}
            >
              <span className="text-3xl mr-2">🌿</span>
              <h1 className="text-2xl font-bold text-emerald-800 tracking-tight">NaturaHeal</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => onNavigate(AppRoute.HOME)}
                className={`${activeRoute === AppRoute.HOME ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
              >
                Home
              </button>
              <button 
                onClick={() => onNavigate(AppRoute.AILMENT_LIST)}
                className={`${activeRoute === AppRoute.AILMENT_LIST ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
              >
                Ailments
              </button>
              <button 
                onClick={() => onNavigate(AppRoute.AI_ASSISTANT)}
                className={`${activeRoute === AppRoute.AI_ASSISTANT ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500 hover:text-emerald-600'} px-1 py-4 text-sm font-medium transition-colors`}
              >
                AI Assistant
              </button>
            </nav>

            <button 
              onClick={() => onNavigate(AppRoute.AI_ASSISTANT)}
              className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm"
            >
              Ask Expert
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-emerald-900 text-emerald-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-emerald-800 pb-8">
            <div>
              <h2 className="text-xl font-bold mb-4">NaturaHeal</h2>
              <p className="text-emerald-200 text-sm leading-relaxed">
                Empowering individuals with natural, science-backed home remedies to lead healthier lives, one herb at a time.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-emerald-300">
                <li><button onClick={() => onNavigate(AppRoute.HOME)}>Home</button></li>
                <li><button onClick={() => onNavigate(AppRoute.AILMENT_LIST)}>Browse Remedies</button></li>
                <li><button onClick={() => onNavigate(AppRoute.AI_ASSISTANT)}>AI Assistant</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Disclaimer</h3>
              <p className="text-xs text-emerald-400 italic">
                The information on NaturaHeal is for educational purposes only and is not intended as medical advice, diagnosis, or treatment. Always seek the advice of your physician.
              </p>
            </div>
          </div>
          <div className="text-center text-sm text-emerald-400">
            &copy; {new Date().getFullYear()} NaturaHeal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
