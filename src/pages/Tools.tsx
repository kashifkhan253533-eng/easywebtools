import React, { useState, useMemo } from 'react';
import { Search, Filter, X, LayoutGrid } from 'lucide-react';
import { TOOLS_DATA, Tool } from '@/lib/index';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { ToolCard } from '@/components/ToolCard';
import { motion, AnimatePresence } from 'framer-motion';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

const CATEGORIES = ['All', 'Text', 'Security', 'Image', 'Health', 'Finance'] as const;
type Category = typeof CATEGORIES[number];

export default function Tools() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter((tool) => {
      const matchesSearch = 
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <SEOHead 
        title="All Tools - Free Online Utility Tools | 2026 Productivity Hub"
        description="Explore our suite of free, fast, and secure online tools. From Word Counters to BMI Calculators and Image Converters, find everything you need in one place."
        keywords="online tools, word counter, password generator, image to webp, bmi calculator, loan calculator, free utilities"
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-white border-b border-border py-16 md:py-24">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Utility <span className="text-primary">Tools</span> for Every Task
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              A collection of high-performance, privacy-focused tools designed to help you work smarter and live healthier. No sign-ups required, 100% free.
            </p>
          </motion.div>
        </div>
        
        {/* Decorative Background Element */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      </section>

      {/* Controls Section */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                type="text"
                placeholder="Search for a tool..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full md:w-auto scrollbar-hide">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0 hidden md:block" />
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${ 
                    selectedCategory === cat 
                      ? 'bg-primary text-white border-primary shadow-md' 
                      : 'bg-white text-muted-foreground border-border hover:border-primary/50 hover:bg-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        {/* Top Ad Unit */}
        <div className="mb-12 flex justify-center">
          <AdPlaceholder size="leaderboard" className="max-w-full" />
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredTools.map((tool) => (
                <motion.div
                  key={tool.id}
                  variants={staggerItem}
                  layout
                  transition={springPresets.gentle}
                >
                  <ToolCard tool={tool} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <LayoutGrid className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">No tools found</h3>
            <p className="text-muted-foreground max-w-md">
              We couldn't find any tools matching "{searchTerm}" in the {selectedCategory} category. Try adjusting your search or filters.
            </p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="mt-8 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Clear all filters
            </button>
          </motion.div>
        )}

        {/* Bottom Ad Unit & Content Support */}
        <div className="mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Why Use Our Online Tools?</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  In 2026, the demand for fast, client-side processing has never been higher. Our tools are built using the latest web technologies to ensure that your data stays on your device. Whether you are optimizing images for SEO, calculating complex loan interest, or managing your personal health metrics, we provide a streamlined experience without the bloat of traditional software.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Each tool is meticulously tested for accuracy and performance. We prioritize accessibility and mobile-first design, ensuring that you can get your tasks done whether you're at your desk or on the go. Our suite is constantly expanding, so check back often for new additions to your digital toolkit.
                </p>
              </div>
            </div>
            
            <div className="bg-accent/50 p-6 rounded-2xl border border-border sticky top-32">
              <h4 className="font-semibold mb-4 text-center text-sm uppercase tracking-wider text-muted-foreground">Sponsored</h4>
              <div className="flex justify-center">
                <AdPlaceholder size="rectangle" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Footer Ad Placeholder for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-center bg-white border-t border-border py-2">
        <AdPlaceholder size="mobile" />
      </div>
    </div>
  );
}
