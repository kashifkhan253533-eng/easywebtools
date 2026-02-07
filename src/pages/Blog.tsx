import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Hash } from 'lucide-react';
import { BLOG_CATEGORIES } from '@/lib/index';
import { SAMPLE_BLOG_POSTS } from '@/data/index';
import { SEOHead } from '@/components/SEOHead';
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
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Expert Insights, Design Tips & Tool Guides"
        description="Explore in-depth articles covering UI/UX design tips, web development tutorials, productivity strategies, and modern digital tools."
        keywords="design tips, ui ux design, web development blog, tutorials"
      />

      {/* Hero */}
      <section className="relative py-20 border-b border-border overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.BLOG_HERO_7}
            alt="Blog background"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Insights for the <span className="text-primary">Modern Web</span>
          </motion.h1>

          <p className="text-xl text-muted-foreground mb-8">
            Practical design tips, development guides, and expert insights
            focused on real-world implementation.
          </p>

          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border"
            />
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar */}
          <aside className="w-full lg:w-80">
            <div className="bg-card p-6 rounded-2xl border border-border">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Hash className="w-5 h-5 text-primary" /> Categories
              </h3>

              <div className="flex flex-wrap lg:flex-col gap-2">
                <button
                  onClick={() => handleCategoryClick('All')}
                  className={`px-4 py-2 rounded-xl text-sm ${
                    selectedCategory === 'All'
                      ? 'bg-primary text-white'
                      : 'bg-muted'
                  }`}
                >
                  All Articles
                </button>

                {BLOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-4 py-2 rounded-xl text-sm ${
                      selectedCategory === cat
                        ? 'bg-primary text-white'
                        : 'bg-muted'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1">

            {/* Design Tips – Article Style Section */}
            {selectedCategory === 'Design Tips' && (
              <article className="mb-12 bg-pink-500/5 border border-pink-500/20 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-pink-600 mb-4">
                  🎨 Design Tips & UI/UX Best Practices
                </h2>

                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  This section focuses on practical design knowledge used in
                  modern digital products. Articles emphasize clarity, usability,
                  and consistency to help create interfaces that feel intuitive
                  and professional.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  Topics cover layout systems, spacing rules, typography balance,
                  color contrast, responsive behavior, and accessibility-driven
                  design decisions commonly applied in high-quality web
                  applications.
                </p>

                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>UI layout structure and spacing principles</li>
                  <li>Typography hierarchy and readability techniques</li>
                  <li>Color contrast and visual balance</li>
                  <li>Mobile-first and responsive design strategies</li>
                  <li>User experience patterns for clarity and navigation</li>
                </ul>
              </article>
            )}

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence>
                {paginatedPosts.length > 0 ? (
                  paginatedPosts.map((post) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <BlogCard post={post} />
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-16">
                    <h3 className="text-xl font-semibold mb-2">
                      No matching articles found
                    </h3>
                    <p className="text-muted-foreground">
                      Try adjusting the search terms or selecting a different
                      category to explore available content.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg ${
                        currentPage === page
                          ? 'bg-primary text-white'
                          : 'border'
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
