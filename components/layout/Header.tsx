'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Menu, X, Package, Phone, Search,
  User as UserIcon, Settings, Bell, HelpCircle, 
  Bookmark, History, Shield, LogOut, ChevronDown, 
  LayoutDashboard 
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  const { user, isAuthenticated, logout } = useAuthStore();
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setHasMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsProfileOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md border-b border-gray-100'
          : 'bg-white/95 backdrop-blur-sm border-b border-gray-100'
      }`}
    >
      {/* Top bar */}
      <div className="bg-[#1a365d] text-white hidden md:block">
        <div className="container mx-auto px-4 lg:px-8 py-1.5 flex justify-end items-center gap-6 text-xs">
          <a href="tel:9426914798" className="flex items-center gap-1.5 hover:text-[#c5a059] transition-colors">
            <Phone className="w-3 h-3" />
            +91 9426914798
          </a>
          <a href="mailto:girirajmkt2250@gmail.com" className="hover:text-[#c5a059] transition-colors">
            girirajmkt2250@gmail.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-[#1a365d] p-2 rounded-lg group-hover:bg-[#1e3f70] transition-colors">
            <Package className="h-5 w-5 text-[#c5a059]" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold font-['Playfair_Display'] tracking-tight text-[#1a365d]">
              Giriraj Marketing
            </span>
            <span className="block text-[10px] font-medium text-gray-400 uppercase tracking-widest -mt-0.5">
              Home & Kitchen Utility
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-gray-600 hover:text-[#1a365d] relative group transition-colors"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#c5a059] group-hover:w-full transition-all duration-300 rounded-full" />
            </Link>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          
          {hasMounted && isAuthenticated ? (
            <div className="hidden md:block relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-full transition-colors border border-transparent hover:border-gray-200"
              >
                <div className="h-8 w-8 rounded-full bg-[#1a365d] text-white flex items-center justify-center text-sm font-bold">
                  {user?.full_name ? user.full_name.charAt(0).toUpperCase() : <UserIcon className="h-4 w-4" />}
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900 truncate">{user?.full_name || 'User'}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  </div>
                  
                  <div className="py-1">
                    <div className="px-3 py-1.5">
                      <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Navigation</p>
                      <Link href="/dashboard" className="flex items-center gap-2 mt-1 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <LayoutDashboard className="w-4 h-4 text-gray-500" /> Dashboard
                      </Link>
                      <Link href="/explore" className="flex items-center gap-2 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <Search className="w-4 h-4 text-gray-500" /> Explore Features
                      </Link>
                    </div>
                    
                    <div className="border-t border-gray-100 px-3 py-1.5">
                      <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Account</p>
                      <Link href="/profile" className="flex items-center gap-2 mt-1 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <UserIcon className="w-4 h-4 text-gray-500" /> My Profile
                      </Link>
                      <Link href="/favorites" className="flex items-center gap-2 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <Bookmark className="w-4 h-4 text-gray-500" /> Favorites
                      </Link>
                      <Link href="/activity" className="flex items-center gap-2 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <History className="w-4 h-4 text-gray-500" /> Activity History
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 px-3 py-1.5">
                      <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Settings</p>
                      <Link href="/settings" className="flex items-center gap-2 mt-1 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <Settings className="w-4 h-4 text-gray-500" /> Preferences
                      </Link>
                      <Link href="/notifications" className="flex items-center justify-between mt-1 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-gray-500" /> Notifications
                        </div>
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      </Link>
                      <Link href="/security" className="flex items-center gap-2 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <Shield className="w-4 h-4 text-gray-500" /> Security
                      </Link>
                      <Link href="/help" className="flex items-center gap-2 px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                        <HelpCircle className="w-4 h-4 text-gray-500" /> Support
                      </Link>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 p-2">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4 border-r border-gray-200 pr-4 mr-1">
              <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-[#1a365d] transition-colors">
                Login
              </Link>
              <Link href="/register" className="text-sm font-semibold text-[#c5a059] hover:text-[#a38047] transition-colors">
                Register
              </Link>
            </div>
          )}

          <a
            href="#contact"
            className="hidden md:inline-flex btn-gold items-center gap-2 bg-[#c5a059] text-white text-sm font-bold px-5 py-2 rounded-lg"
          >
            <Phone className="w-4 h-4" />
            Enquire Now
          </a>
          <button
            className="p-2 hover:bg-gray-100 rounded-lg md:hidden transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-50 animate-in slide-in-from-top-2 h-[calc(100vh-64px)] overflow-y-auto">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-1 pb-20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-3 py-3 text-base font-semibold text-gray-800 hover:text-[#1a365d] hover:bg-gray-50 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {hasMounted && isAuthenticated ? (
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-1">
                <div className="px-3 py-2 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#1a365d] text-white flex items-center justify-center font-bold">
                    {user?.full_name ? user.full_name.charAt(0).toUpperCase() : <UserIcon className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{user?.full_name || 'User'}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                </div>
                
                <p className="px-3 py-2 text-xs font-bold tracking-wider text-gray-400 uppercase mt-2">Account</p>
                <Link href="/dashboard" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  <LayoutDashboard className="w-5 h-5 text-gray-400" /> Dashboard
                </Link>
                <Link href="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  <UserIcon className="w-5 h-5 text-gray-400" /> Profile & Favorites
                </Link>
                <Link href="/settings" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  <Settings className="w-5 h-5 text-gray-400" /> Settings & Privacy
                </Link>
                
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-2.5 mt-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg w-full text-left"
                >
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              </div>
            ) : (
              <div className="mt-2 flex flex-col gap-1">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center px-3 py-3 text-base font-semibold text-gray-800 hover:text-[#1a365d] hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center px-3 py-3 text-base font-semibold text-[#c5a059] hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-gray-100">
              <a
                href="tel:9426914798"
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600"
              >
                <Phone className="w-4 h-4 text-[#c5a059]" />
                +91 9426914798
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
