import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { BlogPost, ROUTE_PATHS, formatDate } from "@/lib/index";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

/**
 * BlogCard component displays a summary of a blog post.
 * Designed with AdSense compliance in mind: clean typography, clear boundaries, and responsive layout.
 */
export function BlogCard({ post, featured = false }: BlogCardProps) {
  const postUrl = ROUTE_PATHS.BLOG_POST.replace(":slug", post.slug);

  // Featured variation: Horizontal layout for larger screens to grab attention
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:shadow-xl"
      >
        <Link to={postUrl} className="flex flex-col md:flex-row">
          <div className="relative h-64 w-full overflow-hidden md:h-auto md:w-1/2">
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute top-4 left-4">
              <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-sm shadow-sm">
                {post.category}
              </span>
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-center p-6 md:p-10 lg:p-12">
            <div className="mb-4 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl transition-colors group-hover:text-primary">
              {post.title}
            </h2>
            <p className="mb-6 line-clamp-3 text-muted-foreground md:text-lg leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-2 font-bold text-primary">
              Read Full Article 
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  // Standard variation: Vertical layout optimized for grid systems
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md hover:border-primary/20"
    >
      <Link to={postUrl} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <span className="rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground backdrop-blur-sm border border-border shadow-sm">
              {post.category}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>
          <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
            {post.title}
          </h3>
          <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="mt-auto flex items-center gap-1.5 text-sm font-bold text-primary">
            Read More 
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
