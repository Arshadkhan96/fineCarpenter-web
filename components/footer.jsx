'use client';

import Link from 'next/link';
import { Armchair, DoorOpen, Archive, Frame, Home } from 'lucide-react';
import { Icon } from '@iconify/react';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-heading, serif)' }}>
              FINE CARPENTER
            </h3>
            <p className="text-sm text-secondary-foreground/80">
              Premium handmade furniture and custom carpentry for discerning individuals.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-accent transition-colors">Products</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+919758186776" className="hover:text-accent transition-colors">+91 9758186776</a>
              </li>
              <li>
                <a href="mailto:aslamkssr@gmail.com" className="hover:text-accent transition-colors">aslamkssr@gmail.com</a>
              </li>
              <li>Defance Colony, Behat Road, Saharanpur</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <div className="grid grid-cols-3 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <Armchair className="w-8 h-8 mb-2 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <p className="text-xs font-medium group-hover:text-accent transition-colors duration-300">Sofa</p>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <DoorOpen className="w-8 h-8 mb-2 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <p className="text-xs font-medium group-hover:text-accent transition-colors duration-300">Door</p>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <Archive className="w-8 h-8 mb-2 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <p className="text-xs font-medium group-hover:text-accent transition-colors duration-300">Almirah</p>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <Frame className="w-8 h-8 mb-2 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <p className="text-xs font-medium group-hover:text-accent transition-colors duration-300">Windows</p>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <Icon icon="mdi:countertop-outline" className="w-8 h-8 mb-2 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <p className="text-xs font-medium group-hover:text-accent transition-colors duration-300">Kitchen</p>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <Home className="w-8 h-8 mb-2 text-accent transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <p className="text-xs font-medium group-hover:text-accent transition-colors duration-300">Decor</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8">
          <p className="text-center text-sm text-secondary-foreground/80">
            (c) {new Date().getFullYear()} Fine Carpenter. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
