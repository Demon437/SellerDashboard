import React, { useState } from 'react';
import { Star, MessageSquare, User, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { format } from 'date-fns';
import { base44 } from '@/api/base44Client';

const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'
            }`}
        />
      ))}
    </div>
  );
};

export default function ReviewsSection({ reviews = [], setReviews = () => { } }) {
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length).toFixed(1)
    : 0;

  const handleSubmitReply = async (reviewId) => {
    setSubmitting(true);
    try {
      await base44.entities.Review.update(reviewId, { seller_reply: replyText });
      setReviews(reviews.map(r => r.id === reviewId ? { ...r, seller_reply: replyText } : r));
      setReplyingTo(null);
      setReplyText('');
    } catch (error) {
      console.error('Error submitting reply:', error);
    }
    setSubmitting(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reviews</h1>
          <p className="text-slate-500 mt-1">Manage buyer reviews and feedback</p>
        </div>
      </div>

      {/* Rating Summary */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="text-center">
              <p className="text-5xl font-bold text-slate-900">{averageRating}</p>
              <div className="flex justify-center mt-2">
                <StarRating rating={Math.round(averageRating)} />
              </div>
              <p className="text-sm text-slate-500 mt-1">{reviews.length} reviews</p>
            </div>
            <div className="flex-1 space-y-2 w-full">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = reviews.filter(r => r.rating === rating).length;
                const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;

                return (
                  <div key={rating} className="flex items-center gap-2">
                    <span className="text-sm text-slate-500 w-3">{rating}</span>
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-slate-500 w-8">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Star className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900">No reviews yet</h3>
            <p className="text-slate-500 mt-1">Reviews from buyers will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-slate-500" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="font-medium text-slate-900">{review.buyer_name}</h3>
                        <StarRating rating={review.rating} />
                      </div>
                      <p className="text-sm text-slate-400">
                        {review.created_date ? format(new Date(review.created_date), 'MMM d, yyyy') : ''}
                      </p>
                    </div>

                    <p className="text-slate-600 mt-3">{review.message}</p>

                    {/* Seller Reply */}
                    {review.seller_reply && (
                      <div className="mt-4 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
                        <p className="text-sm font-medium text-indigo-900">Your Reply:</p>
                        <p className="text-sm text-indigo-800 mt-1">{review.seller_reply}</p>
                      </div>
                    )}

                    {/* Reply Section */}
                    {!review.seller_reply && replyingTo !== review.id && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={() => setReplyingTo(review.id)}
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Reply
                      </Button>
                    )}

                    {replyingTo === review.id && (
                      <div className="mt-4 space-y-3">
                        <Textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write your reply..."
                          rows={3}
                        />
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setReplyingTo(null);
                              setReplyText('');
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            className="bg-indigo-600 hover:bg-indigo-700"
                            disabled={!replyText.trim() || submitting}
                            onClick={() => handleSubmitReply(review.id)}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            {submitting ? 'Sending...' : 'Send Reply'}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}