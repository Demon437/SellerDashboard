import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Gavel, 
  Users, 
  TrendingDown, 
  CheckCircle2, 
  Handshake, 
  BarChart3,
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: Gavel,
    title: 'Start a Bid',
    description: 'Buyer will start a bid on any product or bulk requirement',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: Users,
    title: 'Sellers Compete',
    description: 'Multiple sellers will send their best price',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    icon: BarChart3,
    title: 'Compare Bids',
    description: 'Buyer will be able to compare all bids',
    color: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    icon: CheckCircle2,
    title: 'Accept or Reject',
    description: 'Seller can accept or reject the bid',
    color: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  {
    icon: Handshake,
    title: 'Mutual Confirmation',
    description: 'Final deal happens after mutual confirmation',
    color: 'bg-pink-100',
    iconColor: 'text-pink-600',
  },
  {
    icon: TrendingDown,
    title: 'Better Prices',
    description: 'This system will improve price transparency and competition',
    color: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
  },
];

export default function Bids() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 px-4 py-1.5 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Launching Soon
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            Smart Bidding System
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mt-2">
              Coming Soon
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            A revolutionary way to get the best prices. Post your requirements and let verified sellers compete for your business.
          </p>

          <Button
            disabled
            size="lg"
            className="bg-slate-200 text-slate-500 cursor-not-allowed font-semibold px-8 h-14 rounded-xl text-base"
          >
            <Gavel className="w-5 h-5 mr-2" />
            Start a Bid
            <Badge variant="outline" className="ml-3 bg-white border-slate-300 text-slate-500">
              <Clock className="w-3 h-3 mr-1" />
              Coming Soon
            </Badge>
          </Button>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-10">
            How Bidding Will Work
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-14 h-14 rounded-xl ${step.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-7 h-7 ${step.iconColor}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                              {index + 1}
                            </span>
                            <h3 className="font-semibold text-slate-900">{step.title}</h3>
                          </div>
                          <p className="text-slate-600 text-sm">{step.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Benefits Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <Card className="border-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Get Notified When We Launch</h3>
                  <p className="text-blue-100">
                    Be the first to know when our smart bidding system goes live.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 font-semibold rounded-xl whitespace-nowrap"
                >
                  Notify Me
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}