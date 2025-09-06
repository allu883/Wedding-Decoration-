import { useState } from 'react';
import { Star, User, Calendar, Camera, Send } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function Reviews() {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 0,
    comment: ''
  });

  const reviews = [
    {
      id: 1,
      name: "Priya & Rahul",
      rating: 5,
      date: "2024-08-15",
      comment: "Absolutely stunning work! The mandap design exceeded our expectations. The team was professional and the attention to detail was incredible. Our guests are still talking about how beautiful everything looked!",
      service: "Royal Mandap Design"
    },
    {
      id: 2,
      name: "Sneha Sharma",
      rating: 5,
      date: "2024-07-28",
      comment: "Perfect romantic setup for our garden wedding. The fairy lights and floral arrangements created such a magical atmosphere. Highly recommend NEW Luxury Wedding Decorators!",
      service: "Romantic Garden Setup"
    },
    {
      id: 3,
      name: "Amit & Kavya",
      rating: 5,
      date: "2024-07-10",
      comment: "The luxury theme decoration was beyond our dreams. Every detail was perfectly executed. The team understood our vision and brought it to life beautifully. Worth every penny!",
      service: "Luxury Theme Decor"
    },
    {
      id: 4,
      name: "Ravi Patel",
      rating: 5,
      date: "2024-06-22",
      comment: "Exceptional service and creativity. The floral arrangements were fresh and gorgeous. The team worked efficiently and delivered exactly what was promised. Thank you for making our day special!",
      service: "Floral Arrangements"
    },
    {
      id: 5,
      name: "Meera & Arjun",
      rating: 4,
      date: "2024-06-05",
      comment: "Beautiful work and professional team. The lighting design created the perfect ambiance for our evening ceremony. Minor delay in setup but overall excellent experience.",
      service: "Lighting Design"
    }
  ];

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => 
    reviews.filter(review => review.rating === rating).length
  );

  const handleSubmitReview = () => {
    if (newReview.name && newReview.rating && newReview.comment) {
      const reviewText = `
🌟 *NEW REVIEW SUBMISSION* 🌟

👤 *Name:* ${newReview.name}
⭐ *Rating:* ${newReview.rating}/5 stars
💬 *Review:* ${newReview.comment}

Thank you for choosing NEW Luxury Wedding Decorators! ✨
      `.trim();

      const whatsappUrl = `https://wa.me/917451034689?text=${encodeURIComponent(reviewText)}`;
      window.open(whatsappUrl, '_blank');
      
      setNewReview({ name: '', rating: 0, comment: '' });
      setShowReviewForm(false);
    }
  };

  const StarRating = ({ rating, size = 'sm', interactive = false, onRate }: {
    rating: number;
    size?: 'sm' | 'lg';
    interactive?: boolean;
    onRate?: (rating: number) => void;
  }) => {
    const starSize = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';
    
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= rating 
                ? 'text-yellow-400 fill-current' 
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={() => interactive && onRate && onRate(star)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Client Reviews
          </h1>
          <p className="text-gray-600">
            See what our happy couples are saying
          </p>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="px-4 py-6">
        <div className="max-w-md mx-auto">
          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white mb-6">
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {averageRating.toFixed(1)}
              </div>
              <StarRating rating={Math.round(averageRating)} size="lg" />
              <p className="text-sm text-gray-600 mt-2">
                Based on {reviews.length} reviews
              </p>
            </div>
            
            {/* Rating Breakdown */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating, index) => (
                <div key={rating} className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700 w-3">
                    {rating}
                  </span>
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{ width: `${(ratingCounts[index] / reviews.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">
                    {ratingCounts[index]}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Add Review Button */}
          <Button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="w-full mb-6 bg-purple-600 hover:bg-purple-700 rounded-2xl py-3"
          >
            <Star className="h-4 w-4 mr-2" />
            Write a Review
          </Button>

          {/* Review Form */}
          {showReviewForm && (
            <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Share Your Experience</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="reviewName">Your Name</Label>
                  <Input
                    id="reviewName"
                    value={newReview.name}
                    onChange={(e) => setNewReview(prev => ({ ...prev, name: e.target.value }))}
                    className="mt-1 rounded-xl"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <Label>Rating</Label>
                  <div className="mt-2">
                    <StarRating 
                      rating={newReview.rating} 
                      size="lg" 
                      interactive 
                      onRate={(rating) => setNewReview(prev => ({ ...prev, rating }))}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="reviewComment">Your Review</Label>
                  <Textarea
                    id="reviewComment"
                    value={newReview.comment}
                    onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                    className="mt-1 rounded-xl"
                    placeholder="Share your experience with our services..."
                    rows={4}
                  />
                </div>
                
                <div className="flex space-x-3">
                  <Button
                    onClick={handleSubmitReview}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 rounded-xl"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Review
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowReviewForm(false)}
                    className="px-6 border-gray-200 rounded-xl"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="p-6 rounded-2xl border-0 shadow-md bg-white">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <User className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.name}</h4>
                      <p className="text-xs text-gray-500 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(review.date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                
                <p className="text-gray-700 mb-3 leading-relaxed">
                  {review.comment}
                </p>
                
                <div className="bg-purple-50 px-3 py-2 rounded-xl">
                  <p className="text-xs font-medium text-purple-700">
                    Service: {review.service}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}