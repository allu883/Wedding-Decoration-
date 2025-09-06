import { useState } from 'react';
import { Calendar, Clock, Users, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Book() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    venue: '',
    guests: '',
    budget: '',
    notes: ''
  });

  const services = [
    'Royal Mandap Design',
    'Romantic Garden Setup',
    'Luxury Theme Decor',
    'Floral Arrangements',
    'Lighting Design',
    'Photo Booth Setup',
    'Custom Package'
  ];

  const timeSlots = [
    'Morning (6:00 AM - 12:00 PM)',
    'Afternoon (12:00 PM - 6:00 PM)',
    'Evening (6:00 PM - 12:00 AM)',
    'Full Day (6:00 AM - 12:00 AM)'
  ];

  const budgetRanges = [
    '₹25,000 - ₹50,000',
    '₹50,000 - ₹1,00,000',
    '₹1,00,000 - ₹2,00,000',
    '₹2,00,000 - ₹5,00,000',
    '₹5,00,000+'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bookingDetails = `
🌸 *NEW LUXURY WEDDING DECORATORS* 🌸
*Booking Request*

👤 *Client Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

💐 *Event Details:*
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.time}
Venue: ${formData.venue}
Expected Guests: ${formData.guests}
Budget Range: ${formData.budget}

📝 *Additional Notes:*
${formData.notes || 'None'}

Please confirm availability and provide detailed quotation. Thank you! ✨
    `.trim();

    const whatsappUrl = `https://wa.me/917451034689?text=${encodeURIComponent(bookingDetails)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Book Consultation
          </h1>
          <p className="text-gray-600">
            Let's plan your perfect wedding decoration
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="px-4 py-6">
        <div className="max-w-md mx-auto">
          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-purple-600" />
                  Contact Information
                </h3>
                
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="mt-1 rounded-xl"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="mt-1 rounded-xl"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-1 rounded-xl"
                  />
                </div>
              </div>

              {/* Event Details */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-purple-600" />
                  Event Details
                </h3>
                
                <div>
                  <Label htmlFor="service">Service Required *</Label>
                  <Select onValueChange={(value) => handleInputChange('service', value)}>
                    <SelectTrigger className="mt-1 rounded-xl">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="date">Event Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="mt-1 rounded-xl"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="time">Time Preference</Label>
                  <Select onValueChange={(value) => handleInputChange('time', value)}>
                    <SelectTrigger className="mt-1 rounded-xl">
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="venue">Venue/Location *</Label>
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => handleInputChange('venue', e.target.value)}
                    className="mt-1 rounded-xl"
                    placeholder="Wedding venue address"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="guests">Expected Guests</Label>
                  <Input
                    id="guests"
                    type="number"
                    value={formData.guests}
                    onChange={(e) => handleInputChange('guests', e.target.value)}
                    className="mt-1 rounded-xl"
                    placeholder="Approximate number"
                  />
                </div>
                
                <div>
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select onValueChange={(value) => handleInputChange('budget', value)}>
                    <SelectTrigger className="mt-1 rounded-xl">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgetRanges.map((range) => (
                        <SelectItem key={range} value={range}>
                          {range}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <Label htmlFor="notes" className="flex items-center">
                  <MessageSquare className="h-4 w-4 mr-2 text-purple-600" />
                  Additional Requirements
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  className="mt-1 rounded-xl"
                  placeholder="Any specific requirements, themes, or preferences..."
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Send Booking Request via WhatsApp
              </Button>
            </form>
          </Card>

          {/* Quick Contact */}
          <Card className="mt-4 p-4 rounded-2xl border-0 shadow-md bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-3">
                Prefer to talk directly? Call us now!
              </p>
              <Button 
                variant="outline"
                className="border-green-200 text-green-700 hover:bg-green-50 rounded-xl"
                onClick={() => window.open('tel:+917451034689', '_self')}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call +91 74510 34689
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}