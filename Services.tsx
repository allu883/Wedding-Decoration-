import { Crown, Heart, Sparkles, Flower, Lightbulb, Camera } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: Crown,
      name: "Royal Mandap Design",
      description: "Traditional and contemporary mandap setups with intricate detailing",
      price: "₹50,000 - ₹2,00,000",
      duration: "Full Day Setup",
      features: ["Custom Design", "Fresh Flowers", "Lighting Setup", "Fabric Draping"],
      popular: true
    },
    {
      id: 2,
      icon: Heart,
      name: "Romantic Garden Setup",
      description: "Enchanting outdoor decorations with floral arrangements",
      price: "₹30,000 - ₹1,50,000",
      duration: "6-8 Hours",
      features: ["Floral Arches", "Fairy Lights", "Seating Arrangement", "Pathway Decor"]
    },
    {
      id: 3,
      icon: Sparkles,
      name: "Luxury Theme Decor",
      description: "Customized themes based on your vision and preferences",
      price: "₹40,000 - ₹3,00,000",
      duration: "Full Day",
      features: ["Theme Consultation", "Props & Backdrops", "Color Coordination", "Premium Materials"]
    },
    {
      id: 4,
      icon: Flower,
      name: "Floral Arrangements",
      description: "Exquisite fresh flower decorations for all ceremonies",
      price: "₹15,000 - ₹80,000",
      duration: "4-6 Hours",
      features: ["Fresh Flowers", "Bouquets", "Centerpieces", "Garlands"]
    },
    {
      id: 5,
      icon: Lightbulb,
      name: "Lighting Design",
      description: "Ambient and decorative lighting to create the perfect mood",
      price: "₹20,000 - ₹1,00,000",
      duration: "Setup + Event",
      features: ["LED Lighting", "Fairy Lights", "Spotlights", "Color Effects"]
    },
    {
      id: 6,
      icon: Camera,
      name: "Photo Booth Setup",
      description: "Instagram-worthy photo booth with props and backdrops",
      price: "₹10,000 - ₹40,000",
      duration: "Event Duration",
      features: ["Backdrop Design", "Props Collection", "Signage", "Lighting"]
    }
  ];

  const handleBookService = (serviceName: string, price: string) => {
    const message = `Hi! I'm interested in booking "${serviceName}" (${price}). Can you provide more details and availability?`;
    const whatsappUrl = `https://wa.me/917451034689?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Our Services
          </h1>
          <p className="text-gray-600">
            Premium wedding decoration services tailored to your dreams
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {services.map((service) => (
            <Card key={service.id} className="p-6 rounded-2xl border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-white">
              {/* Service Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-purple-100 p-3 rounded-2xl">
                    <service.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{service.name}</h3>
                      {service.popular && (
                        <Badge className="bg-amber-100 text-amber-800 text-xs">Popular</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                  </div>
                </div>
              </div>

              {/* Price and Duration */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-lg font-bold text-purple-600">{service.price}</p>
                  <p className="text-xs text-gray-500">{service.duration}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button 
                  className="flex-1 bg-purple-600 hover:bg-purple-700 rounded-xl"
                  onClick={() => handleBookService(service.name, service.price)}
                >
                  Book Now
                </Button>
                <Button 
                  variant="outline" 
                  className="px-4 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-xl"
                  onClick={() => handleBookService(service.name, service.price)}
                >
                  Get Quote
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-8 bg-white">
        <div className="max-w-md mx-auto text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Need a Custom Package?
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Let's discuss your unique requirements and create a personalized quote
          </p>
          <Button 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl px-8 py-3"
            onClick={() => {
              const message = "Hi! I need a custom wedding decoration package. Can we discuss my requirements?";
              window.open(`https://wa.me/917451034689?text=${encodeURIComponent(message)}`, '_blank');
            }}
          >
            Chat with Us
          </Button>
        </div>
      </section>
    </div>
  );
}