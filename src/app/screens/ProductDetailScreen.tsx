import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Share2,
  MapPin,
  Star,
  ShieldCheck,
  MessageCircle,
  Phone,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

interface ProductDetailScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  productId?: string;
}

const productImages = [
  'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1080',
  'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=1080',
  'https://images.unsplash.com/photo-1603184017968-953f59cd2e37?w=1080',
  'https://images.unsplash.com/photo-1709859071282-9982d4d7fe81?w=1080',
];

const reviews = [
  {
    id: 1,
    user: 'Ahmad Rezai',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad',
    rating: 5,
    comment: 'Excellent product! Exactly as described. Fast delivery.',
    date: '2 days ago',
  },
  {
    id: 2,
    user: 'Fatima Karimi',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fatima',
    rating: 5,
    comment: 'Great quality and fair price. Highly recommend!',
    date: '1 week ago',
  },
  {
    id: 3,
    user: 'Hassan Nazari',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hassan',
    rating: 4,
    comment: 'Good product, but took a bit longer to deliver.',
    date: '2 weeks ago',
  },
];

export default function ProductDetailScreen({ onNavigate }: ProductDetailScreenProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const handleAddToCart = () => {
    addToCart({
      id: '1',
      productId: '1',
      title: 'iPhone 15 Pro Max 256GB',
      price: 85000,
      image: productImages[0],
      seller: 'TechStore KBL',
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative h-96 bg-muted">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={productImages[currentImageIndex]}
            alt="Product"
            className="w-full h-full object-cover"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {productImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentImageIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-2">iPhone 15 Pro Max 256GB</h1>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold">4.8</span>
                <span className="text-sm text-muted-foreground">(234 reviews)</span>
              </div>
              <Badge>New</Badge>
            </div>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              Kabul, Afghanistan
            </p>
          </div>
        </div>

        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Price</p>
            <p className="text-4xl font-bold text-primary">$85,000</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-1">Condition</p>
            <Badge className="text-sm" variant="secondary">
              Brand New
            </Badge>
          </div>
        </div>

        {/* Seller Info */}
        <Card className="mb-6 border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=techstore" />
                <AvatarFallback>TS</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-bold mb-1">TechStore KBL</h3>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">4.9</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-6">
          <TabsList className="w-full">
            <TabsTrigger value="description" className="flex-1">
              Description
            </TabsTrigger>
            <TabsTrigger value="specs" className="flex-1">
              Specifications
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex-1">
              Reviews
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-4">
            <p className="text-muted-foreground leading-relaxed">
              Brand new iPhone 15 Pro Max with 256GB storage. Features the latest A17 Pro chip,
              titanium design, and advanced camera system. Comes with full warranty and original
              accessories. Never used, sealed box.
            </p>
          </TabsContent>

          <TabsContent value="specs" className="mt-4">
            <div className="space-y-3">
              {[
                { label: 'Storage', value: '256GB' },
                { label: 'RAM', value: '8GB' },
                { label: 'Display', value: '6.7" Super Retina XDR' },
                { label: 'Chip', value: 'A17 Pro' },
                { label: 'Camera', value: '48MP Main, 12MP Ultra Wide, 12MP Telephoto' },
                { label: 'Battery', value: 'Up to 29 hours video playback' },
                { label: 'Color', value: 'Natural Titanium' },
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4">
            <div className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id} className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{review.user}</h4>
                          <span className="text-xs text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t p-4">
        <div className="flex gap-3 max-w-lg mx-auto">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 rounded-full"
            onClick={() => onNavigate('messages', { productId: '1' })}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Chat
          </Button>
          <Button
            size="lg"
            className="flex-1 rounded-full"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
