import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  type?: string;
}

/**
 * SEOHead Component
 * Manages document head metadata for SEO, Adsense compliance, and Social Sharing.
 * Updated for 2026 standards focusing on E-A-T and semantic search optimization.
 */
export function SEOHead({ 
  title, 
  description, 
  keywords, 
  canonical, 
  type = 'website' 
}: SEOHeadProps): null {
  const siteName = 'ToolBox 2026';
  const fullTitle = `${title} | ${siteName}`;
  const currentUrl = canonical || (typeof window !== 'undefined' ? window.location.href : '');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Update Document Title
    document.title = fullTitle;

    // 2. Helper to manage meta tags
    const setMeta = (attrName: string, attrValue: string, content: string, isProperty = false) => {
      const selector = `meta[${attrName}="${attrValue}"]`;
      let element = document.querySelector(selector);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Metadata
    setMeta('name', 'description', description);
    if (keywords) {
      setMeta('name', 'keywords', keywords);
    }
    setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('name', 'author', 'ToolBox Team');
    setMeta('name', 'theme-color', '#ffffff');

    // Open Graph / Facebook
    setMeta('property', 'og:title', fullTitle, true);
    setMeta('property', 'og:description', description, true);
    setMeta('property', 'og:type', type, true);
    setMeta('property', 'og:url', currentUrl, true);
    setMeta('property', 'og:site_name', siteName, true);
    setMeta('property', 'og:locale', 'en_US', true);

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);

    // 3. Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', currentUrl);

    // 4. Adsense Verification (Placeholder)
    // Replace 'ca-pub-XXXXXXXXXXXXXXXX' with actual publisher ID
    const adsenseId = 'google-adsense-account';
    let adsenseMeta = document.querySelector(`meta[name="${adsenseId}"]`);
    if (!adsenseMeta) {
      adsenseMeta = document.createElement('meta');
      adsenseMeta.setAttribute('name', adsenseId);
      // adsenseMeta.setAttribute('content', 'ca-pub-YOUR_ID');
      // document.head.appendChild(adsenseMeta);
    }

    // 5. JSON-LD Structured Data for 2026 SEO
    const schemaId = 'seo-json-ld';
    let scriptElement = document.getElementById(schemaId) as HTMLScriptElement;
    
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = schemaId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": type === 'article' ? 'BlogPosting' : 'WebPage',
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": currentUrl
      },
      "headline": title,
      "description": description,
      "author": {
        "@type": "Organization",
        "name": siteName
      },
      "publisher": {
        "@type": "Organization",
        "name": siteName,
        "logo": {
          "@type": "ImageObject",
          "url": `${window.location.origin}/logo.png`
        }
      },
      "datePublished": "2026-02-04",
      "dateModified": "2026-02-04"
    };

    scriptElement.innerHTML = JSON.stringify(structuredData);

    return () => {
      // Cleanup if necessary (optional for SPAs)
    };
  }, [title, description, keywords, currentUrl, type, fullTitle]);

  return null;
}
