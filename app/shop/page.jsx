'use client';

import { useState, useEffect, Suspense } from 'react';
import { useCart } from '@/context/cart-context';
import { useAuth } from '@/context/auth-context';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingBag, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

// Mock product data
const PRODUCTS = [
  {
    id: '1',
    name: 'Premium Noise-Canceling Headphones',
    price: 299.99,
    description: 'Immersive sound with industry-leading noise cancellation.',
    category: 'electronics',
    image: '/diverse-people-listening-headphones.png'
  },
  {
    id: '2',
    name: 'Minimalist Leather Tote',
    price: 145.00,
    description: 'Handcrafted vegetable-tanned leather bag for daily use.',
    category: 'fashion',
    image: '/leather-tote-bag.png'
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    price: 89.99,
    description: 'Track your health metrics, sleep, and workouts 24/7.',
    category: 'electronics',
    image: '/smartwatch-lifestyle.png'
  },
  {
    id: '4',
    name: 'Ceramic Pour-Over Set',
    price: 45.00,
    description: 'Artisan crafted ceramic dripper for the perfect brew.',
    category: 'home',
    image: '/ceramic-coffee-maker.png'
  },
  {
    id: '5',
    name: 'Professional Yoga Mat',
    price: 68.00,
    description: 'Extra thick, non-slip surface for intense sessions.',
    category: 'sports',
    image: '/rolled-yoga-mat.png'
  },
  {
    id: '6',
    name: 'Vitamin C Radiance Serum',
    price: 32.00,
    description: 'Brightening serum for a natural, healthy glow.',
    category: 'beauty',
    image: '/skincare-serum-bottle.png'
  },
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    price: 349.00,
    description: 'Designed for all-day comfort and posture support.',
    category: 'home',
    image: '/modern-office-chair.png'
  },
  {
    id: '8',
    name: 'Running Performance Sneakers',
    price: 120.00,
    description: 'Lightweight, responsive cushioning for long runs.',
    category: 'sports',
    image: '/running-shoes.jpg'
  },
  {
    id: '9',
    name: '4K Ultra HD Camera',
    price: 899.00,
    description: 'Professional grade video and photography.',
    category: 'electronics',
    image: '/digital-camera.png'
  },
  {
    id: '10',
    name: 'Organic Bamboo Bedding Set',
    price: 150.00,
    description: 'Silky soft, cooling, and sustainable bed sheets.',
    category: 'home',
    image: '/cozy-bedding-set.png'
  },
  {
    id: '11',
    name: 'Hydrating Face Cream',
    price: 48.00,
    description: 'Deep moisture for dry and sensitive skin types.',
    category: 'beauty',
    image: '/face-cream-jar.png'
  },
  {
    id: '12',
    name: 'Classic Denim Jacket',
    price: 85.00,
    description: 'Timeless style that goes with everything.',
    category: 'fashion',
    image: '/classic-denim-jacket.png'
  }
];

function ShopContent() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { addItem } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  const categories = ['all', 'electronics', 'fashion', 'home', 'beauty', 'sports'];
  
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchQuery) {
      params.set('q', searchQuery);
    } else {
      params.delete('q');
    }
    router.push(`/shop?${params.toString()}`);
  };

  const handleAddToCart = (product) => {
    if (!user) {
      router.push('/login');
      return;
    }
    addItem(product);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-serif font-bold">Mush</Link>
              <Link href="/cart" className="md:hidden flex items-center gap-2 text-primary hover:underline">
                <ShoppingBag className="w-5 h-5" />
              </Link>
            </div>

            <form onSubmit={handleSearch} className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                type="search"
                placeholder="Search products..."
                className="pl-10 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/shop" className="text-sm font-medium hover:text-primary">Shop</Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary">About</Link>
              <Link href="/cart" className="flex items-center gap-2 text-primary hover:underline">
                <ShoppingBag className="w-5 h-5" /> Cart
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h2 className="text-sm font-semibold text-muted-foreground">CATEGORIES</h2>
            {searchQuery && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setSearchQuery('');
                  router.push('/shop');
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                Clear Search <X className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="h-64 bg-muted overflow-hidden relative">
                  <img 
                    src={product.image || "/placeholder.svg"} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold font-serif">${product.price}</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded capitalize">{product.category}</span>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <h3 className="text-2xl font-serif mb-4">No products found</h3>
            <p className="text-muted-foreground mb-8">Try adjusting your search or category filter.</p>
            <Button onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              router.push('/shop');
            }}>
              View All Products
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
