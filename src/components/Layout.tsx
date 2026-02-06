import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Wrench, FileText, ShieldCheck, Activity, Calculator, Mail, Info, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiX, SiFacebook, SiGithub, SiLinkedin } from 'react-icons/si';
import { ROUTE_PATHS } from '@/lib/index';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', path: ROUTE_PATHS.HOME },
    { name: 'Tools', path: ROUTE_PATHS.TOOLS },
    { name: 'Blog', path: ROUTE_PATHS.BLOG },
    { name: 'About', path: ROUTE_PATHS.ABOUT },
    { name: 'Contact', path: ROUTE_PATHS.CONTACT },
  ];

  const toolLinks = [
    { name: 'Word Counter', path: ROUTE_PATHS.WORD_COUNTER, icon: FileText },
    { name: 'Password Generator', path: ROUTE_PATHS.PASSWORD_GENERATOR, icon: ShieldCheck },
    { name: 'Image Converter', path: ROUTE_PATHS.IMAGE_CONVERTER, icon: Wrench },
    { name: 'BMI Calculator', path: ROUTE_PATHS.BMI_CALCULATOR, icon: Activity },
    { name: 'Loan Calculator', path: ROUTE_PATHS.LOAN_CALCULATOR, icon: Calculator },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-md border-b shadow-sm'
            : 'bg-background border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2 group">
            <div className="bg-primary p-1.5 rounded-lg text-primary-foreground transition-transform group-hover:scale-110">
              <Wrench size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">SmartTools</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-primary ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to={ROUTE_PATHS.TOOLS}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Try Tools
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden pt-16 bg-background"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Navigation</p>
                <div className="grid gap-4">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      className={({ isActive }) =>
                        `text-lg font-medium transition-colors ${
                          isActive ? 'text-primary' : 'text-foreground'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Popular Tools</p>
                <div className="grid gap-4">
                  {toolLinks.slice(0, 3).map((tool) => (
                    <Link
                      key={tool.path}
                      to={tool.path}
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                    >
                      <tool.icon size={18} className="text-muted-foreground" />
                      <span>{tool.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to={ROUTE_PATHS.TOOLS}
                className="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-3 text-base font-medium text-primary-foreground shadow"
              >
                Explore All Tools
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-muted/30 border-t">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2">
                <div className="bg-primary p-1.5 rounded-lg text-primary-foreground">
                  <Wrench size={20} />
                </div>
                <span className="font-bold text-xl">SmartTools</span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Free professional online tools and educational blog content for creators, developers, and everyday users. Built for speed and reliability in 2026.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><SiX size={18} /></a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><SiFacebook size={18} /></a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><SiGithub size={18} /></a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><SiLinkedin size={18} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools Links */}
            <div>
              <h3 className="font-semibold mb-6">Our Tools</h3>
              <ul className="space-y-3">
                {toolLinks.map((tool) => (
                  <li key={tool.path}>
                    <Link to={tool.path} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <tool.icon size={14} />
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Legal */}
            <div>
              <h3 className="font-semibold mb-6">Legal & Support</h3>
              <ul className="space-y-3">
                <li>
                  <Link to={ROUTE_PATHS.PRIVACY} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to={ROUTE_PATHS.TERMS} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to={ROUTE_PATHS.CONTACT} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Support Center
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1">
                    Sitemap <ExternalLink size={12} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © 2026 SmartTools. All rights reserved. High-performance utility tools for the modern web.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50 font-semibold">
                Google AdSense Ready
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50 font-semibold">
                Privacy Shield Certified
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
