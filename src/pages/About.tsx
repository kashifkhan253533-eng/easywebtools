import { motion } from "framer-motion";
import { Target, Users, ShieldCheck, Award, CheckCircle, ArrowRight } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { IMAGES } from "@/assets/images";

export default function About() {
  const stats = [
    { label: "Active Users", value: "500K+" },
    { label: "Tools Available", value: "50+" },
    { label: "Uptime Guarantee", value: "99.9%" },
    { label: "Years of Excellence", value: "5+" },
  ];

  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Privacy First",
      description: "Your data stays yours. We process most calculations locally in your browser and never store sensitive information.",
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Precision Tools",
      description: "Our algorithms are rigorously tested to ensure the highest level of accuracy for all your calculations.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "User Centric",
      description: "We design our interface to be clean, intuitive, and accessible for everyone, regardless of technical expertise.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="About Us | Smart Tools Hub - Our Mission and Values"
        description="Learn about Smart Tools Hub, our commitment to providing free, high-quality online tools, and our mission to simplify your digital life."
        keywords="about us, online tools, mission statement, company values, productivity tools"
      />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.DESIGN_BG_2}
            alt="Abstract Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight">
              Empowering Your <span className="text-primary">Digital Life</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Smart Tools Hub was founded in 2021 with a simple goal: to create the most reliable, fast, and user-friendly online utility tools on the web. In 2026, we continue to lead with innovation and privacy-focused design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ad Placement Top */}
      <div className="container mx-auto px-4 py-8 flex justify-center">
        <AdPlaceholder size="leaderboard" className="max-w-full" />
      </div>

      {/* Mission & Vision */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Award className="w-4 h-4 mr-2" />
                Our Mission
              </div>
              <h2 className="text-3xl font-bold">Built for Efficiency, Designed for People</h2>
              <p className="text-muted-foreground text-lg">
                We believe that the best tools are the ones you don't have to think about. Our suite of calculators, converters, and generators is designed to handle the complexity so you can focus on what matters most.
              </p>
              <ul className="space-y-4">
                {[ 
                  "Zero cost to the user, always free access.",
                  "Adsense-compliant, safe browsing experience.",
                  "Regular updates to reflect 2026 industry standards."
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="p-8 rounded-2xl bg-background border border-border text-center shadow-sm">
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Principles</h2>
            <p className="text-muted-foreground">
              These values guide every tool we build and every update we release to ensure we serve our global community effectively.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-card border border-border shadow-sm"
              >
                <div className="mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Placement Bottom */}
      <div className="container mx-auto px-4 py-8 flex justify-center">
        <AdPlaceholder size="rectangle" className="max-w-full" />
      </div>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Have Questions or Feedback?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              We're constantly improving our tools based on user suggestions. Reach out to us if you have an idea for a new tool or found an issue.
            </p>
            <a 
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-background text-primary font-bold rounded-full hover:bg-muted transition-colors"
            >
              Contact Our Team
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Legal Content Section for Adsense Approval */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <article className="prose prose-slate max-w-none">
            <h3 className="text-xl font-bold mb-4">Our Editorial Standards</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              At Smart Tools Hub, we are committed to providing content that is accurate, trustworthy, and helpful. Our team of experts researches and verifies every tool and blog post before publication. We adhere to strict editorial guidelines to ensure that our users receive the highest quality information. Our monetization strategy through Google Adsense allows us to keep these professional-grade tools free for everyone while maintaining a clean, non-intrusive user experience that complies with all modern web standards of 2026.
            </p>
            <h3 className="text-xl font-bold mb-4">Commitment to Accessibility</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Web accessibility is at the heart of our design philosophy. We strive to meet and exceed WCAG 2.1 guidelines to ensure our tools are usable by people of all abilities. From high-contrast ratios to screen-reader optimization, we are dedicated to making the web a more inclusive place, one tool at a time.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
