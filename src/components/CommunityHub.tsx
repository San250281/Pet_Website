import React, { useState } from 'react';
import { MOCK_COMMUNITY_POSTS } from '../data/mockData';
import { CommunityPost } from '../types';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  PlusCircle, 
  Sparkles, 
  Send, 
  TrendingUp, 
  Tag,
  CheckCircle2,
  X
} from 'lucide-react';

export const CommunityHub: React.FC = () => {
  const [posts, setPosts] = useState<CommunityPost[]>(MOCK_COMMUNITY_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [newPostModalOpen, setNewPostModalOpen] = useState(false);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  // New post fields
  const [postContent, setPostContent] = useState('');
  const [postCategory, setPostCategory] = useState<'Pet Care Tips' | 'Adoptions' | 'Health & Q&A' | 'Meetups'>('Health & Q&A');

  const handleLikeToggle = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = !p.isLiked;
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          commentsList: [
            ...p.commentsList,
            {
              id: 'c_' + Date.now(),
              author: 'You & Fur-Baby',
              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
              text: commentInput,
              timeAgo: 'Just now'
            }
          ]
        };
      }
      return p;
    }));
    setCommentInput('');
  };

  const handleCreateNewPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    const newObj: CommunityPost = {
      id: 'post_' + Date.now(),
      authorName: 'Aarav & Bruno',
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      authorPet: 'Labrador (2 yrs)',
      timeAgo: 'Just now',
      content: postContent,
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600',
      likes: 1,
      commentsCount: 0,
      shares: 0,
      category: postCategory,
      isLiked: true,
      commentsList: []
    };

    setPosts([newObj, ...posts]);
    setPostContent('');
    setNewPostModalOpen(false);
  };

  const categories = ['All', 'Pet Care Tips', 'Health & Q&A', 'Meetups', 'Adoptions'];

  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  return (
    <section id="community" className="py-20 bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 dark:bg-rose-950/40 text-rose-500 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> 100,000+ Active Pet Parents
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white font-heading">
              Petlynk Community Feed
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Share adorable pet moments, organize weekend playdates, and get verified vet answers.
            </p>
          </div>

          <button
            onClick={() => setNewPostModalOpen(true)}
            className="bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-lg shadow-[#FF6B35]/20 flex items-center gap-2 cursor-pointer transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Community Post</span>
          </button>
        </div>

        {/* Categories Bar & Trending Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Feed Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                    selectedCategory === c
                      ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                      : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Instagram-style Cards */}
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="bg-[#FAFAFA] dark:bg-gray-900 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800 shadow-xs hover:shadow-xl transition-all"
              >
                {/* Author Info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                        {post.authorName}
                        <span className="text-[10px] text-[#3BB273] font-semibold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                          {post.authorPet}
                        </span>
                      </h4>
                      <p className="text-[10px] text-gray-400">{post.timeAgo}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                    {post.category}
                  </span>
                </div>

                {/* Post Content */}
                <p className="text-xs sm:text-sm text-gray-800 dark:text-gray-200 leading-relaxed mb-4">
                  {post.content}
                </p>

                {/* Optional Image */}
                {post.image && (
                  <div className="rounded-2xl overflow-hidden mb-4 border border-gray-100 dark:border-gray-800 max-h-96">
                    <img src={post.image} alt="Community upload" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Interaction Bar */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200/60 dark:border-gray-800 text-xs">
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => handleLikeToggle(post.id)}
                      className={`flex items-center gap-1.5 font-bold transition-colors cursor-pointer ${
                        post.isLiked ? 'text-rose-500' : 'text-gray-500 hover:text-rose-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500' : ''}`} />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      onClick={() => setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)}
                      className="flex items-center gap-1.5 font-bold text-gray-500 hover:text-[#FF6B35] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.commentsCount}</span>
                    </button>

                    <button
                      onClick={() => alert('Post link copied to clipboard!')}
                      className="flex items-center gap-1.5 font-bold text-gray-500 hover:text-[#6C63FF] transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>

                  <button className="text-gray-400 hover:text-gray-700 cursor-pointer">
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                {/* Expandable Comments Drawer */}
                {activeCommentPostId === post.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 space-y-3">
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {post.commentsList.map((c) => (
                        <div key={c.id} className="flex items-start gap-2 text-xs bg-white dark:bg-gray-800 p-2.5 rounded-xl">
                          <img src={c.avatar} alt={c.author} className="w-6 h-6 rounded-full object-cover mt-0.5 shrink-0" />
                          <div>
                            <div className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                              <span>{c.author}</span>
                              <span className="text-[9px] text-gray-400">{c.timeAgo}</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 mt-0.5">{c.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        placeholder="Write a comment..."
                        className="flex-1 px-3 py-2 text-xs border rounded-xl bg-white dark:bg-gray-800 focus:outline-hidden"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="bg-[#FF6B35] text-white p-2 rounded-xl cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

              </div>
            ))}
          </div>

          {/* Trending Topics Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FAFAFA] dark:bg-gray-900 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white">
                <TrendingUp className="w-4 h-4 text-[#FF6B35]" />
                <span>Trending Pet Discussions</span>
              </div>

              <div className="space-y-3">
                {[
                  { tag: '#CubbonParkMeetup', count: '1.4k posts', topic: 'Weekend Bengaluru Dog Walks' },
                  { tag: '#SummerGroomingTips', count: '890 posts', topic: 'Anti-Tick Bath Recommendations' },
                  { tag: '#AdoptDontShopIndia', count: '3.2k posts', topic: 'Indie Puppy Rescue Drives' },
                  { tag: '#VetConsultationQnA', count: '650 posts', topic: 'Diet & Hip Health Advice' },
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60">
                    <div className="text-xs font-bold text-[#FF6B35]">{item.tag}</div>
                    <div className="text-xs font-semibold text-gray-800 dark:text-gray-200 mt-0.5">{item.topic}</div>
                    <div className="text-[10px] text-gray-400 mt-1">{item.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Create New Post Modal */}
      {newPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-lg w-full p-6 relative shadow-2xl border border-gray-100 dark:border-gray-800">
            <button
              onClick={() => setNewPostModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-4">
              Share With Petlynk Community
            </h3>

            <form onSubmit={handleCreateNewPost} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">Category</label>
                <select
                  value={postCategory}
                  onChange={(e) => setPostCategory(e.target.value as any)}
                  className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-gray-800"
                >
                  <option value="Health & Q&A">Health & Q&A</option>
                  <option value="Pet Care Tips">Pet Care Tips</option>
                  <option value="Meetups">Meetups</option>
                  <option value="Adoptions">Adoptions</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">Your Post Message</label>
                <textarea
                  rows={4}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="Ask a question or share a happy pet moment..."
                  className="w-full p-3 text-xs border rounded-xl bg-gray-50 dark:bg-gray-800 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold py-3.5 rounded-2xl shadow-md cursor-pointer"
              >
                Publish Community Post
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
