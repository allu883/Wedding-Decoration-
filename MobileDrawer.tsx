import { X, Home, Palette, Calendar, Camera, Star, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Palette, label: 'Services', path: '/services' },
    { icon: Calendar, label: 'Book Now', path: '/book' },
    { icon: Camera, label: 'Gallery', path: '/gallery' },
    { icon: Star, label: 'Reviews', path: '/reviews' },
    { icon: Phone, label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white/95 backdrop-blur-lg shadow-2xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">NEW Luxury</h2>
              <p className="text-sm text-purple-600 font-medium">WEDDING DECORATORS</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Menu Items */}
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className="flex items-center space-x-3 p-3 rounded-2xl hover:bg-purple-50 transition-colors group"
              >
                <item.icon className="h-5 w-5 text-gray-600 group-hover:text-purple-600 transition-colors" />
                <span className="font-medium text-gray-700 group-hover:text-purple-700 transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
          
          {/* Contact Info */}
          <div className="mt-8 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
            <p className="text-sm font-medium text-gray-900 mb-1">SIDH Location</p>
            <p className="text-xs text-gray-600 mb-3">Premium Wedding Decorations</p>
            <Button 
              className="w-full bg-purple-600 hover:bg-purple-700 rounded-xl"
              onClick={() => window.open('https://wa.me/917451034689', '_blank')}
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}