'use client';
import { useState } from 'react';
import { Heart, MessageCircle, Share2, Plus, Bookmark, MoreHorizontal, Search, Image as ImageIcon } from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';

const categories = ['All', 'General', 'Buy/Sell', 'Questions', 'Recommendations', 'Activities', 'Lost & Found'];

const categoryColors: Record<string, string> = {
  'General': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Buy/Sell': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'Questions': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'Recommendations': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Activities': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  'Lost & Found': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
};

const initialPosts = [
  { id: 1, author: 'Rajesh Kumar', flat: 'A-301', avatar: 'RK', category: 'General', time: new Date(Date.now() - 2*3600000), title: 'Stray Dogs Near Tower C – Please Be Careful', body: 'Hi neighbors, there are 3-4 stray dogs near Tower C gate since last week. Please be careful especially during early morning and evenings. Requested admin to take action. Kids and elders please be extra careful.', likes: 24, comments: [
    { id: 1, author: 'Priya Sharma', flat: 'B-201', avatar: 'PS', text: 'Yes I noticed them too! Very aggressive. Hope admin takes action soon.', time: new Date(Date.now() - 1*3600000), likes: 8 },
    { id: 2, author: 'Admin Office', flat: 'Office', avatar: 'AD', text: 'Thank you for reporting. We have contacted GVMC Animal Welfare. They will visit within 2 days.', time: new Date(Date.now() - 30*60000), likes: 15 },
  ], saved: false, pinned: true },
  { id: 2, author: 'Priya Sharma', flat: 'B-201', avatar: 'PS', category: 'Buy/Sell', time: new Date(Date.now() - 6*3600000), title: 'SELLING: Godrej Double Door Fridge – ₹18,000', body: 'Selling my 2-year-old Godrej 310L double door refrigerator in excellent condition. No issues, fully functional, frost-free. Reason: upgrading. Includes original bill & warranty. Located Tower B. Price negotiable.', likes: 5, comments: [
    { id: 1, author: 'Venkat Rao', flat: 'C-405', avatar: 'VR', text: 'Is this still available? What brand is the compressor?', time: new Date(Date.now() - 4*3600000), likes: 0 },
    { id: 2, author: 'Priya Sharma', flat: 'B-201', avatar: 'PS', text: 'Yes still available! LG compressor with 10-year warranty.', time: new Date(Date.now() - 3*3600000), likes: 2 },
  ], saved: false, pinned: false },
  { id: 3, author: 'Venkat Rao', flat: 'C-405', avatar: 'VR', category: 'Questions', time: new Date(Date.now() - 24*3600000), title: 'Reliable AC Mechanic in Madhurawada?', body: 'My Hitachi Split AC is not cooling. Looking for a trustworthy mechanic near Madhurawada or VUDA Colony. Please share contact if you know one. Would also like to know typical service charge rates.', likes: 12, comments: [
    { id: 1, author: 'Anita Devi', flat: 'A-102', avatar: 'AD', text: 'Try Sai Refrigeration near Madhurawada junction. Very reliable! 9876512345', time: new Date(Date.now() - 20*3600000), likes: 6 },
    { id: 2, author: 'Sridhar Babu', flat: 'B-304', avatar: 'SB', text: 'SK Cool Point is also good. They charged me ₹500 for gas refill + service.', time: new Date(Date.now() - 18*3600000), likes: 4 },
  ], saved: true, pinned: false },
  { id: 4, author: 'Anita Devi', flat: 'A-102', avatar: 'AD', category: 'Activities', time: new Date(Date.now() - 2*86400000), title: "Who's Interested in a Weekly Antakshari Evening?", body: "Thinking of organizing a fun Antakshari / cultural evening every Friday from 7PM in the community hall. Would love 15-20 participants! Comment below if interested and I'll coordinate with admin for hall booking.", likes: 31, comments: [
    { id: 1, author: 'Rajesh Kumar', flat: 'A-301', avatar: 'RK', text: 'Great idea! Count me in. My whole family will join!', time: new Date(Date.now() - 1.8*86400000), likes: 5 },
    { id: 2, author: 'Priya Sharma', flat: 'B-201', avatar: 'PS', text: '4 people from B tower interested!', time: new Date(Date.now() - 1.5*86400000), likes: 3 },
  ], saved: false, pinned: false },
  { id: 5, author: 'Sridhar Babu', flat: 'B-304', avatar: 'SB', category: 'Recommendations', time: new Date(Date.now() - 3*86400000), title: 'Best Tiffin Service Near AFT – My Honest Review', body: 'After trying 3 services over 2 months, highly recommend Sri Lakshmi Tiffins near Madhurawada junction. Hygienic, authentic Andhra food, always on time before 8AM. Monthly package ₹1,800 for breakfast + lunch. Call 9876543210.', likes: 45, comments: [
    { id: 1, author: 'Anita Devi', flat: 'A-102', avatar: 'AD', text: "We've been using them 3 months! Completely agree, very reliable.", time: new Date(Date.now() - 2.5*86400000), likes: 8 },
  ], saved: false, pinned: false },
  { id: 6, author: 'Meena Devi', flat: 'A-204', avatar: 'MD', category: 'Lost & Found', time: new Date(Date.now() - 4*86400000), title: 'FOUND: Black Umbrella Near Tower A Lift', body: 'Found a black umbrella near Tower A lift lobby on ground floor. If it belongs to you, please contact flat A-204 or portal messaging. Describe the umbrella to claim it. Will handover to security if not claimed in a week.', likes: 3, comments: [], saved: false, pinned: false },
];

