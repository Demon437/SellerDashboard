import React from 'react';
import { Gavel, Check, X, Clock, Package, User, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow, isPast, format } from 'date-fns';
import { base44 } from '@/api/base44Client';

const statusColors = {
  pending: 'bg-amber-50 text-amber-700 border border-amber-200',
  accepted: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  rejected: 'bg-rose-50 text-rose-700 border border-rose-200',
};

export default function BidsSection({ bids = [], setBids = () => { } }) {
  const handleBidAction = async (bidId, action) => {
    try {
      await base44.entities.Bid.update(bidId, { status: action });
      setBids(bids.map(b => b.id === bidId ? { ...b, status: action } : b));
    } catch (error) {
      console.error('Error updating bid:', error);
    }
  };

  const pendingBids = bids.filter(b => b.status === 'pending');
  const completedBids = bids.filter(b => b.status !== 'pending');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Bids</h1>
        <p className="text-slate-500 mt-1">Manage all received bids</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-yellow-600" />
            <div>
              <p className="text-2xl font-bold text-yellow-700">{pendingBids.length}</p>
              <p className="text-sm text-yellow-600">Pending Bids</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4 flex items-center gap-3">
            <Check className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-700">
                {bids.filter(b => b.status === 'accepted').length}
              </p>
              <p className="text-sm text-green-600">Accepted</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4 flex items-center gap-3">
            <X className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-red-700">
                {bids.filter(b => b.status === 'rejected').length}
              </p>
              <p className="text-sm text-red-600">Rejected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Bids */}
      {pendingBids.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Pending Bids</h2>
          {pendingBids.map((bid) => {
            const isExpired = bid.expiry_date && isPast(new Date(bid.expiry_date));

            return (
              <Card key={bid.id} className={`overflow-hidden ${isExpired ? 'opacity-60' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                          <Package className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-slate-900">{bid.product_name}</h3>
                          <div className="flex items-center gap-2 text-slate-500">
                            <User className="w-4 h-4" />
                            <span>{bid.buyer_name}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-400">Bid Amount</p>
                          <p className="text-lg font-bold text-green-600">₹{bid.bid_amount?.toLocaleString()}</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-400">Status</p>
                          <Badge className={statusColors[bid.status]}>{bid.status}</Badge>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-xs text-slate-400">Time Left</p>
                          <p className="font-medium text-slate-900">
                            {bid.expiry_date
                              ? isExpired
                                ? 'Expired'
                                : formatDistanceToNow(new Date(bid.expiry_date))
                              : 'No expiry'
                            }
                          </p>
                        </div>
                      </div>

                      {bid.message && (
                        <p className="text-slate-600 text-sm bg-slate-50 p-3 rounded-lg">
                          "{bid.message}"
                        </p>
                      )}
                    </div>

                    {!isExpired && (
                      <div className="flex flex-row lg:flex-col gap-2">
                        <Button
                          className="bg-green-600 hover:bg-green-700 flex-1 lg:flex-none"
                          onClick={() => handleBidAction(bid.id, 'accepted')}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Accept
                        </Button>
                        <Button
                          variant="outline"
                          className="text-red-600 border-red-200 hover:bg-red-50 flex-1 lg:flex-none"
                          onClick={() => handleBidAction(bid.id, 'rejected')}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Completed Bids */}
      {completedBids.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Completed Bids</h2>
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left p-4 font-medium text-slate-600">Product</th>
                  <th className="text-left p-4 font-medium text-slate-600">Buyer</th>
                  <th className="text-left p-4 font-medium text-slate-600">Amount</th>
                  <th className="text-left p-4 font-medium text-slate-600">Status</th>
                  <th className="text-left p-4 font-medium text-slate-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {completedBids.map((bid) => (
                  <tr key={bid.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-medium text-slate-900">{bid.product_name}</td>
                    <td className="p-4 text-slate-600">{bid.buyer_name}</td>
                    <td className="p-4 font-medium text-slate-900">₹{bid.bid_amount?.toLocaleString()}</td>
                    <td className="p-4">
                      <Badge className={statusColors[bid.status]}>{bid.status}</Badge>
                    </td>
                    <td className="p-4 text-slate-500">
                      {bid.created_date ? format(new Date(bid.created_date), 'MMM d, yyyy') : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {bids.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Gavel className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900">No bids received</h3>
            <p className="text-slate-500 mt-1">Bids from buyers will appear here</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}