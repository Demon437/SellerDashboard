import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FileText, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  'Electronics',
  'Machinery',
  'Textile',
  'FMCG',
  'Hardware',
  'Chemicals',
  'Agriculture',
  'Packaging',
  'Furniture',
  'Medical Equipment',
];

export default function Leads() {
  const [formData, setFormData] = useState({
    product_requirement: '',
    category: '',
    quantity: '',
    budget_min: '',
    budget_max: '',
    delivery_location: '',
    buyer_name: '',
    buyer_phone: '',
    buyer_email: '',
    additional_details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const createLead = useMutation({
    mutationFn: (data) => base44.entities.Lead.create(data),
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const leadData = {
      ...formData,
      budget_min: formData.budget_min ? parseFloat(formData.budget_min) : undefined,
      budget_max: formData.budget_max ? parseFloat(formData.budget_max) : undefined,
    };
    createLead.mutate(leadData);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center max-w-md w-full"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Requirement Posted!</h2>
          <p className="text-slate-600 mb-8">
            Your requirement has been posted successfully. Verified sellers will contact you soon.
          </p>
          <Button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                product_requirement: '',
                category: '',
                quantity: '',
                budget_min: '',
                budget_max: '',
                delivery_location: '',
                buyer_name: '',
                buyer_phone: '',
                buyer_email: '',
                additional_details: '',
              });
            }}
            className="bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            Post Another Requirement
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-100 mb-4">
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Post Your Requirement
          </h1>
          <p className="text-lg text-slate-600">
            Tell sellers what you need. Get quotes from verified suppliers.
          </p>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Requirement */}
            <div className="space-y-2">
              <Label htmlFor="product_requirement" className="text-slate-700 font-medium">
                What do you need? *
              </Label>
              <Input
                id="product_requirement"
                placeholder="e.g., Industrial LED lights, Cotton fabric, CNC machine"
                value={formData.product_requirement}
                onChange={(e) => handleChange('product_requirement', e.target.value)}
                required
                className="h-12 rounded-xl"
              />
            </div>

            {/* Category & Quantity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-slate-700 font-medium">
                  Category *
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => handleChange('category', value)}
                  required
                >
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity" className="text-slate-700 font-medium">
                  Quantity *
                </Label>
                <Input
                  id="quantity"
                  placeholder="e.g., 100 pieces, 500 kg"
                  value={formData.quantity}
                  onChange={(e) => handleChange('quantity', e.target.value)}
                  required
                  className="h-12 rounded-xl"
                />
              </div>
            </div>

            {/* Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budget_min" className="text-slate-700 font-medium">
                  Budget Min (₹)
                </Label>
                <Input
                  id="budget_min"
                  type="number"
                  placeholder="Minimum budget"
                  value={formData.budget_min}
                  onChange={(e) => handleChange('budget_min', e.target.value)}
                  className="h-12 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget_max" className="text-slate-700 font-medium">
                  Budget Max (₹)
                </Label>
                <Input
                  id="budget_max"
                  type="number"
                  placeholder="Maximum budget"
                  value={formData.budget_max}
                  onChange={(e) => handleChange('budget_max', e.target.value)}
                  className="h-12 rounded-xl"
                />
              </div>
            </div>

            {/* Delivery Location */}
            <div className="space-y-2">
              <Label htmlFor="delivery_location" className="text-slate-700 font-medium">
                Delivery Location *
              </Label>
              <Input
                id="delivery_location"
                placeholder="City or full address"
                value={formData.delivery_location}
                onChange={(e) => handleChange('delivery_location', e.target.value)}
                required
                className="h-12 rounded-xl"
              />
            </div>

            {/* Contact Info */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="buyer_name" className="text-slate-700 font-medium">
                    Your Name *
                  </Label>
                  <Input
                    id="buyer_name"
                    placeholder="Full name"
                    value={formData.buyer_name}
                    onChange={(e) => handleChange('buyer_name', e.target.value)}
                    required
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="buyer_phone" className="text-slate-700 font-medium">
                    Phone Number *
                  </Label>
                  <Input
                    id="buyer_phone"
                    type="tel"
                    placeholder="Your phone number"
                    value={formData.buyer_phone}
                    onChange={(e) => handleChange('buyer_phone', e.target.value)}
                    required
                    className="h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2 mt-6">
                <Label htmlFor="buyer_email" className="text-slate-700 font-medium">
                  Email Address
                </Label>
                <Input
                  id="buyer_email"
                  type="email"
                  placeholder="Your email (optional)"
                  value={formData.buyer_email}
                  onChange={(e) => handleChange('buyer_email', e.target.value)}
                  className="h-12 rounded-xl"
                />
              </div>
            </div>

            {/* Additional Details */}
            <div className="space-y-2">
              <Label htmlFor="additional_details" className="text-slate-700 font-medium">
                Additional Details
              </Label>
              <Textarea
                id="additional_details"
                placeholder="Any specific requirements, specifications, or notes..."
                value={formData.additional_details}
                onChange={(e) => handleChange('additional_details', e.target.value)}
                className="rounded-xl resize-none"
                rows={4}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={createLead.isPending}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-lg rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
            >
              {createLead.isPending ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Submit Requirement
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}