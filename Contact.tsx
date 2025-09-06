import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 74510 34689", "+91 74510 34699"],
      action: () => window.open('tel:+917451034689', '_self')
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: ["Chat with us instantly", "Quick responses guaranteed"],
      action: () => window.open('https://wa.me/917451034689', '_blank')
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@newluxurywedding.com", "bookings@newluxurywedding.com"],
      action: () => window.open('mailto:info@newluxurywedding.com', '_self')
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["SIDH", "Premium Wedding Decorators"],
      action: () => window.open('https://maps.google.com/?q=SIDH', '_blank')
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 9:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 6:00 PM" }
  ];

  const quickActions = [
    {
      title: "Emergency Booking",
      description: "Need urgent decoration service?",
      action: () => {
        const message = "Hi! I need urgent wedding decoration service. Can you help?";
        window.open(`https://wa.me/917451034689?text=${encodeURIComponent(message)}`, '_blank');
      },
      color: "bg-red-500 hover:bg-red-600"
    },
    {
      title: "Get Quote",
      description: "Request detailed pricing",
      action: () => {
        const message = "Hi! I'd like to get a detailed quote for wedding decoration services. Can you help?";
        window.open(`https://wa.me/917451034689?text=${encodeURIComponent(message)}`, '_blank');
      },
      color: "bg-purple-600 hover:bg-purple-700"
    },
    {
      title: "Schedule Visit",
      description: "Visit our showroom",
      action: () => {
        const message = "Hi! I'd like to schedule a visit to your showroom to see decoration samples. When would be a good time?";
        window.open(`https://wa.me/917451034689?text=${encodeURIComponent(message)}`, '_blank');
      },
      color: "bg-green-600 hover:bg-green-700"
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Contact Us
          </h1>
          <p className="text-gray-600">
            Get in touch for your dream wedding decoration
          </p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="px-4 py-6">
        <div className="max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid gap-3 mb-8">
            {quickActions.map((action, index) => (
              <Card key={index} className="p-4 rounded-2xl border-0 shadow-md bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                  <Button
                    onClick={action.action}
                    className={`${action.color} text-white rounded-xl px-6 ml-4`}
                  >
                    Contact
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Contact Information */}
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="grid gap-4 mb-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 rounded-2xl border-0 shadow-md bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-2xl">
                    <info.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 text-sm mb-1">{detail}</p>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={info.action}
                      className="mt-3 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-xl"
                    >
                      {info.title === 'Phone' ? 'Call Now' : 
                       info.title === 'WhatsApp' ? 'Chat Now' :
                       info.title === 'Email' ? 'Send Email' : 'View Location'}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Business Hours */}
          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white mb-8">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-purple-600" />
              Business Hours
            </h3>
            <div className="space-y-3">
              {businessHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">{schedule.day}</span>
                  <span className="text-gray-600">{schedule.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-xl">
              <p className="text-sm text-green-700 font-medium">
                ✓ Available for emergency bookings 24/7
              </p>
            </div>
          </Card>

          {/* Map Placeholder */}
          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-white mb-8">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Navigation className="h-5 w-5 mr-2 text-purple-600" />
              Find Us
            </h3>
            
            {/* Map placeholder with gradient */}
            <div className="w-full h-48 bg-gradient-to-br from-purple-100 via-pink-100 to-amber-100 rounded-2xl flex items-center justify-center mb-4">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-2" />
                <p className="text-purple-700 font-medium">SIDH Location</p>
                <p className="text-sm text-gray-600">Premium Wedding Decorators</p>
              </div>
            </div>
            
            <Button
              onClick={() => window.open('https://maps.google.com/?q=SIDH', '_blank')}
              className="w-full bg-purple-600 hover:bg-purple-700 rounded-xl"
            >
              <Navigation className="h-4 w-4 mr-2" />
              Get Directions
            </Button>
          </Card>

          {/* Social Media & Additional Info */}
          <Card className="p-6 rounded-2xl border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="text-center">
              <h3 className="font-semibold text-gray-900 mb-3">
                NEW Luxury Wedding Decorators
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Creating magical moments with exquisite wedding decorations since 2014
              </p>
              
              <div className="space-y-2 text-sm text-gray-600">
                <p>🏆 500+ Successful Weddings</p>
                <p>⭐ 5.0 Star Rating</p>
                <p>🎨 Custom Design Specialists</p>
                <p>📱 24/7 WhatsApp Support</p>
              </div>
              
              <Button
                onClick={() => {
                  const message = "Hi! I found your contact details and I'm interested in your wedding decoration services. Can we discuss my requirements?";
                  window.open(`https://wa.me/917451034689?text=${encodeURIComponent(message)}`, '_blank');
                }}
                className="mt-6 bg-green-500 hover:bg-green-600 text-white rounded-2xl px-8"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Start Conversation
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}