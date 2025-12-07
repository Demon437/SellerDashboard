import React from 'react';
import Logo from '@/components/header/Logo';
import SearchBar from '@/components/header/SearchBar';
import AuthButtons from '@/components/header/AuthButtons';
import MainNav from '@/components/header/MainNav';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        :root {
          --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        body {
          font-family: var(--font-sans);
          -webkit-font-smoothing: antialiased;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Header */}
      <header className="bg-card sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Logo />
            <SearchBar />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <AuthButtons />
            </div>
          </div>
        </div>
        <MainNav />
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card text-foreground mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">M</span>
                </div>
                <div>
                  <span className="text-lg font-bold">My Industry</span>
                  <span className="text-lg font-bold text-primary"> House</span>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                India's trusted B2B marketplace connecting buyers and sellers across all industries.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Buyers</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Find Products</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Post Requirement</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Verified Sellers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Sellers</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    to="/selleronboarding"
                    className="hover:text-foreground transition-colors"
                  >
                    Start Selling
                  </Link>
                </li>

                <li><a href="#" className="hover:text-foreground transition-colors">Seller Dashboard</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">View Leads</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 My Industry House. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}