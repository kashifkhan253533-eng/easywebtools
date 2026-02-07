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
import { ROUTE_PATHS, formatDate } from '@/lib/index';
import { SEOHead } from '@/components/SEOHead';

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

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = post.title;

  return (
    <div className="min-h-screen bg-background pb-20">
      <SEOHead
        title={`${post.title} | ToolHub Blog`}
        description={post.excerpt}
        type="article"
      />

      {/* Progress Bar */}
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
          {/* Main Article */}
          <article className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Header */}
              <div className="mb-6">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4
                    ${
                      post.category === 'Design Tips'
                        ? 'bg-pink-500/10 text-pink-600 border border-pink-500/30'
                        : 'bg-primary/10 text-primary'
                    }`}
                >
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

              {/* Featured Image */}
              <div className="aspect-video rounded-2xl overflow-hidden mb-10 shadow-lg">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Article Content */}
              <div
                className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* 🎨 Design Tips Extra Section */}
              {post.category === 'Design Tips' && (
                <div className="mt-16 bg-pink-500/5 border border-pink-500/20 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-pink-600 mb-4">
                    🎨 Pro Design Tips
                  </h3>
                  <ul className="space-y-4 text-muted-foreground">
                    <li>✅ Keep layouts simple and focus on visual hierarchy.</li>
                    <li>✅ Maintain consistent spacing, fonts, and colors.</li>
                    <li>✅ Always design mobile-first.</li>
                    <li>✅ Use contrast to guide user attention.</li>
                    <li>✅ Avoid clutter and unnecessary animations.</li>
                  </ul>
                </div>
              )}

              {/* Social Share */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share this article
                </h3>
                <div className="flex gap-4">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      shareUrl
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      shareUrl
                    )}&text=${encodeURIComponent(shareTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      shareUrl
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-10">
              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-6">
                    Related Articles
                  </h3>
                  <div className="space-y-6">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.id}
                        to={ROUTE_PATHS.BLOG_POST.replace(
                          ':slug',
                          related.slug
                        )}
                        className="group flex gap-4"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden">
                          <img
                            src={related.image}
                            alt={related.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary">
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

              {/* Newsletter */}
              <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                <p className="text-sm mb-6 opacity-90">
                  Get the latest design and productivity tips in your inbox.
                </p>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/60"
                  />
                  <button className="w-full py-2 bg-white text-primary font-semibold rounded-lg">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="text-lg font-bold mb-2">Want more tools?</h4>
            <p className="text-muted-foreground text-sm">
              Explore our free online utilities to boost productivity.
            </p>
          </div>
          <Link
            to={ROUTE_PATHS.TOOLS}
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:shadow-lg transition-all"
          >
            Browse All Tools
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
