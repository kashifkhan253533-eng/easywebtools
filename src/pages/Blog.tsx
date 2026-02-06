import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, Hash, Calendar, Clock, User } from 'lucide-react';
import { BLOG_CATEGORIES, BlogPost } from '@/lib/index';
import { SAMPLE_BLOG_POSTS } from '@/data/index';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { BlogCard } from '@/components/BlogCard';
import { IMAGES } from '@/assets/images';

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    return SAMPLE_BLOG_POSTS.filter((post) => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Expert Insights & Tool Guides | Blog"
        description="Explore in-depth articles on productivity, web development, cybersecurity, and financial planning. Stay updated with the latest trends in 2026."
        keywords="blog, productivity tips, coding tutorials, security guides, financial advice, 2026 trends"
      />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.BLOG_HERO_7} 
            alt="Blog background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-foreground">
                Insights for the <span className="text-primary">Modern Web</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                In-depth guides, expert analysis, and productivity hacks to help you navigate the digital landscape in 2026.
              </p>
            </motion.div>

            {/* Search Bar */}
            <div className="relative max-w-xl group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-2xl shadow-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-foreground"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar - Categories & Ads */}
          <aside className="w-full lg:w-80 space-y-8">
            {/* Categories */}
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Hash className="w-5 h-5 text-primary" /> Categories
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                <button
                  onClick={() => handleCategoryClick('All')}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                    selectedCategory === 'All' 
                      ? 'bg-primary text-primary-foreground shadow-md' 
                      : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                  }`}
                >
                  All Posts
                </button>
                {BLOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                      selectedCategory === cat 
                        ? 'bg-primary text-primary-foreground shadow-md' 
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sticky Sidebar Ad */}
            <div className="sticky top-24">
              <AdPlaceholder size="rectangle" className="mb-8" />
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <h4 className="font-semibold text-primary mb-2">Stay Updated</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest tool updates and blog posts delivered to your inbox.
                </p>
                <input 
                  type="email" 
                  placeholder="Email address"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm mb-3"
                />
                <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </aside>

          {/* Post Grid Area */}
          <div className="flex-1">
            <AdPlaceholder size="leaderboard" className="mb-12" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode='popLayout'>
                {paginatedPosts.length > 0 ? (
                  paginatedPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <BlogCard post={post} />
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                      <Search className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No posts found</h3>
                    <p className="text-muted-foreground">Try adjusting your search or category filters.</p>
                    <button 
                      onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                      className="mt-6 text-primary font-medium hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                      currentPage === page 
                        ? 'bg-primary text-primary-foreground shadow-md' 
                        : 'hover:bg-muted border border-border text-muted-foreground'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
            
            <div className="mt-12">
              <AdPlaceholder size="banner" />
            </div>
          </div>
        </div>
      </main>

      {/* CTA Footer Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to optimize your workflow?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our suite of professional tools designed to help you write, build, and calculate with precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg hover:opacity-90 transition-all">
              Browse Tools
            </button>
            <button className="px-8 py-3 bg-card border border-border rounded-xl font-semibold hover:bg-muted transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
