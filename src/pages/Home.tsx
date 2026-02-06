import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Wrench, BookOpen, Info, CheckCircle2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { ROUTE_PATHS } from '@/lib/index';
import { FEATURED_TOOLS, SAMPLE_BLOG_POSTS, TESTIMONIALS } from '@/data/index';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { ToolCard } from '@/components/ToolCard';
import { BlogCard } from '@/components/BlogCard';
import { IMAGES } from '@/assets/images';

const springPresets = {
  gentle: { stiffness: 300, damping: 35 },
  smooth: { stiffness: 200, damping: 40 },
};

const Home: React.FC = () => {
  // Get latest 3 blog posts
  const latestPosts = SAMPLE_BLOG_POSTS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <SEOHead 
        title="UtilityHub | Free Online Tools & Professional Insights"
        description="Access a suite of professional-grade online tools including word counters, password generators, and financial calculators. Stay informed with our expert blog."
      />

      {/* Hero Section */}
      <section id="hero" className="relative py-20 lg:py-32 overflow-hidden bg-background">
        <div className="hero-background absolute inset-0 z-0 opacity-20">
          <img 
            src={IMAGES.HERO_TOOLS_1} 
            alt="Modern Workspace"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={springPresets.smooth}
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-6">
                Version 2.0 • 2026 Edition
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
                Professional Tools for <br />
                <span className="text-primary">Smarter Workflows.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                Free, fast, and privacy-focused online utilities designed for developers, writers, and professionals. No registration required.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#tools"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                >
                  Explore Tools
                  <Wrench className="ml-2 w-5 h-5" />
                </a>
                <NavLink 
                  to={ROUTE_PATHS.BLOG}
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-border bg-card text-foreground font-semibold hover:bg-accent transition-all"
                >
                  Read Blog
                  <ArrowRight className="ml-2 w-5 h-5" />
                </NavLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ad Space Top */}
      <div className="container mx-auto px-4 py-8">
        <AdPlaceholder size="leaderboard" className="mx-auto" />
      </div>

      {/* Tools Section */}
      <section id="tools" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <Wrench className="text-primary" />
                Featured Utilities
              </h2>
              <p className="text-muted-foreground">
                Our most popular tools optimized for accuracy and speed. All processing happens locally in your browser for maximum privacy.
              </p>
            </div>
            <NavLink 
              to={ROUTE_PATHS.TOOLS} 
              className="text-primary font-medium hover:underline inline-flex items-center"
            >
              View all tools <ArrowRight className="ml-1 w-4 h-4" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_TOOLS.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, ...springPresets.gentle }}
              >
                <ToolCard tool={tool} featured />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Space Middle */}
      <div className="container mx-auto px-4 py-12">
        <AdPlaceholder size="banner" className="mx-auto" />
      </div>

      {/* Blog Section */}
      <section id="blog" className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="text-primary" />
                Latest Insights
              </h2>
              <p className="text-muted-foreground">
                Stay ahead with expert articles on cybersecurity, productivity, and web optimization for the year 2026.
              </p>
            </div>
            <NavLink 
              to={ROUTE_PATHS.BLOG} 
              className="text-primary font-medium hover:underline inline-flex items-center"
            >
              Visit the blog <ArrowRight className="ml-1 w-4 h-4" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, ...springPresets.gentle }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
          <img src={IMAGES.DESIGN_BG_1} alt="Background Pattern" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <Info className="text-primary" />
                Why Choose UtilityHub?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Since 2024, we've been dedicated to providing high-quality, free-to-use digital utilities. In 2026, we remain committed to our core values of speed, privacy, and utility.
              </p>
              <ul className="space-y-4">
                {[
                  "No server-side data storage - your data stays yours.",
                  "Blazing fast performance with modern WebAssembly optimizations.",
                  "Clean, ad-friendly layout focused on user experience.",
                  "Regularly updated tools compliant with 2026 security standards."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <NavLink 
                  to={ROUTE_PATHS.ABOUT}
                  className="inline-flex items-center text-primary font-semibold hover:underline"
                >
                  Learn more about our mission <ArrowRight className="ml-2 w-4 h-4" />
                </NavLink>
              </div>
            </div>

            <div className="bg-secondary/20 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-6">Trusted by Professionals</h3>
              <div className="space-y-6">
                {TESTIMONIALS.map((testimonial) => (
                  <div key={testimonial.id} className="flex gap-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      className="w-12 h-12 rounded-full border-2 border-primary/20 bg-background"
                    />
                    <div>
                      <p className="italic text-muted-foreground mb-2">"{testimonial.text}"</p>
                      <div className="text-sm">
                        <span className="font-bold">{testimonial.name}</span>
                        <span className="text-muted-foreground"> • {testimonial.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Space Bottom */}
      <div className="container mx-auto px-4 py-12">
        <AdPlaceholder size="rectangle" className="mx-auto" />
      </div>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-10 md:p-16 text-center text-primary-foreground shadow-2xl shadow-primary/30 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to optimize your workflow?</h2>
              <p className="text-lg md:text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                Join thousands of users who rely on UtilityHub for their daily tasks. Free, secure, and always available.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <NavLink 
                  to={ROUTE_PATHS.TOOLS}
                  className="px-8 py-4 bg-white text-primary rounded-xl font-bold hover:bg-opacity-90 transition-all"
                >
                  View All Tools
                </NavLink>
                <NavLink 
                  to={ROUTE_PATHS.CONTACT}
                  className="px-8 py-4 bg-primary-foreground/10 border border-white/20 text-white rounded-xl font-bold hover:bg-white/10 transition-all"
                >
                  Get in Touch
                </NavLink>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 rounded-full" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;