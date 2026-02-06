import React, { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  User,
  Clock,
  Share2,
  ChevronLeft,
  Facebook,
  Twitter,
  Linkedin,
  ArrowRight
} from 'lucide-react';
import { SAMPLE_BLOG_POSTS } from '@/data/index';
import { ROUTE_PATHS, formatDate, truncate } from '@/lib/index';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const post = useMemo(() => {
    return SAMPLE_BLOG_POSTS.find((p) => p.slug === slug);
  }, [slug]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return SAMPLE_BLOG_POSTS
      .filter((p) => p.id !== post.id && p.category === post.category)
      .slice(0, 3);
  }, [post]);

  if (!post) {
    return <Navigate to={ROUTE_PATHS.BLOG} replace />;
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = post.title;

  return (
    <div className="min-h-screen bg-background pb-20">
      <SEOHead
        title={`${post.title} | ToolHub Blog`}
        description={post.excerpt}
        type="article"
      />

      {/* Progress Bar (Optional Visual Detail) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5 }}
      />

      <div className="container mx-auto px-4 pt-8">
        <Link
          to={ROUTE_PATHS.BLOG}
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <article className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                  {post.category}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                  {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8 border-b border-border pb-8">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2 text-primary" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    {formatDate(post.date)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-primary" />
                    {post.readTime}
                  </div>
                </div>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden mb-10 shadow-lg">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div 
                className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Social Sharing */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share this article
                </h3>
                <div className="flex gap-4">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Ad Placement Below Content */}
            <div className="mt-12">
              <AdPlaceholder size="leaderboard" className="max-w-full" />
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-10">
              {/* Sidebar Ad */}
              <AdPlaceholder size="rectangle" />

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-6">Related Articles</h3>
                  <div className="space-y-6">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.id}
                        to={ROUTE_PATHS.BLOG_POST.replace(':slug', related.slug)}
                        className="group flex gap-4"
                      >
                        <div className="shrink-0 w-20 h-20 rounded-lg overflow-hidden">
                          <img
                            src={related.image}
                            alt={related.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                            {related.title}
                          </h4>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(related.date)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Newsletter Callout */}
              <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                <p className="text-sm text-primary-foreground/80 mb-6">
                  Get the latest tool updates and productivity tips delivered to your inbox.
                </p>
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                  />
                  <button className="w-full py-2 bg-white text-primary font-semibold rounded-lg hover:bg-secondary transition-colors">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-2">Want more tools?</h4>
            <p className="text-muted-foreground text-sm">
              Explore our collection of free online utilities to boost your workflow.
            </p>
          </div>
          <Link
            to={ROUTE_PATHS.TOOLS}
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:shadow-lg transition-all active:scale-95 group"
          >
            Browse All Tools
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
