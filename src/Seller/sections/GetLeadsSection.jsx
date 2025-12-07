import React from 'react';
import { Clock, Phone, MessageSquare, Eye, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { format, formatDistanceToNow, isPast } from 'date-fns';

export default function GetLeadsSection({ leads }) {
  const getTimeStatus = (expiryDate) => {
    if (!expiryDate) return null;
    const expiry = new Date(expiryDate);
    if (isPast(expiry)) return { text: 'Expired', color: 'bg-red-100 text-red-700' };
    return { text: formatDistanceToNow(expiry, { addSuffix: true }), color: 'bg-green-100 text-green-700' };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Get Leads</h1>
        <p className="text-slate-500 mt-1">View available leads with timing details</p>
      </div>

      {leads.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900">No leads available</h3>
            <p className="text-slate-500 mt-1">New leads will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {leads.map((lead) => {
            const timeStatus = getTimeStatus(lead.expiry_date);
            
            return (
              <Card key={lead.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="font-semibold text-lg text-slate-900">{lead.product_required}</h3>
                        <p className="text-slate-500">from {lead.lead_name}</p>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <span>Posted: {lead.posted_date ? format(new Date(lead.posted_date), 'MMM d, yyyy h:mm a') : 'N/A'}</span>
                        </div>
                        {timeStatus && (
                          <Badge className={timeStatus.color}>
                            Expires {timeStatus.text}
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-slate-400 text-xs">Quantity</p>
                          <p className="font-medium text-slate-900">{lead.quantity || 'Not specified'}</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-slate-400 text-xs">Budget</p>
                          <p className="font-medium text-slate-900">₹{lead.budget?.toLocaleString() || 'N/A'}</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-slate-400 text-xs">City</p>
                          <p className="font-medium text-slate-900">{lead.city || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Button className="bg-indigo-600 hover:bg-indigo-700">
                        <Eye className="w-4 h-4 mr-2" />
                        View Full Lead
                      </Button>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1" asChild>
                          <a href={`tel:${lead.phone}`}>
                            <Phone className="w-4 h-4" />
                          </a>
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1" asChild>
                          <a href={`mailto:${lead.email}`}>
                            <MessageSquare className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}