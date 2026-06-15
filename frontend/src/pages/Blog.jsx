import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { translations } from '../store/translations';
import { Search, ArrowRight, BookOpen } from 'lucide-react';

export default function Blog() {
  const language = useStore((state) => state.language);
  const navigateTo = useStore((state) => state.navigateTo);
  const t = translations[language];

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(e => console.error(e));
  }, []);

  const categories = ['All', 'AC Maintenance', 'Troubleshooting', 'Energy Saving', 'General Tips'];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-12 space-y-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block font-inter">Home &gt; Blog</span>
        <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-dark-blue tracking-tight">
          Appliance Care Tips & Expert Advice
        </h1>
        <div className="h-1.5 w-24 bg-primary-green mx-auto rounded-full"></div>
        <p className="text-sm text-dark-blue/70 max-w-2xl mx-auto leading-relaxed">
          Read guides from our technicians in Malappuram to maintain cooling, avoid major breakdowns, and save electricity.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content (Articles Grid) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Categories Tab and Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-gray-50 p-4 rounded-2xl border border-light-gray">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
                    activeCategory === cat 
                      ? 'bg-primary-green text-white' 
                      : 'bg-white border border-light-gray text-dark-blue hover:border-primary-green'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-light-gray rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-primary-green bg-white text-dark-blue"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 text-gray-400 font-semibold">
              No articles match your filters. Try search keywords.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredPosts.map((post) => (
                <div key={post._id || post.id} className="bg-white rounded-2xl border border-light-gray shadow-xs overflow-hidden flex flex-col justify-between hover:border-primary-green transition-all duration-300">
                  <div>
                    <div className="h-44 bg-gradient-to-br from-light-green/20 to-primary-green/20 relative flex items-center justify-center">
                      <span className="bg-white/80 backdrop-blur-xs text-primary-green font-bold text-xs px-3.5 py-1.5 rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6 space-y-3">
                      <span className="text-[10px] font-semibold text-gray-400 block">{post.publishDate} • {post.readingTime}</span>
                      <h3 className="font-poppins font-bold text-base text-dark-blue hover:text-primary-green transition-colors leading-tight">
                        <button onClick={() => navigateTo(`/blog/${post.slug}`)} className="text-left cursor-pointer">{post.title}</button>
                      </h3>
                      <p className="text-xs text-dark-blue/70 leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="p-6 border-t border-gray-100 flex items-center justify-between">
                    <button onClick={() => navigateTo(`/blog/${post.slug}`)} className="text-xs font-bold text-primary-green hover:underline flex items-center gap-1 cursor-pointer">
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-[10px] text-gray-400 font-medium">💬 {post.comments?.length || 0} Comments</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar (Featured / Newsletter) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Newsletter Panel */}
          <div className="bg-[#2C3E50] text-white p-6 rounded-2xl space-y-4">
            <div className="w-10 h-10 bg-primary-green/20 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-light-green" />
            </div>
            <h4 className="font-poppins font-bold text-base">Subscribe for AC & Fridge Maintenance Reminders</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Get monthly diagnostic tips directly in your inbox. No spam, unsubscribe anytime.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="w-full border border-gray-700 bg-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary-green"
              />
              <button type="submit" className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
