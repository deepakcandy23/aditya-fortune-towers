'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FortuneAssistant from '@/components/chat/FortuneAssistant';
import {
  Shield, Camera, Zap, Car, Users, Baby, Flower2, Dumbbell, Activity,
  ParkingCircle, Droplets, Wifi, MapPin, Train, Hospital, GraduationCap,
  ShoppingBag, ArrowRight, Star, ChevronDown, CheckCircle2, Building2,
  Award, TrendingUp, Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { label: 'Happy Families', value: 248, suffix: '+' },
  { label: 'Towers', value: 3, suffix: '' },
  { label: 'Amenities', value: 12, suffix: '+' },
  { label: 'Community Events', value: 60, suffix: '+' },
];

const amenities = [
  { icon: Shield, title: '24/7 Security', desc: 'Round-the-clock professional security personnel', color: 'text-blue-600' },
  { icon: Camera, title: 'CCTV Monitoring', desc: 'Complete surveillance across all common areas', color: 'text-purple-600' },
  { icon: Zap, title: 'Power Backup', desc: '100% power backup for all apartments & common areas', color: 'text-yellow-600' },
  { icon: Car, title: 'Covered Parking', desc: 'Dedicated covered parking for all residents', color: 'text-gray-600' },
  { icon: Users, title: 'Community Hall', desc: 'Spacious hall for events, meetings, and celebrations', color: 'text-emerald-600' },
  { icon: Baby, title: "Children's Play Area", desc: 'Safe and fun play zone for kids of all ages', color: 'text-pink-600' },
  { icon: Flower2, title: 'Landscaped Gardens', desc: 'Beautiful green spaces for relaxation and leisure', color: 'text-green-600' },
  { icon: Dumbbell, title: 'Gym', desc: 'Modern fitness center with professional equipment', color: 'text-orange-600' },
  { icon: Activity, title: 'Walking Track', desc: 'Dedicated jogging and walking track', color: 'text-red-600' },
  { icon: ParkingCircle, title: 'Visitor Parking', desc: 'Ample parking space for guests and visitors', color: 'text-indigo-600' },
  { icon: Droplets, title: 'Water Supply', desc: '24-hour water supply management system', color: 'text-cyan-600' },
  { icon: Wifi, title: 'High-Speed Internet', desc: 'Fiber-ready infrastructure for all units', color: 'text-violet-600' },
];

const landmarks = [
  { category: 'Transport', icon: Train, color: 'bg-blue-100 text-blue-700', items: [
    { name: 'NH-5 Highway', time: '2 min' },
    { name: 'Madhurawada Bus Stop', time: '5 min' },
    { name: 'Vizag Airport', time: '25 min' },
  ]},
  { category: 'Healthcare', icon: Hospital, color: 'bg-red-100 text-red-700', items: [
    { name: 'Anil Neerukonda Hospital', time: '10 min' },
    { name: 'Kims Icon Hospital', time: '15 min' },
    { name: 'Care Hospital', time: '20 min' },
  ]},
  { category: 'Education', icon: GraduationCap, color: 'bg-green-100 text-green-700', items: [
    { name: 'Delhi Public School', time: '8 min' },
    { name: 'GITAM University', time: '12 min' },
    { name: 'MVGR College', time: '15 min' },
  ]},
  { category: 'Shopping', icon: ShoppingBag, color: 'bg-purple-100 text-purple-700', items: [
    { name: 'Madhurawada Market', time: '5 min' },
    { name: 'CMR Shopping Mall', time: '10 min' },
    { name: 'D-Mart', time: '12 min' },
  ]},
];

