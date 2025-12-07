import React from 'react';
import { 
  ShieldCheck, 
  Users, 
  Zap, 
  Gavel, 
  Globe, 
  TrendingUp 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Verified Buyers & Sellers',
    description: 'All businesses go through strict verification for trust & safety',
    color: 'bg-accent',
    iconColor: 'text-black',
  },
  {
    icon: Users,
    title: 'Direct Business Without Middlemen',
    description: 'Connect directly with manufacturers and bulk buyers',
    color: 'bg-accent',
    iconColor: 'text-black',
  },
  {
    icon: Zap,
    title: 'Faster Lead Conversion',
    description: 'Get quality leads and convert them faster than ever',
    color: 'bg-accent',
    iconColor: 'text-black',
  },
  {
    icon: Gavel,
    title: 'Smart Bidding',
    description: 'Revolutionary bidding system for best prices',
    color: 'bg-accent',
    iconColor: 'text-black',
    badge: 'Coming Soon',
  },
  {
    icon: Globe,
    title: 'Pan-India Business Reach',
    description: 'Expand your business across all states of India',
    color: 'bg-accent',
    iconColor: 'text-black',
  },
  {
    icon: TrendingUp,
    title: 'Low Cost, High ROI',
    description: 'Affordable plans with maximum return on investment',
    color: 'bg-accent',
    iconColor: 'text-black',
  },
];

export default function WhyJoinSection() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Join My Industry House?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            India's most trusted B2B platform with features designed for your business growth
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl ${benefit.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${benefit.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                      {benefit.badge && (
                        <Badge className="bg-purple-100 text-purple-600 border-0 text-xs">
                          {benefit.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-slate-600 text-sm">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}