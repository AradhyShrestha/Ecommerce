'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur shadow border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative">
          <div className="flex items-center gap-8">
            <Link
              href="/shop"
              className="text-base font-medium tracking-wide hover:text-primary transition-colors hidden md:inline-block"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-base font-medium tracking-wide text-primary/90 border-b-2 border-primary"
            >
              About
            </Link>
          </div>
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-5xl font-serif tracking-tight select-none hover:scale-105 duration-200"
          >
            Mush
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/shop" className="hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </Link>
            <Link
              href="/cart"
              className="hover:text-primary transition-colors relative"
            >
              <span className="text-base font-medium">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center text-center justify-center py-32 px-6 bg-gradient-to-b from-secondary/40 via-background to-background">
        <span className="uppercase tracking-widest text-xs text-primary font-semibold mb-5">
          Who We Are
        </span>
        <h1 className="text-5xl md:text-[5rem] font-serif font-bold mb-6 leading-[1.1]">
          Inspired. Intentional. Mush.
        </h1>
        <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto mt-0 mb-10 font-light leading-normal">
          Mush Studios began as a design passion project—rooted in curiosity, play, and a love for elevated everyday objects. From humble experiments to a thoughtfully curated destination, we celebrate quality, beauty, and the joy of living.
        </p>
        <div className="flex justify-center">
          <Button asChild size="lg" className="px-10">
            <Link href="/shop" className="flex items-center gap-2">
              Shop the Collection
            </Link>
          </Button>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-4 opacity-30 pointer-events-none">
          <Image
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=400&q=80"
            alt=""
            width={140}
            height={60}
            className="select-none rounded-full object-contain"
            priority
          />
        </div>
      </section>

      {/* Studio and Philosophy */}
      <section className="px-4 md:px-0 py-24 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow bg-secondary/30 flex items-center justify-center relative">
          <Image
            src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=540&q=80"
            alt="The Mush Studio"
            fill
            className="object-cover"
            priority
            sizes="(min-width: 800px) 50vw, 100vw"
          />
          <span className="absolute bottom-4 left-4 text-xs bg-background/80 px-3 py-1 rounded-full text-muted-foreground border border-border font-medium">
            Our Studio NYC
          </span>
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2 className="text-3xl font-serif font-bold mb-4">
            More Than a Store
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
            Mush isn’t just a shop—it’s a philosophy. Our collection is carefully selected: every object tells a story of fine craftsmanship and elevated design sensibility. We make finding the extraordinary in the everyday feel effortless.
          </p>
          <Button asChild variant="outline">
            <Link href="/shop" className="font-medium">
              Discover Mush
            </Link>
          </Button>
        </div>
      </section>

      {/* Values Highlight */}
      <section className="py-24 bg-gradient-to-b from-secondary/60 via-background/80 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 text-center">
            <div className="bg-background/85 border border-border rounded-xl px-8 py-10 flex flex-col items-center shadow hover:shadow-xl transition-shadow duration-200">
              <Image
                src="https://cdn-icons-png.flaticon.com/512/190/190411.png"
                alt=""
                width={64}
                height={64}
                className="mb-6"
              />
              <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                Quality &amp; Substance
              </h3>
              <p className="text-muted-foreground text-base">
                We stand behind every piece we offer—integrity and premium materials are non-negotiable. Only the best makes it to Mush.
              </p>
            </div>
            <div className="bg-background/85 border border-border rounded-xl px-8 py-10 flex flex-col items-center shadow hover:shadow-xl transition-shadow duration-200">
              <Image
                src="https://cdn-icons-png.flaticon.com/512/484/484582.png"
                alt=""
                width={64}
                height={64}
                className="mb-6"
              />
              <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                Global &amp; Connected
              </h3>
              <p className="text-muted-foreground text-base">
                From New York to Tokyo—we ship worldwide, ensuring every item is delivered with care, speed, and a sprinkle of Mush magic.
              </p>
            </div>
            <div className="bg-background/85 border border-border rounded-xl px-8 py-10 flex flex-col items-center shadow hover:shadow-xl transition-shadow duration-200">
              <Image
                src="https://cdn-icons-png.flaticon.com/512/3208/3208640.png"
                alt=""
                width={64}
                height={64}
                className="mb-6"
              />
              <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                Always Here
              </h3>
              <p className="text-muted-foreground text-base">
                Our team is on call—high touch support, always ready, always human. Shopping at Mush means you’re never alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-shop */}
      <section className="py-24">
        <div className="bg-primary/10 rounded-2xl shadow-inner px-8 py-16 max-w-4xl mx-auto flex flex-col gap-6 items-center text-center">
          <h2 className="text-2xl md:text-4xl font-serif font-semibold mb-2">
            Ready to bring Mush into your world?
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Explore our new arrivals or revisit classic favorites—each one brought together with our signature curation.
          </p>
          <Button asChild size="lg" className="px-12 font-bold">
            <Link href="/shop">Shop Now</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 text-center border-t border-border/60 bg-background/75">
        <p className="text-sm text-muted-foreground tracking-wide">© 2025 Mush Studios. All rights reserved.</p>
      </footer>
    </main>
  );
}