const features = [
  { icon: Shield, title: 'Safe & Secure', desc: 'Multi-layer security with 24/7 guards, CCTV, and visitor management' },
  { icon: Users, title: 'Vibrant Community', desc: 'Active RWA with regular events, festivals, and community programs' },
  { icon: Zap, title: 'Modern Infrastructure', desc: 'Power backup, high-speed internet, and water management systems' },
  { icon: Award, title: 'Premium Lifestyle', desc: 'Curated amenities for a luxurious and comfortable life' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 2000;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 16);
          observer.disconnect();
        }
      }, { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* ---- HERO ---- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-royal-gradient" />
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          mixBlendMode: 'overlay', opacity: 0.3,
        }} />
        {/* Animated blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-royal-300/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-gold-300 text-sm font-medium">
            <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
            Premium Residential Community • Visakhapatnam
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to
            <span className="block gold-gradient-text">Aditya Fortune Towers</span>
          </h1>

          <p className="text-royal-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            A Smart, Connected, and Thriving Community in Madhurawada, Visakhapatnam
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link href="/login" className="btn-gold text-base py-3.5 px-8">
              Resident Login
            </Link>
            <Link href="/register" className="glass text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/20">
              Register
            </Link>
            <Link href="#about" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors font-medium">
              Explore Community <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center">
                <p className="font-display text-3xl md:text-4xl font-bold text-white mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-royal-200 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* ---- ABOUT ---- */}
      <section id="about" className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="badge-gold mb-4">About Us</div>
              <h2 className="section-title mb-6">
                Your Dream Home in<br />
                <span className="gold-gradient-text">Visakhapatnam</span>
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                Aditya Fortune Towers is a premium residential community nestled in the serene Midhilapuri VUDA Colony, Madhurawada — one of Visakhapatnam's most sought-after localities. Offering a perfect blend of modern infrastructure and community living.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                Strategically located near the IT SEZ Corridor, excellent connectivity to NH-5, top hospitals, schools, and shopping destinations, AFT is designed for families seeking a premium quality of life.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-10 h-10 bg-royal-100 dark:bg-royal-900/40 rounded-xl flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-royal-800 dark:text-royal-300" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[var(--text-primary)]">{f.title}</p>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-royal-gradient rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <Building2 className="w-12 h-12 mx-auto mb-2 opacity-80" />
                    <p className="font-display font-bold text-2xl">3 Towers</p>
                    <p className="text-royal-200 text-sm">A, B & C Block</p>
                  </div>
                </div>
                <div className="h-36 bg-gold-gradient rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <TrendingUp className="w-8 h-8 mx-auto mb-1" />
                    <p className="font-bold text-xl">248+</p>
                    <p className="text-sm opacity-80">Families</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="h-36 bg-emerald-600 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <Globe className="w-8 h-8 mx-auto mb-1" />
                    <p className="font-bold text-xl">2021</p>
                    <p className="text-sm opacity-80">Established</p>
                  </div>
                </div>
                <div className="h-48 rounded-2xl overflow-hidden" style={{
                  background: 'linear-gradient(135deg, #1a6fbf, #0a3560)',
                }}>
                  <div className="h-full flex flex-col items-center justify-center text-white p-4">
                    <Award className="w-10 h-10 mb-2 text-gold-400" />
                    <p className="font-display font-bold text-lg text-center">VUDA Approved</p>
                    <p className="text-royal-200 text-xs text-center mt-1">Fully compliant premium community</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- AMENITIES ---- */}
      <section id="amenities" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="badge-gold mx-auto mb-4">World-Class Facilities</div>
            <h2 className="section-title mb-4">Premium Amenities</h2>
            <p className="section-subtitle">
              Everything you need for a comfortable, healthy, and fulfilling lifestyle — right at your doorstep
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {amenities.map((item, i) => (
              <div key={i} className="card p-6 group cursor-default">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gray-100 dark:bg-gray-800 group-hover:scale-110 transition-transform', item.color)}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-[var(--text-primary)] mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- LOCATION ---- */}
      <section id="location" className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="badge-royal mx-auto mb-4">Prime Location</div>
            <h2 className="section-title mb-4">Location & Connectivity</h2>
            <p className="section-subtitle">
              Strategically located in Madhurawada — Visakhapatnam's fastest-growing residential hub
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-card-hover border border-[var(--border)]" style={{ height: '420px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.1234567890!2d83.4123456!3d17.7890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395b0000000001%3A0x0!2sMidhilapuri+VUDA+Colony%2C+Madhurawada%2C+Visakhapatnam!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Aditya Fortune Towers Location"
              />
            </div>

            {/* Landmark cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {landmarks.map((cat, i) => (
                <div key={i} className="card p-5">
                  <div className={cn('inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold mb-4', cat.color)}>
                    <cat.icon className="w-4 h-4" />
                    {cat.category}
                  </div>
                  <div className="space-y-3">
                    {cat.items.map((item, j) => (
                      <div key={j} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                          <span className="text-sm text-[var(--text-primary)]">{item.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-royal-800 dark:text-royal-300 bg-royal-50 dark:bg-royal-900/30 px-2 py-0.5 rounded-full">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- GALLERY ---- */}
      <section id="gallery" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="badge-gold mx-auto mb-4">Visual Tour</div>
            <h2 className="section-title mb-4">Life at Fortune Towers</h2>
            <p className="section-subtitle">A glimpse into the beautiful spaces that make up our community</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { bg: 'from-royal-800 to-royal-600', label: 'Tower A', icon: '🏢', span: 'col-span-2 row-span-2' },
              { bg: 'from-gold-600 to-gold-400', label: 'Clubhouse', icon: '🏛️', span: '' },
              { bg: 'from-emerald-600 to-emerald-400', label: 'Gardens', icon: '🌳', span: '' },
              { bg: 'from-purple-600 to-purple-400', label: 'Gym', icon: '💪', span: '' },
              { bg: 'from-pink-600 to-pink-400', label: 'Play Area', icon: '🎠', span: '' },
              { bg: 'from-cyan-600 to-cyan-400', label: 'Swimming', icon: '🏊', span: '' },
              { bg: 'from-orange-600 to-orange-400', label: 'Events', icon: '🎊', span: 'col-span-2' },
            ].map((item, i) => (
              <div key={i}
                className={cn(
                  `bg-gradient-to-br ${item.bg} rounded-2xl flex items-center justify-center cursor-pointer group overflow-hidden relative`,
                  item.span || 'col-span-1',
                  'aspect-square min-h-[120px]'
                )}>
                <div className="text-center text-white">
                  <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">{item.icon}</div>
                  <p className="font-semibold text-sm group-hover:opacity-100 opacity-80 transition-opacity">{item.label}</p>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="py-20 bg-royal-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-gold-300 text-sm">
            <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
            Join Our Thriving Community
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Experience Premium Living?
          </h2>
          <p className="text-royal-200 text-lg mb-10">
            Register as a resident and access all digital services — maintenance, events, payments, and more.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className="btn-gold text-base py-3.5 px-8">
              Register Now
            </Link>
            <Link href="/login" className="glass text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/20 transition-all border border-white/20">
              Resident Login
            </Link>
          </div>
        </div>
      </section>

      {/* ---- CONTACT ---- */}
      <section id="contact" className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="badge-royal mx-auto mb-4">Get In Touch</div>
            <h2 className="section-title mb-4">Contact Us</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="card p-8">
              <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input className="input-field" placeholder="First Name" />
                  <input className="input-field" placeholder="Last Name" />
                </div>
                <input className="input-field" placeholder="Email Address" type="email" />
                <input className="input-field" placeholder="Phone Number" type="tel" />
                <textarea className="input-field" rows={4} placeholder="Your message..." />
                <button type="submit" className="btn-primary w-full justify-center">Send Message <ArrowRight className="w-4 h-4" /></button>
              </form>
            </div>
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="font-semibold text-[var(--text-primary)] mb-4">Community Office</h3>
                <div className="space-y-3 text-[var(--text-secondary)] text-sm">
                  <p>Aditya Fortune Towers</p>
                  <p>Midhilapuri VUDA Colony</p>
                  <p>Madhurawada, Visakhapatnam</p>
                  <p>Andhra Pradesh – 530 048</p>
                  <p className="text-royal-800 dark:text-royal-300 font-medium">+91 98765 43210</p>
                  <p className="text-royal-800 dark:text-royal-300 font-medium">info@adityafortunetowers.com</p>
                </div>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold text-[var(--text-primary)] mb-4">Emergency Numbers</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Security', num: '+91 98765 00002', color: 'bg-blue-100 text-blue-800' },
                    { label: 'Maintenance', num: '+91 98765 00003', color: 'bg-green-100 text-green-800' },
                    { label: 'Ambulance', num: '108', color: 'bg-red-100 text-red-800' },
                    { label: 'Fire Dept.', num: '101', color: 'bg-orange-100 text-orange-800' },
                  ].map((e, i) => (
                    <a key={i} href={`tel:${e.num}`} className={cn('p-3 rounded-xl text-center transition-transform hover:scale-105', e.color)}>
                      <p className="font-semibold text-xs">{e.label}</p>
                      <p className="font-bold text-sm mt-0.5">{e.num}</p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FortuneAssistant />
    </main>
  );
}
