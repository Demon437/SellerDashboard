import React, { useState } from 'react';
import { HelpCircle, MessageCircle, Mail, Phone, ChevronDown, ChevronUp, Plus, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { base44 } from '@/api/base44Client';

const faqs = [
  {
    question: 'How do I add a new product?',
    answer: 'Go to the Catalog section from the sidebar, click on "Add Product" button, fill in the product details including name, price, stock, and images, then save.'
  },
  {
    question: 'How do I respond to a lead?',
    answer: 'Navigate to Lead Manager, find the lead you want to respond to, and click on "Call" or "Email" button to contact the buyer directly.'
  },
  {
    question: 'How do I update my business profile?',
    answer: 'Go to Profile section, click on "Edit Profile" button, update your information, and click "Save" to apply changes.'
  },
  {
    question: 'How do bids work?',
    answer: 'When a buyer places a bid on your product, you\'ll see it in the Bids section. You can accept or reject bids. Accepted bids will notify the buyer.'
  },
  {
    question: 'How do I manage my notifications?',
    answer: 'Go to Settings, find the Notification Settings section, and toggle the switches to enable or disable different notification types.'
  },
  {
    question: 'What happens when a lead expires?',
    answer: 'Expired leads are marked in the Lead Time section. You can still view them but won\'t be able to take action. Contact buyers before expiry for best results.'
  }
];

export default function HelpSection({ userId }) {
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketData, setTicketData] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitTicket = async () => {
    setSubmitting(true);
    try {
      await base44.entities.SupportTicket.create({
        ...ticketData,
        seller_id: userId
      });
      setShowTicketModal(false);
      setTicketData({ subject: '', message: '', priority: 'medium' });
      alert('Support ticket submitted successfully!');
    } catch (error) {
      console.error('Error submitting ticket:', error);
    }
    setSubmitting(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Help & Support</h1>
        <p className="text-slate-500 mt-1">Get help and find answers to your questions</p>
      </div>

      {/* Contact Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setShowTicketModal(true)}>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-slate-900">Submit a Ticket</h3>
            <p className="text-sm text-slate-500 mt-1">We'll respond within 24 hours</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" asChild>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-slate-900">WhatsApp Support</h3>
              <p className="text-sm text-slate-500 mt-1">Chat with us on WhatsApp</p>
            </CardContent>
          </a>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" asChild>
          <a href="tel:+911234567890">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Call Support</h3>
              <p className="text-sm text-slate-500 mt-1">Available Mon-Sat, 9AM-6PM</p>
            </CardContent>
          </a>
        </Card>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
              <CardDescription>Find quick answers to common questions</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-slate-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start">
              <Mail className="w-4 h-4 mr-2" />
              Contact Support Team
            </Button>
            <Button variant="outline" className="justify-start">
              <MessageCircle className="w-4 h-4 mr-2" />
              Live Chat (Coming Soon)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Submit Ticket Modal */}
      <Dialog open={showTicketModal} onOpenChange={setShowTicketModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Submit Support Ticket</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input
                value={ticketData.subject}
                onChange={(e) => setTicketData({ ...ticketData, subject: e.target.value })}
                placeholder="Brief description of your issue"
              />
            </div>
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select 
                value={ticketData.priority} 
                onValueChange={(value) => setTicketData({ ...ticketData, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                value={ticketData.message}
                onChange={(e) => setTicketData({ ...ticketData, message: e.target.value })}
                placeholder="Describe your issue in detail..."
                rows={5}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTicketModal(false)}>Cancel</Button>
            <Button 
              onClick={handleSubmitTicket} 
              disabled={submitting || !ticketData.subject || !ticketData.message}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <Send className="w-4 h-4 mr-2" />
              {submitting ? 'Submitting...' : 'Submit Ticket'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}