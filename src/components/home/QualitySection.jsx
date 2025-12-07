import React from 'react';
import { 
  BadgeCheck, 
  Lock, 
  Target, 
  LayoutDashboard, 
  Headphones 
} from 'lucide-react';
import { motion } from 'framer-motion';

const qualityPoints = [
  {
    icon: BadgeCheck,
    title: 'Verified Business Profiles',
    description: 'Every seller is verified with GST, documents & business credentials',
  },
  {
    icon: Lock,
    title: 'Data Security & Privacy',
    description: 'Enterprise-grade security to protect your business data',
  },
  {
    icon: Target,
    title: 'High Quality Leads',
    description: 'Get genuine buyer inquiries that convert into real business',
  },
  {
    icon: LayoutDashboard,
    title: 'Professional Seller Dashboard',
    description: 'Powerful tools to manage products, leads, and orders',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support System',
    description: '24/7 support team to help you grow your business',
  },
];

export default function QualitySection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium mb-4">
            Premium Quality Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Industry House Quality
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            We maintain the highest standards to ensure a trusted marketplace experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {qualityPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{point.title}</h3>
                <p className="text-slate-400 text-sm">{point.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}