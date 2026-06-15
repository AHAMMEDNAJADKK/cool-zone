import { useState, useEffect } from 'react';
import { useStore } from '../store/store';
import { translations } from '../store/translations';
import { ArrowLeft, User, Calendar, MessageCircle, Send } from 'lucide-react';

export default function BlogDetail({ slug }) {
  const language = useStore((state) => state.language);
  const navigateTo = useStore((state) => state.navigateTo);
  const t = translations[language];

  const [post, setPost] = useState(null);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetch(`/api/blog/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then(data => setPost(data))
      .catch(e => {
        console.error(e);
        setErrorMsg('Failed to load article');
      });
  }, [slug]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentName || !commentText) return;
    setIsSubmitting(true);
    
    try {
      const res = await fetch(`/api/blog/${slug}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: commentName, text: commentText })
      });
      
      const updatedPost = await res.json();
      if (res.ok) {
        setPost(updatedPost);
        setCommentName('');
        setCommentText('');
      } else {
        alert(updatedPost.error || 'Failed to submit comment');
      }
    } catch (err) {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (errorMsg) {
    return (
      <div className="py-24 text-center space-y-4">
        <p className="text-red-500 font-bold">{errorMsg}</p>
        <button onClick={() => navigateTo('/blog')} className="text-primary-green hover:underline">Go back to Blog list</button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-24 text-center font-semibold text-gray-400">
        Loading article details...
      </div>
    );
  }

  return (
    <div className="py-12 bg-white max-w-4xl mx-auto px-4">
      {/* Back Button */}
      <button 
        onClick={() => navigateTo('/blog')}
        className="flex items-center gap-1.5 text-xs font-semibold text-dark-blue/60 hover:text-primary-green transition-colors mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4.5 h-4.5" />
        <span>Back to Articles</span>
      </button>

      {/* Article Header */}
      <header className="space-y-4 mb-8">
        <span className="bg-light-green/20 text-primary-green font-bold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
          {post.category}
        </span>
        <h1 className="font-poppins font-extrabold text-2xl sm:text-3xl text-dark-blue leading-tight">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 border-y border-light-gray py-3">
          <span className="flex items-center gap-1.5 font-semibold">
            <User className="w-4 h-4 text-primary-green" />
            <span>By {post.author}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary-green" />
            <span>Published: {post.publishDate}</span>
          </span>
          <span>• {post.readingTime}</span>
        </div>
      </header>

      {/* Article Content */}
      <article className="prose max-w-none text-sm text-dark-blue/80 leading-relaxed space-y-6 mb-12 whitespace-pre-line border-b border-light-gray pb-12">
        {post.content}
      </article>

      {/* Inline Booking CTA Callout */}
      <div className="bg-gray-50 border border-light-gray rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 text-center sm:text-left">
        <div>
          <h4 className="font-poppins font-bold text-base text-dark-blue mb-1">Experiencing Appliance Issues?</h4>
          <p className="text-xs text-dark-blue/70">Let our certified professionals check it out. Same-day service available.</p>
        </div>
        <button onClick={() => navigateTo('/book')} className="bg-primary-green hover:bg-primary-green/90 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md cursor-pointer shrink-0">
          Book Service Now
        </button>
      </div>

      {/* Comments Area */}
      <section className="space-y-8">
        <h3 className="font-poppins font-bold text-lg text-dark-blue flex items-center gap-2">
          <MessageCircle className="w-5.5 h-5.5 text-primary-green" />
          <span>Comments ({post.comments?.length || 0})</span>
        </h3>

        {/* Comment Thread List */}
        <div className="space-y-4">
          {(!post.comments || post.comments.length === 0) ? (
            <p className="text-xs text-gray-400 italic">No comments yet. Be the first to share your thoughts!</p>
          ) : (
            post.comments.map((comm) => (
              <div key={comm._id || comm.id} className="bg-gray-50/50 p-4 rounded-xl border border-light-gray space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-dark-blue">{comm.name}</span>
                  <span className="text-gray-400">{new Date(comm.date).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-dark-blue/85">{comm.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Write Comment Form */}
        <form onSubmit={handleCommentSubmit} className="bg-white p-5 rounded-2xl border border-light-gray space-y-4 shadow-sm">
          <h4 className="font-poppins font-bold text-sm text-dark-blue">Leave a Reply</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-dark-blue/70 mb-1">Your Name*</label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                className="w-full border border-light-gray rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-dark-blue/70 mb-1">Comment Message*</label>
            <textarea
              rows={3}
              required
              placeholder="Write your comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full border border-light-gray rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary-green text-dark-blue bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary-green hover:bg-primary-green/90 text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Posting...' : 'Post Comment'}</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </section>
    </div>
  );
}
