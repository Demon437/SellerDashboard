import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Shield, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product, onContactSeller }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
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
        {product.is_verified && (
          <Badge className="absolute top-3 left-3 bg-green-500 text-white border-0">
            <Shield className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="space-y-2 mb-4">
          <div className="text-sm text-slate-600">
            <span className="font-medium">{product.seller_name}</span>
          </div>
          <div className="flex items-center text-sm text-slate-500">
            <MapPin className="w-4 h-4 mr-1" />
            {product.seller_location}
          </div>
          {product.price_min && (
            <div className="text-lg font-bold text-blue-600">
              ₹{product.price_min.toLocaleString()}
              {product.price_max && product.price_max !== product.price_min && (
                <span> - ₹{product.price_max.toLocaleString()}</span>
              )}
              {product.unit && <span className="text-sm font-normal text-slate-500 ml-1">/ {product.unit}</span>}
            </div>
          )}
        </div>
        
        <Button 
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl transition-all"
          onClick={() => onContactSeller(product)}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Contact Seller
        </Button>
      </div>
    </motion.div>
  );
}