import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Home, Package, FileText, User, Phone, Gavel } from 'lucide-react';

const navItems = [
  { name: 'Home', page: 'Home', icon: Home },
  { name: 'Products', page: 'Products', icon: Package },
  { name: 'Leads', page: 'Leads', icon: FileText },
  { name: 'Bids', page: 'Bids', icon: Gavel, badge: 'Coming Soon' },
  { name: 'Contact Us', page: 'Contact', icon: Phone },
];

export default function MainNav() {
  const location = useLocation();

  return (
    <nav className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.page);
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <Link
                  to={createPageUrl(item.page)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${isActive
                      ? 'text-primary bg-accent'
                      : 'text-muted-foreground hover:text-black hover:bg-gradient-to-r hover:from-orange-400 hover:to-orange-500'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 bg-purple-100 text-purple-600 text-xs rounded-full font-medium">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}