export default function ForumPage() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<number, boolean>>({ 3: true });
  const [showNew, setShowNew] = useState(false);
  const [posts, setPosts] = useState(initialPosts);
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const [newComment, setNewComment] = useState<Record<number, string>>({});
  const [newPost, setNewPost] = useState({ title: '', body: '', category: 'General' });

  const filtered = posts.filter(p =>
    (filter === 'All' || p.category === filter) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) ||
     p.body.toLowerCase().includes(search.toLowerCase()))
  );

  const submitComment = (postId: number) => {
    const text = (newComment[postId] || '').trim();
    if (!text) return;
    setPosts(prev => prev.map(p =>
      p.id === postId ? {
        ...p,
        comments: [...p.comments, { id: Date.now(), author: 'Rajesh Kumar', flat: 'A-301', avatar: 'RK', text, time: new Date(), likes: 0 }]
      } : p
    ));
    setNewComment(prev => ({ ...prev, [postId]: '' }));
  };

  const submitPost = () => {
    if (!newPost.title.trim() || !newPost.body.trim()) return;
    const p = { id: Date.now(), author: 'Rajesh Kumar', flat: 'A-301', avatar: 'RK', category: newPost.category, time: new Date(), title: newPost.title, body: newPost.body, likes: 0, comments: [], saved: false, pinned: false };
    setPosts(prev => [p, ...prev]);
    setNewPost({ title: '', body: '', category: 'General' });
    setShowNew(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)]">
      <div className="bg-royal-gradient px-6 py-7">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Community Forum</h1>
              <p className="text-royal-200 text-sm mt-1">Connect, discuss and collaborate</p>
            </div>
            <button onClick={() => setShowNew(!showNew)} className="btn-gold text-sm py-2 flex items-center gap-2">
              <Plus className="w-4 h-4" /> New Post
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
              placeholder="Search discussions…" />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Composer */}
        {showNew && (
          <div className="card p-5 mb-5 border-2 border-royal-300 dark:border-royal-700">
            <h3 className="font-semibold text-[var(--text-primary)] mb-3">Create a Post</h3>
            <div className="space-y-3">
              <select className="input-field" value={newPost.category} onChange={e => setNewPost(p => ({ ...p, category: e.target.value }))}>
                {['General','Buy/Sell','Questions','Recommendations','Activities','Lost & Found'].map(c => <option key={c}>{c}</option>)}
              </select>
              <input className="input-field" placeholder="Post title (be specific and clear)" value={newPost.title} onChange={e => setNewPost(p => ({ ...p, title: e.target.value }))} />
              <textarea className="input-field" rows={4} placeholder="Share your thoughts, details, or questions with the community…" value={newPost.body} onChange={e => setNewPost(p => ({ ...p, body: e.target.value }))} />
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-royal-800 transition-colors">
                  <ImageIcon className="w-5 h-5" />
                </button>
                <div className="flex-1" />
                <button onClick={() => setShowNew(false)} className="btn-ghost text-sm px-4 py-2">Cancel</button>
                <button onClick={submitPost} className="btn-primary text-sm py-2 px-4">Publish</button>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex gap-2 mb-5 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={cn('px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border',
                filter === cat
                  ? 'bg-royal-800 text-white border-royal-800'
                  : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)] hover:border-royal-300'
              )}>{cat}</button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {filtered.map(post => (
            <div key={post.id} className="card overflow-hidden">
              <div className="p-5">
                <div className="flex gap-3 mb-3">
                  <div className="w-10 h-10 bg-royal-gradient rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {post.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-[var(--text-primary)]">{post.author}</span>
                      <span className="text-xs text-[var(--text-muted)] bg-[var(--bg-secondary)] px-2 py-0.5 rounded-full">{post.flat}</span>
                      <span className="text-xs text-[var(--text-muted)]">· {timeAgo(post.time)}</span>
                      <span className={cn('badge text-xs', categoryColors[post.category] || 'badge-royal')}>{post.category}</span>
                      {post.pinned && <span className="text-xs text-gold-600 font-semibold">📌 Pinned</span>}
                    </div>
                  </div>
                  <button className="p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-muted)] transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-semibold text-[var(--text-primary)] mb-2">{post.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{post.body}</p>

                <div className="flex items-center gap-1 mt-4 pt-3 border-t border-[var(--border)]">
                  <button onClick={() => setLiked(p => ({ ...p, [post.id]: !p[post.id] }))}
                    className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all',
                      liked[post.id] ? 'text-red-500 bg-red-50 dark:bg-red-950/30' : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)]'
                    )}>
                    <Heart className={cn('w-4 h-4', liked[post.id] && 'fill-red-500')} />
                    {post.likes + (liked[post.id] ? 1 : 0)}
                  </button>
                  <button onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] transition-all">
                    <MessageCircle className="w-4 h-4" />
                    {post.comments.length} {post.comments.length === 1 ? 'Reply' : 'Replies'}
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] transition-all">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                  <div className="flex-1" />
                  <button onClick={() => setSavedPosts(p => ({ ...p, [post.id]: !p[post.id] }))}
                    className={cn('p-1.5 rounded-lg transition-all',
                      savedPosts[post.id] ? 'text-gold-500 bg-gold-50 dark:bg-gold-950/30' : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)]'
                    )}>
                    <Bookmark className={cn('w-4 h-4', savedPosts[post.id] && 'fill-gold-500')} />
                  </button>
                </div>
              </div>

              {/* Comments */}
              {expandedPost === post.id && (
                <div className="border-t border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4 space-y-3">
                  {post.comments.map(c => (
                    <div key={c.id} className="flex gap-3">
                      <div className="w-8 h-8 bg-royal-gradient rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{c.avatar}</div>
                      <div className="flex-1">
                        <div className="bg-[var(--bg-card)] rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-[var(--text-primary)]">{c.author}</span>
                            <span className="text-xs text-[var(--text-muted)]">{c.flat} · {timeAgo(c.time)}</span>
                          </div>
                          <p className="text-sm text-[var(--text-secondary)]">{c.text}</p>
                        </div>
                        <button className="flex items-center gap-1 mt-1 text-xs px-2 py-1 rounded-lg text-[var(--text-muted)] hover:text-red-500 transition-colors">
                          <Heart className="w-3 h-3" /> {c.likes > 0 ? c.likes : 'Like'}
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2 pt-2">
                    <div className="w-8 h-8 bg-royal-gradient rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">RK</div>
                    <div className="flex-1 flex gap-2">
                      <input value={newComment[post.id] || ''}
                        onChange={e => setNewComment(p => ({ ...p, [post.id]: e.target.value }))}
                        onKeyDown={e => e.key === 'Enter' && submitComment(post.id)}
                        className="input-field flex-1 py-2 text-sm" placeholder="Write a reply…" />
                      <button onClick={() => submitComment(post.id)} className="btn-primary text-sm py-2 px-3">Post</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
