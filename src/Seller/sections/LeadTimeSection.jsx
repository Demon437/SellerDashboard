import React from 'react';
import { Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format, formatDistanceToNow, isPast, differenceInHours } from 'date-fns';

export default function LeadTimeSection({ leads = [] }) {
  const getTimeStatus = (lead) => {
    if (!lead.expiry_date) return { status: 'unknown', color: 'bg-slate-100 text-slate-600', icon: Clock };

    const expiry = new Date(lead.expiry_date);
    const hoursLeft = differenceInHours(expiry, new Date());

    if (isPast(expiry)) {
      return { status: 'Expired', color: 'bg-red-100 text-red-700', icon: XCircle };
    } else if (hoursLeft < 24) {
      return { status: 'Urgent', color: 'bg-orange-100 text-orange-700', icon: AlertTriangle };
    } else {
      return { status: 'Active', color: 'bg-green-100 text-green-700', icon: CheckCircle };
    }
  };

  const sortedLeads = [...leads].sort((a, b) => {
    if (!a.expiry_date) return 1;
    if (!b.expiry_date) return -1;
    return new Date(a.expiry_date) - new Date(b.expiry_date);
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Lead Time</h1>
        <p className="text-slate-500 mt-1">Track lead timing and expiry status</p>
      </div>

      {/* Time Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-700">
                {leads.filter(l => l.expiry_date && !isPast(new Date(l.expiry_date)) && differenceInHours(new Date(l.expiry_date), new Date()) >= 24).length}
              </p>
              <p className="text-sm text-green-600">Active Leads</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-orange-700">
                {leads.filter(l => l.expiry_date && !isPast(new Date(l.expiry_date)) && differenceInHours(new Date(l.expiry_date), new Date()) < 24).length}
              </p>
              <p className="text-sm text-orange-600">Expiring Soon</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4 flex items-center gap-3">
            <XCircle className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-red-700">
                {leads.filter(l => l.expiry_date && isPast(new Date(l.expiry_date))).length}
              </p>
              <p className="text-sm text-red-600">Expired</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leads Timeline */}
      <div className="space-y-4">
        {sortedLeads.map((lead) => {
          const timeInfo = getTimeStatus(lead);
          const StatusIcon = timeInfo.icon;

          return (
            <Card key={lead.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${timeInfo.color}`}>
                      <StatusIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{lead.product_required}</h3>
                      <p className="text-sm text-slate-500">{lead.lead_name} • {lead.city}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2">
                    <Badge className={timeInfo.color}>{timeInfo.status}</Badge>
                    <div className="text-sm text-slate-500 space-y-1">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>Posted: {lead.posted_date ? format(new Date(lead.posted_date), 'MMM d, h:mm a') : 'N/A'}</span>
                      </div>
                      {lead.expiry_date && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3" />
                          <span>
                            {isPast(new Date(lead.expiry_date))
                              ? `Expired ${formatDistanceToNow(new Date(lead.expiry_date))} ago`
                              : `Expires ${formatDistanceToNow(new Date(lead.expiry_date), { addSuffix: true })}`
                            }
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}