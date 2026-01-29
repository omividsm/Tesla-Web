"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Twitter,
  Instagram,
  Facebook01Icon,
  Youtube,
  Linkedin01Icon,
  Mail01Icon,
  Location01Icon,
  CallIcon,
} from "@hugeicons/core-free-icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-zinc-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold tracking-[0.4em] mb-6">TESLA</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Accelerating the world's transition to sustainable energy through 
              innovative electric vehicles and clean energy solutions.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <HugeiconsIcon icon={Twitter} size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <HugeiconsIcon icon={Instagram} size={20} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <HugeiconsIcon icon={Facebook01Icon} size={20} />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <HugeiconsIcon icon={Youtube} size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
              >
                <HugeiconsIcon icon={Linkedin01Icon} size={20} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-wider">PRODUCTS</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Model S
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Model 3
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Model X
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Model Y
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Cybertruck
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Solar Roof
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-white transition text-sm">
                  Solar Panels
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-wider">SUPPORT</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  Find Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  News
                </Link>
              </li>
              <li>
                <Link href="#" className="text-zinc-400 hover:text-white transition text-sm">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-wider">CONTACT</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HugeiconsIcon icon={Location01Icon} size={20} className="text-blue-500 mt-1 flex-shrink-0" />
                <span className="text-zinc-400 text-sm">
                  3500 Deer Creek Road<br />
                  Palo Alto, CA 94304
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HugeiconsIcon icon={CallIcon} size={20} className="text-blue-500 flex-shrink-0" />
                <a href="tel:+18888352752" className="text-zinc-400 hover:text-white transition text-sm">
                  (888) 835-2752
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HugeiconsIcon icon={Mail01Icon} size={20} className="text-blue-500 flex-shrink-0" />
                <a href="mailto:support@tesla.com" className="text-zinc-400 hover:text-white transition text-sm">
                  support@tesla.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-zinc-800 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-bold mb-3 tracking-wider">STAY UPDATED</h4>
            <p className="text-zinc-400 text-sm mb-6">
              Subscribe to our newsletter for the latest updates on Tesla products and news.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-zinc-900 text-white placeholder-zinc-500 px-6 py-3 rounded-lg border border-zinc-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold text-sm transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-zinc-500 text-sm">
              © {currentYear} Tesla, Inc. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <Link href="#" className="text-zinc-400 hover:text-white transition">
                Privacy Policy
              </Link>
              <Link href="#" className="text-zinc-400 hover:text-white transition">
                Terms of Use
              </Link>
              <Link href="#" className="text-zinc-400 hover:text-white transition">
                Cookie Policy
              </Link>
              <Link href="#" className="text-zinc-400 hover:text-white transition">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
