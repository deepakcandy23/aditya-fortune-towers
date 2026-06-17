'use client';
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Minimize2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

const RESPONSES: Record<string, string> = {
  hello: "Hello! Welcome to Aditya Fortune Towers! I'm Fortune Assistant. How can I help you today?",
  hi: "Hi there! I'm Fortune Assistant, your smart community guide. What can I help you with?",
  maintenance: "To submit a maintenance request, go to Portal → Maintenance. You can report issues like plumbing, electrical, security, or lift problems. Our team responds within 24-48 hours.",
  payment: "Maintenance payments can be made online via UPI, Credit/Debit Cards, or Net Banking. Go to Portal → Payments. You can also view your payment history and download receipts there.",
  event: "Community events are listed in Portal → Events. You can RSVP, suggest new events, and even volunteer! We host festivals, sports, cultural programs, yoga sessions, and more.",
  visitor: "To pre-approve a visitor, go to Portal → Visitors. Enter their name, phone, and expected arrival time. They'll receive a digital pass and our security team will be notified.",
  emergency: "For emergencies, go to Portal → Emergency for one-click access to Security (+91 98765 00002), Ambulance (108), Fire (101), and Police (100). In urgent situations, call security directly!",
  amenities: "Aditya Fortune Towers offers 12+ premium amenities including 24/7 Security, CCTV, Power Backup, Covered Parking, Community Hall, Children's Play Area, Landscaped Gardens, Gym, and Walking Track.",
  location: "We're located in Midhilapuri VUDA Colony, Madhurawada, Visakhapatnam — near NH-5, IT SEZ Corridor, Anil Neerukonda Hospital, and major schools and colleges.",
  register: "To register as a resident, click 'Register' on the homepage. Fill in your personal details, apartment info (Tower & Flat No.), and upload an ID proof. Admin approval typically takes 24 hours.",
  login: "You can log in at the Login page. Use your registered email and password. Demo credentials: resident@aft.com / password123",
  notice: "Community notices are posted in Portal → Notice Board. You can filter by General, Maintenance, Emergency, or Events. Important notices are sent as push notifications too.",
  booking: "Facility bookings (Community Hall, Meeting Room, Gym, Sports) can be made in Portal → Bookings. Check real-time availability and book in a few taps!",
  forum: "Our community forum in Portal → Forum lets you discuss topics, buy/sell items, share recommendations, and organize activities with fellow residents.",
  contact: "Reach us at: Phone: +91 98765 43210 | Email: info@adityafortunetowers.com | Address: Midhilapuri VUDA Colony, Madhurawada, Visakhapatnam",
  thanks: "You're welcome! Is there anything else I can help you with?",
  bye: "Goodbye! Have a wonderful day at Aditya Fortune Towers! 🏛️",
};

const SUGGESTIONS = [
  'Maintenance request', 'Pay dues', 'Upcoming events', 'Visitor pass', 'Emergency contacts', 'Amenities'
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, response] of Object.entries(RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  return "I'm here to help with maintenance, payments, events, visitors, bookings, notices, and more! You can also browse the portal for all features. What would you like to know?";
}

export default function FortuneAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', text: "Hello! I'm Fortune Assistant 🤖✨ Your smart guide for Aditya Fortune Towers. How can I help you today?", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
    const response = getResponse(text);
    setTyping(false);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', text: response, timestamp: new Date() }]);
  };

  return (
    <>
      {/* Floating button */}
      <button onClick={() => setOpen(!open)}
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-gold-lg transition-all duration-300',
          'bg-gold-gradient hover:scale-110 active:scale-95',
          open && 'rotate-180'
        )}>
        {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
        {!open && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">1</span>}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col" style={{ height: '480px' }}>
          {/* Header */}
          <div className="bg-royal-gradient px-4 py-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">Fortune Assistant</p>
              <p className="text-royal-200 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block"></span>
                Online • AI-powered
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
            {messages.map(msg => (
              <div key={msg.id} className={cn('flex gap-2', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 bg-royal-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={cn(
                  'max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed',
                  msg.role === 'user'
                    ? 'bg-royal-800 text-white rounded-tr-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow-sm rounded-tl-sm'
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2">
                <div className="w-7 h-7 bg-royal-800 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          <div className="px-3 py-2 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => sendMessage(s)}
                  className="flex-shrink-0 text-xs bg-royal-50 dark:bg-royal-900/30 text-royal-800 dark:text-royal-300 px-3 py-1.5 rounded-full hover:bg-royal-100 transition-colors whitespace-nowrap">
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="px-3 py-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <form onSubmit={e => { e.preventDefault(); sendMessage(input); }} className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-royal-800"
              />
              <button type="submit"
                className="w-9 h-9 bg-royal-800 rounded-xl flex items-center justify-center hover:bg-royal-700 transition-colors">
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
