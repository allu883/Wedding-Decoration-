import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Crown, Heart, Sparkles, Flower } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Sample gallery data - in real implementation, these would be actual images
  const galleryCategories = [
    {
      title: "Royal Mandap Designs",
      icon: Crown,
      images: [
        { id: 1, title: "Traditional Red & Gold Mandap", category: "mandap" },
        { id: 2, title: "Contemporary White Mandap", category: "mandap" },
        { id: 3, title: "Floral Mandap Design", category: "mandap" },
        { id: 4, title: "Luxury Crystal Mandap", category: "mandap" },
      ]
    },
    {
      title: "Romantic Setups",
      icon: Heart,
      images: [
        { id: 5, title: "Garden Wedding Setup", category: "romantic" },
        { id: 6, title: "Fairy Light Canopy", category: "romantic" },
        { id: 7, title: "Rose Petal Aisle", category: "romantic" },
        { id: 8, title: "Sunset Ceremony", category: "romantic" },
      ]
    },
    {
      title: "Luxury Themes",
      icon: Sparkles,
      images: [
        { id: 9, title: "Royal Palace Theme", category: "luxury" },
        { id: 10, title: "Vintage Elegance", category: "luxury" },
        { id: 11, title: "Modern Minimalist", category: "luxury" },
        { id: 12, title: "Bollywood Glamour", category: "luxury" },
      ]
    },
    {
      title: "Floral Arrangements",
      icon: Flower,
      images: [
        { id: 13, title: "Bridal Bouquet Collection", category: "floral" },
        { id: 14, title: "Centerpiece Designs", category: "floral" },
        { id: 15, title: "Entrance Decorations", category: "floral" },
        { id: 16, title: "Stage Backdrops", category: "floral" },
      ]
    }
  ];

  const allImages = galleryCategories.flatMap(category => category.images);

  const openLightbox = (imageId: number) => {
    setSelectedImage(imageId);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = allImages.findIndex(img => img.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : allImages.length - 1;
    } else {
      newIndex = currentIndex < allImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(allImages[newIndex].id);
  };

  const selectedImageData = allImages.find(img => img.id === selectedImage);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Our Gallery
          </h1>
          <p className="text-gray-600">
            Explore our stunning wedding decoration portfolio
          </p>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="px-4 py-6">
        <div className="max-w-md mx-auto space-y-8">
          {galleryCategories.map((category) => (
            <div key={category.title}>
              <div className="flex items-center space-x-2 mb-4">
                <category.icon className="h-5 w-5 text-purple-600" />
                <h2 className="text-lg font-semibold text-gray-900">{category.title}</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {category.images.map((image) => (
                  <Card 
                    key={image.id}
                    className="overflow-hidden rounded-2xl border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
                    onClick={() => openLightbox(image.id)}
                  >
                    {/* Image placeholder with gradient */}
                    <div className="aspect-square bg-gradient-to-br from-purple-100 via-pink-100 to-amber-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <div className="text-center p-4">
                        <category.icon className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <p className="text-xs font-medium text-gray-700 leading-tight">
                          {image.title}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && selectedImageData && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full z-10"
            onClick={closeLightbox}
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full"
            onClick={() => navigateImage('prev')}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full"
            onClick={() => navigateImage('next')}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Image Container */}
          <div className="max-w-4xl w-full">
            <div className="aspect-square bg-gradient-to-br from-purple-200 via-pink-200 to-amber-200 rounded-2xl flex items-center justify-center mb-4">
              <div className="text-center p-8">
                {/* Find the icon for this category */}
                {galleryCategories.map(cat => {
                  const imageInCategory = cat.images.find(img => img.id === selectedImage);
                  if (imageInCategory) {
                    return <cat.icon key={cat.title} className="h-16 w-16 text-purple-600 mx-auto mb-4" />;
                  }
                  return null;
                })}
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {selectedImageData.title}
                </h3>
                <p className="text-gray-600 capitalize">
                  {selectedImageData.category} decoration
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-white/80 text-sm">
                {allImages.findIndex(img => img.id === selectedImage) + 1} of {allImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <section className="px-4 py-8 bg-white">
        <div className="max-w-md mx-auto text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Love What You See?
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Let's create something beautiful for your special day
          </p>
          <div className="flex space-x-3">
            <Button 
              className="flex-1 bg-purple-600 hover:bg-purple-700 rounded-2xl"
              onClick={() => window.location.href = '/book'}
            >
              Book Now
            </Button>
            <Button 
              variant="outline"
              className="flex-1 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-2xl"
              onClick={() => {
                const message = "Hi! I saw your gallery and I'm interested in your wedding decoration services. Can we discuss?";
                window.open(`https://wa.me/917451034689?text=${encodeURIComponent(message)}`, '_blank');
              }}
            >
              Get Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}