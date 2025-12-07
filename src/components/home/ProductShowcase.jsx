import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductShowcase() {
  const { data: products } = useQuery({
    queryKey: ['showcaseProducts'],
    queryFn: () => base44.entities.Product.list('-created_date', 8),
    initialData: [],
  });

  const trendingProducts = products.slice(0, 4);
  const recentProducts = products.slice(0, 4);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Trending Products */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Trending Products</h2>
                <p className="text-slate-500">Most viewed products this week</p>
              </div>
            </div>
            <Link to={createPageUrl('Products')}>
              <Button variant="outline" className="hidden sm:flex rounded-xl">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} badge="Trending" />
            ))}
          </div>
        </div>

        {/* Recently Added */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Recently Added</h2>
                <p className="text-slate-500">Fresh listings from verified sellers</p>
              </div>
            </div>
            <Link to={createPageUrl('Products')}>
              <Button variant="outline" className="hidden sm:flex rounded-xl">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} badge="New" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index, badge }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <span className="text-4xl font-bold text-slate-300">{product.name?.charAt(0)}</span>
          </div>
        )}
        <Badge className={`absolute top-3 left-3 ${badge === 'Trending' ? 'bg-orange-500' : 'bg-green-500'} text-white border-0`}>
          <Sparkles className="w-3 h-3 mr-1" />
          {badge}
        </Badge>
      </div>

      <div className="p-4">
        <Badge variant="outline" className="mb-2 text-xs">{product.category}</Badge>
        <h3 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors mb-3">
          {product.name}
        </h3>
        <Link to={createPageUrl('Products') + `?category=${encodeURIComponent(product.category)}`}>
          <Button size="sm" variant="outline" className="w-full rounded-xl group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
            View Product
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}