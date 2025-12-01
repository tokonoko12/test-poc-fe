import React, { useState, useEffect } from 'react';
import { Search, Bell, Menu, X, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onSearchClick: () => void;
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchClick, scrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchHovered, setIsSearchHovered] = useState(false);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: 'Home', active: true },
    { name: 'Series', active: false },
    { name: 'Movies', active: false },
    { name: 'New & Popular', active: false },
    { name: 'My List', active: false }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          scrolled 
            ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-3' 
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* Left: Logo & Navigation */}
            <div className="flex items-center gap-12">
              {/* Logo */}
              <div 
                className="cursor-pointer flex items-center gap-2 group relative z-50"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-white transform rotate-90 ml-0.5"></div>
                </div>
                <span className="text-2xl font-black tracking-tighter text-white font-sans">
                  MUX
                </span>
              </div>

              {/* Desktop Links */}
              <div className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => (
                  <a 
                    key={link.name}
                    href="#" 
                    className={`text-sm font-medium transition-colors duration-300 hover:text-white ${
                      link.active ? 'text-white font-semibold' : 'text-white/60'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 md:gap-6">
              
              {/* Search Toggle */}
              <button 
                onClick={onSearchClick}
                onMouseEnter={() => setIsSearchHovered(true)}
                onMouseLeave={() => setIsSearchHovered(false)}
                className={`
                  hidden md:flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full transition-all duration-300 border
                  ${scrolled ? 'bg-white/5 border-white/10' : 'bg-black/30 backdrop-blur-sm border-white/10'}
                  hover:bg-white/10 hover:border-white/20 group
                `}
              >
                <Search className={`w-4 h-4 transition-colors ${isSearchHovered ? 'text-white' : 'text-gray-400'}`} />
                <span className={`text-xs font-medium uppercase tracking-wider transition-colors ${isSearchHovered ? 'text-white' : 'text-gray-400'}`}>
                  Search
                </span>
              </button>

              {/* Mobile Search Icon */}
              <button onClick={onSearchClick} className="md:hidden p-2 text-gray-300 hover:text-white">
                <Search className="w-5 h-5" />
              </button>

              {/* Notifications */}
              <button className="hidden sm:block p-2 text-gray-300 hover:text-white transition-colors relative group">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-black"></span>
              </button>

              {/* Profile Dropdown */}
              <div className="flex items-center gap-2 cursor-pointer group pl-2">
                <div className="w-8 h-8 rounded-md overflow-hidden ring-2 ring-transparent group-hover:ring-white/20 transition-all duration-300">
                  <img 
                    src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" 
                    alt="Profile" 
                    className="w-full h-full object-cover bg-gray-800"
                  />
                </div>
                <ChevronDown className="w-3 h-3 text-white/50 group-hover:text-white transition-colors duration-300 hidden sm:block" />
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-300 hover:text-white z-50 relative ml-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-all duration-500 flex flex-col pt-32 px-8 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex flex-col space-y-6">
           {navLinks.map((link, idx) => (
             <a 
               key={link.name}
               href="#" 
               className={`text-2xl font-bold text-gray-400 hover:text-white transition-colors transform ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}
               style={{ transitionDelay: `${idx * 50}ms`, transitionDuration: '500ms' }}
               onClick={() => setIsMobileMenuOpen(false)}
             >
               {link.name}
             </a>
           ))}
        </div>
      </div>
    </>
  );
};