'use client';

import { useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShoppingBag, Search, Menu, Instagram, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/10">
      {/* Navigation - Minimal & Centered */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-[1800px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/shop" className="text-sm font-medium hover:text-muted-foreground transition-colors hidden md:block">SHOP</Link>
            <Link href="/about" className="text-sm font-medium hover:text-muted-foreground transition-colors hidden md:block">ABOUT</Link>
            <button className="md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
          <Link href="/" className="text-4xl font-serif tracking-tight absolute left-1/2 -translate-x-1/2">
            Mush
          </Link>

          <div className="flex items-center gap-6">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="absolute right-6 left-6 md:left-auto md:right-24 top-1/2 -translate-y-1/2 bg-background z-10 flex items-center gap-2">
                <Input 
                  autoFocus
                  type="search"
                  placeholder="Search everything..."
                  className="w-full md:w-64 h-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setIsSearchOpen(false)}
                />
                <button type="button" onClick={() => setIsSearchOpen(false)} className="hover:text-muted-foreground">
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="hover:text-muted-foreground transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
            
            <Link href="/cart" className="hover:text-muted-foreground transition-colors relative">
              <span className="text-sm font-medium">CART (0)</span>
            </Link>
            {user ? (
              <Link href="/account" className="text-sm font-medium hover:text-muted-foreground transition-colors hidden md:block">
                ACCOUNT
              </Link>
            ) : (
              <Link href="/login" className="text-sm font-medium hover:text-muted-foreground transition-colors hidden md:block">
                LOGIN
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section - Large Visual */}
      <section className="px-4 md:px-6 pt-6 pb-12">
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src="/abstract-art-rug-texture-soft-lighting.jpg"
            alt="Hero Image"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="text-center text-white max-w-3xl px-4">
              <h1 className="text-4xl md:text-7xl font-serif mb-6">Everything You Need</h1>
              <p className="text-lg md:text-xl mb-8 opacity-90">From fashion to tech, home decor to beauty. Curated for the modern lifestyle.</p>
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12 text-xs uppercase tracking-widest font-bold"
                onClick={() => router.push('/shop')}
              >
                Shop All Categories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-8 text-balance">
          The Everything Store — <span className="text-muted-foreground">Mush Studios is your destination for premium electronics, timeless fashion, curated home goods, and essential beauty products.</span>
        </h1>
      </section>

      {/* Categories Grid */}
      <section className="px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Electronics', count: 'TECH & GADGETS', image: '/diverse-people-listening-headphones.png' },
            { title: 'Fashion', count: 'APPAREL & ACCESSORIES', image: '/leather-tote-bag.png' },
            { title: 'Home', count: 'DECOR & FURNITURE', image: '/modern-living-room-interior-design-cozy.jpg' },
            { title: 'Beauty', count: 'SKINCARE & WELLNESS', image: '/skincare-serum-bottle.png' }
          ].map((category, i) => (
            <div key={i} className="group relative aspect-[4/5] bg-secondary/30 rounded-lg overflow-hidden cursor-pointer" onClick={() => router.push(`/shop?q=${category.title.toLowerCase()}`)}>
              <div className="absolute inset-0 p-8 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  width={400}
                  height={500}
                  className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>
              <div className="absolute bottom-8 left-0 right-0 text-center text-white drop-shadow-md">
                <p className="text-xs uppercase tracking-widest mb-2 font-bold">{category.count}</p>
                <h3 className="text-3xl font-serif">{category.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recognition / Quote */}
      <section className="py-32 px-6 text-center bg-background">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8">RECOGNITION</p>
          <blockquote className="text-3xl md:text-4xl font-serif leading-snug mb-8">
            "Playful, vibrant, and bizarrely compelling."
          </blockquote>
          <cite className="text-xl font-bold not-italic">t-mag</cite>
        </div>
      </section>

      {/* Feature Section - Lifestyle */}
      <section className="px-4 md:px-6 py-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
          <Image
            src="/modern-living-room-interior-design-cozy.jpg"
            alt="Lifestyle Interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-12 left-8 md:bottom-24 md:left-24 max-w-xl text-white">
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              Escape reality without<br />leaving your bedroom
            </h2>
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12 text-xs uppercase tracking-widest font-bold"
              onClick={() => router.push('/shop')}
            >
              Explore Mush
            </Button>
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <section className="py-24 px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif mb-4">Seeing is believing</h2>
          <p className="text-muted-foreground text-sm">Follow us on Instagram to stay up to date on promotions and limited edition releases</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square relative bg-muted rounded-lg overflow-hidden group cursor-pointer">
              <Image
                src={`/interior-design-detail.png?height=400&width=400&query=interior design detail ${i}`}
                alt="Instagram post"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Instagram className="text-white w-8 h-8" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-6 border-t border-border">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">MUSH STUDIOS</h4>
              <p className="text-xl font-serif leading-relaxed max-w-xs">
                We dream up products that bring otherworldly comfort to the home
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">ABOUT</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-muted-foreground">About Us</Link></li>
                <li><Link href="#" className="hover:text-muted-foreground">Instagram ↗</Link></li>
                <li><Link href="#" className="hover:text-muted-foreground">Stockists</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">SUPPORT</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-muted-foreground">Contact</Link></li>
                <li><Link href="#" className="hover:text-muted-foreground">Custom</Link></li>
                <li><Link href="#" className="hover:text-muted-foreground">Samples</Link></li>
                <li><Link href="#" className="hover:text-muted-foreground">FAQ</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">SIGN UP FOR OUR NEWSLETTER</h4>
              <p className="text-sm text-muted-foreground">Receive 10% off your first order, exclusive updates, inspiration and more</p>
              <div className="flex gap-2 border-b border-border pb-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground/50"
                />
                <button className="text-muted-foreground hover:text-foreground">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end">
            <div className="w-full text-center md:text-left">
               <h1 className="text-[12vw] leading-none font-serif text-muted/30 select-none pointer-events-none">
                Mush
              </h1>
            </div>
            <div className="flex gap-4 text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap mb-4 md:mb-8">
              <span>© 2025 Mush Studios, All rights reserved</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
