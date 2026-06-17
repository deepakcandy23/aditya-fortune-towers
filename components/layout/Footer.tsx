import Link from 'next/link';
import { Building2, Phone, Mail, MapPin, Share2, MessageCircle, Heart, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-royal-900 dark:bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-lg">Aditya Fortune Towers</p>
                <p className="text-gold-400 text-xs">Premium Residential Community</p>
              </div>
            </div>
            <p className="text-royal-200 text-sm leading-relaxed mb-6">
              A smart, connected, and thriving community in Midhilapuri VUDA Colony, Madhurawada, Visakhapatnam, Andhra Pradesh.
            </p>
            <div className="flex gap-3">
              {[Share2, MessageCircle, Heart, Globe].map((Icon, i) => (
                <button key={i} className="w-9 h-9 bg-royal-800 hover:bg-gold-500 rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gold-400 mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3">
              {['About Us', 'Amenities', 'Gallery', 'Location', 'Contact'].map(item => (
                <li key={item}>
                  <Link href={`/#${item.toLowerCase().replace(' ', '')}`} className="text-royal-200 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resident Portal */}
          <div>
            <h3 className="font-semibold text-gold-400 mb-4 uppercase tracking-wider text-sm">Resident Portal</h3>
            <ul className="space-y-3">
              {['Dashboard', 'Notice Board', 'Maintenance', 'Events', 'Forum', 'Payments'].map(item => (
                <li key={item}>
                  <Link href="/login" className="text-royal-200 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gold-400 mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <p className="text-royal-200 text-sm">Midhilapuri VUDA Colony,<br />Madhurawada, Visakhapatnam,<br />Andhra Pradesh – 530 048</p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <p className="text-royal-200 text-sm">+91 98765 43210</p>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <p className="text-royal-200 text-sm">info@adityafortunetowers.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-royal-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-royal-300 text-sm">
            &copy; {new Date().getFullYear()} Aditya Fortune Towers. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <Link key={item} href="#" className="text-royal-300 hover:text-white text-sm transition-colors">{item}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
