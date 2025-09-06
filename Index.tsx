import { Calendar, Phone, Star, Sparkles, Heart, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Index() {
  const specialties = [
    {
      icon: Crown,
      title: "Royal Mandap Designs",
      description: "Exquisite traditional and contemporary mandap setups"
    },
    {
      icon: Heart,
      title: "Romantic Decor",
      description: "Breathtaking floral arrangements and lighting"
    },
    {
      icon: Sparkles,
      title: "Luxury Themes",
      description: "Custom themes tailored to your dream wedding"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 px-4 pt-8 pb-16">
        <div className="max-w-md mx-auto text-center">
          {/* Logo Area */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
              NEW Luxury
            </h1>
            <p className="text-lg font-semibold text-purple-600 mb-1">
              WEDDING DECORATORS
            </p>
            <p className="text-sm text-gray-600 font-medium">SIDH</p>
          </div>
          
          {/* Hero Image Placeholder */}
          <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl mb-6 flex items-center justify-center shadow-lg">
            <div className="text-center">
              <Crown className="h-12 w-12 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-purple-700 font-medium">Luxury Wedding Decor</p>
            </div>
          </div>
          
          {/* Tagline */}
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Creating Magical Moments
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Transform your special day with our exquisite wedding decorations and personalized service
          </p>
          
          {/* CTA Buttons */}
          <div className="space-y-3">
            <Link to="/book" className="block">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-2xl py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <Calendar className="h-5 w-5 mr-2" />
                Book Consultation
              </Button>
            </Link>
            
            <div className="flex space-x-3">
              <Link to="/services" className="flex-1">
                <Button variant="outline" className="w-full border-2 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-2xl py-4 font-semibold transition-all duration-300">
                  View Services
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                className="flex-1 border-2 border-green-200 text-green-700 hover:bg-green-50 rounded-2xl py-4 font-semibold transition-all duration-300"
                onClick={() => window.open('https://wa.me/917451034689', '_blank')}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Specialties Section */}
      <section className="px-4 py-12 bg-white">
        <div className="max-w-md mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Our Specialties
          </h3>
          
          <div className="space-y-4">
            {specialties.map((specialty, index) => (
              <Card key={index} className="p-6 rounded-2xl border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-purple-50/30">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-2xl">
                    <specialty.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {specialty.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {specialty.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Quick Stats */}
      <section className="px-4 py-8 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
        <div className="max-w-md mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold mb-1">500+</div>
              <div className="text-sm opacity-90">Weddings</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1 flex items-center justify-center">
                5.0 <Star className="h-4 w-4 ml-1 fill-current" />
              </div>
              <div className="text-sm opacity-90">Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">10+</div>
              <div className="text-sm opacity-90">Years</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer CTA */}
      <section className="px-4 py-8 bg-stone-50">
        <div className="max-w-md mx-auto text-center">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Ready to Plan Your Dream Wedding?
          </h4>
          <Link to="/contact">
            <Button variant="outline" className="border-2 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-2xl px-8 py-3 font-semibold">
              Get In Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}