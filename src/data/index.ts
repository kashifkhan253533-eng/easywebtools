import { 
  BlogPost, 
  Tool, 
  TOOLS_DATA, 
  BLOG_CATEGORIES 
} from "../lib/index";
import { IMAGES } from "../assets/images";

export const SAMPLE_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Why WebP is the Gold Standard for Web Images in 2026",
    slug: "why-webp-gold-standard-2026",
    excerpt: "Learn why converting your legacy JPEG and PNG files to WebP is critical for Core Web Vitals and SEO performance.",
    content: `
      <p>As we navigate through 2026, the digital landscape has become more competitive than ever. Website performance isn't just a technical metric; it's a core component of user experience and search engine ranking. One of the most effective ways to boost your site's speed is through image optimization.</p>
      <h3>The Rise of Next-Gen Formats</h3>
      <p>WebP has officially surpassed traditional formats like JPEG and PNG in efficiency. By offering superior lossless and lossy compression, WebP allows developers to maintain high visual quality while reducing file sizes by up to 34% compared to JPEG.</p>
      <h3>Impact on Core Web Vitals</h3>
      <p>Google's Core Web Vitals, particularly Largest Contentful Paint (LCP), are heavily influenced by image loading times. Using our <strong>Image to WebP Converter</strong>, you can ensure your visual assets are optimized for the fastest possible delivery, keeping your users engaged and your bounce rates low.</p>
      <p>In this guide, we'll explore how to implement a batch conversion workflow and the best practices for serving responsive images in modern React applications.</p>
    `,
    author: "Marcus Thorne",
    date: "2026-02-01",
    category: BLOG_CATEGORIES[1], // Web Development
    image: IMAGES.BLOG_HERO_1,
    readTime: "6 min read",
  },
  {
    id: "blog-2",
    title: "The Anatomy of a Secure Password: Beyond Special Characters",
    slug: "anatomy-of-secure-password",
    excerpt: "Security experts reveal why length often beats complexity and how to use generators to stay safe online.",
    content: `
      <p>In an era of advanced AI-driven brute-force attacks, the passwords we used five years ago are no longer sufficient. Security in 2026 requires a more sophisticated approach to credential management.</p>
      <h3>Entropy over Complexity</h3>
      <p>While many sites still require a mix of symbols and numbers, the true strength of a password lies in its entropy—the measure of randomness. A long passphrase is often harder to crack than a short, complex string. Our <strong>Password Generator Tool</strong> uses cryptographically secure algorithms to ensure your data stays private.</p>
      <h3>Best Practices for 2026</h3>
      <ul>
        <li>Use a minimum of 16 characters for sensitive accounts.</li>
        <li>Enable Multi-Factor Authentication (MFA) whenever possible.</li>
        <li>Avoid using personal information or common dictionary words.</li>
        <li>Use a dedicated password manager to store unique credentials for every site.</li>
      </ul>
    `,
    author: "Elena Rodriguez",
    date: "2026-01-28",
    category: BLOG_CATEGORIES[2], // Cybersecurity
    image: IMAGES.BLOG_HERO_2,
    readTime: "4 min read",
  },
  {
    id: "blog-3",
    title: "Understanding BMI: A Modern Perspective on Health Metrics",
    slug: "understanding-bmi-modern-perspective",
    excerpt: "Body Mass Index is a useful starting point, but how does it fit into a holistic view of health in 2026?",
    content: `
      <p>The Body Mass Index (BMI) has been a staple of clinical health assessment for decades. However, as our understanding of body composition evolves, it's important to know how to interpret this metric correctly.</p>
      <h3>What BMI Tells You</h3>
      <p>BMI is a simple calculation based on height and weight. It provides a quick screening tool to identify weight categories that may lead to health problems. Using our <strong>BMI Calculator</strong>, you can instantly see where you fall on the standard WHO scale.</p>
      <h3>The Holistic View</h3>
      <p>While BMI is a great baseline, health professionals in 2026 emphasize looking at other factors such as waist-to-hip ratio, muscle mass, and metabolic health. Use your BMI as a conversation starter with your healthcare provider rather than a definitive health grade.</p>
    `,
    author: "Dr. Sarah Jenkins",
    date: "2026-01-20",
    category: BLOG_CATEGORIES[3], // Health & Fitness
    image: IMAGES.BLOG_HERO_3,
    readTime: "5 min read",
  },
  {
    id: "blog-4",
    title: "Mastering Debt: How to Plan Your Loans Efficiently",
    slug: "mastering-debt-loan-planning",
    excerpt: "Take control of your financial future by understanding the true cost of borrowing with EMI calculations.",
    content: `
      <p>Financial literacy is the ultimate tool for freedom. When taking out a loan, whether for a home, car, or education, the 'sticker price' is rarely the final amount you pay.</p>
      <h3>The Power of Amortization</h3>
      <p>Understanding how interest is calculated over time can save you thousands. By using a <strong>Loan EMI Calculator</strong>, you can visualize the breakdown of principal versus interest. This transparency allows you to make informed decisions about down payments and loan tenures.</p>
      <h3>Strategies for Faster Repayment</h3>
      <p>Even small extra payments toward your principal early in the loan term can drastically reduce the total interest paid. Plan your budget carefully and use digital tools to forecast your financial health years in advance.</p>
    `,
    author: "David Chen",
    date: "2026-01-12",
    category: BLOG_CATEGORIES[4], // Financial Planning
    image: IMAGES.BLOG_HERO_4,
    readTime: "7 min read",
  },
  {
    id: "blog-5",
    title: "Writing for the AI Era: Tips for High-Engagement Content",
    slug: "writing-for-ai-era-engagement",
    excerpt: "How to maintain a human touch in your writing while optimizing for modern search engine algorithms.",
    content: `
      <p>In 2026, content is everywhere. To stand out, your writing needs to be concise, valuable, and deeply human. But how do you balance creativity with the technical requirements of SEO?</p>
      <h3>Consistency is Key</h3>
      <p>Search engines now prioritize E-A-T (Expertise, Authoritativeness, and Trustworthiness). Regularly publishing high-quality content in your niche establishes you as a thought leader. Tools like our <strong>Word Counter</strong> help you maintain consistent lengths and optimal keyword density without overstuffing.</p>
      <h3>The 'Readability' Factor</h3>
      <p>Engagement metrics are the new SEO signals. If users enjoy your content, they stay longer, reducing bounce rates. Focus on clear headings, short paragraphs, and actionable advice to keep your readers coming back for more.</p>
    `,
    author: "Sophia Williams",
    date: "2026-02-03",
    category: BLOG_CATEGORIES[0], // Productivity
    image: IMAGES.BLOG_HERO_5,
    readTime: "5 min read",
  }
];

export const FEATURED_TOOLS: Tool[] = TOOLS_DATA.filter(tool => tool.featured);

export const TESTIMONIALS = [
  {
    id: 1,
    name: "James Wilson",
    role: "Freelance Writer",
    text: "The Word Counter is my go-to tool for every project. The reading time estimation is incredibly accurate and helps me pace my articles perfectly.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
  },
  {
    id: 2,
    name: "Linda Garcia",
    role: "Marketing Manager",
    text: "I use the Image to WebP converter daily for our company blog. It's fast, simple, and has noticeably improved our page load speeds.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Linda",
  },
  {
    id: 3,
    name: "Robert Smith",
    role: "Financial Advisor",
    text: "Finally, a loan calculator that is clean and easy to use on mobile. I recommend it to all my clients who are planning their first home purchase.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
  },
];