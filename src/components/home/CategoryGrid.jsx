import React from 'react';
import { Link } from 'react-router-dom';
// NOTE: Assuming createPageUrl is defined in your project
// import { createPageUrl } from '@/utils'; 
import { motion } from 'framer-motion';
import { 
  Cpu, 
  Cog, 
  Shirt, 
  ShoppingCart, 
  Wrench, 
  FlaskConical, 
  Wheat, 
  Package, 
  Armchair, 
  HeartPulse 
} from 'lucide-react';

// Mock implementation for createPageUrl since the actual file is not available
const createPageUrl = (pageName) => `/${pageName.toLowerCase()}`;

const categories = [
  // The color properties are retained for potential future use but are overridden in the JSX below 
  // to meet the current black/white styling requirement.
  { name: 'Electronics', icon: Cpu, color: 'bg-blue-500', lightColor: 'bg-blue-50', textColor: 'text-blue-600' },
  { name: 'Machinery', icon: Cog, color: 'bg-orange-500', lightColor: 'bg-orange-50', textColor: 'text-orange-600' },
  { name: 'Textile', icon: Shirt, color: 'bg-pink-500', lightColor: 'bg-pink-50', textColor: 'text-pink-600' },
  { name: 'FMCG', icon: ShoppingCart, color: 'bg-green-500', lightColor: 'bg-green-50', textColor: 'text-green-600' },
  { name: 'Hardware', icon: Wrench, color: 'bg-slate-500', lightColor: 'bg-slate-50', textColor: 'text-slate-600' },
  { name: 'Chemicals', icon: FlaskConical, color: 'bg-purple-500', lightColor: 'bg-purple-50', textColor: 'text-purple-600' },
  { name: 'Agriculture', icon: Wheat, color: 'bg-amber-500', lightColor: 'bg-amber-50', textColor: 'text-amber-600' },
  { name: 'Packaging', icon: Package, color: 'bg-cyan-500', lightColor: 'bg-cyan-50', textColor: 'text-cyan-600' },
  { name: 'Furniture', icon: Armchair, color: 'bg-rose-500', lightColor: 'bg-rose-50', textColor: 'text-rose-600' },
  { name: 'Medical Equipment', icon: HeartPulse, color: 'bg-red-500', lightColor: 'bg-red-50', textColor: 'text-red-600' },
];

export default function CategoryGrid() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Explore Categories
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Browse through thousands of verified suppliers across all major industries
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  to={createPageUrl('Products') + `?category=${encodeURIComponent(category.name)}`}
                  className="group block p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:border-transparent transition-all duration-300"
                >
                  {/* UPDATED: Icon background box changed to white (bg-white) */}
                  <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md border border-slate-100">
                    {/* UPDATED: Icon color changed to black (text-black) */}
                    <Icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}