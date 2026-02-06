import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge tailwind classes with support for Tailwind v4
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AdPlaceholderProps {
  /** 
   * Pre-defined Adsense unit sizes for 2026 responsive layouts
   * banner: 728x90 (Standard Desktop/Tablet)
   * rectangle: 300x250 (Sidebar/Content Block)
   * leaderboard: 970x90 (Hero/Top Navigation)
   * mobile: 320x100 (Large Mobile Banner)
   */
  size: 'banner' | 'rectangle' | 'leaderboard' | 'mobile';
  className?: string;
}

/**
 * AdPlaceholder Component
 * 
 * A policy-compliant placeholder for Google AdSense units. 
 * Includes standard 'Advertisement' labeling required by AdSense terms of service.
 * Uses CSS variables from the design system to ensure visual harmony in both light and dark modes.
 */
export function AdPlaceholder({ size, className }: AdPlaceholderProps) {
  const sizeMap = {
    banner: "w-full max-w-[728px] h-[90px]",
    rectangle: "w-[300px] h-[250px]",
    leaderboard: "w-full max-w-[970px] h-[90px]",
    mobile: "w-full max-w-[320px] h-[100px]",
  };

  return (
    <div 
      className={cn(
        "mx-auto flex flex-col items-center justify-center bg-muted/20 border border-dashed border-border rounded-md overflow-hidden my-8 select-none transition-colors duration-200 hover:bg-muted/30",
        sizeMap[size],
        className
      )}
      role="complementary"
      aria-label="Advertisement"
    >
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/50">
          Advertisement
        </span>
        <div className="flex items-center gap-2">
          <div className="h-[1px] w-4 bg-border" />
          <span className="text-[11px] font-mono text-muted-foreground/40">
            {size.toUpperCase()} UNIT
          </span>
          <div className="h-[1px] w-4 bg-border" />
        </div>
      </div>

      {/* 
        AD SENSE IMPLEMENTATION NOTE:
        In production, replace the div contents with the AdSense script code:
        
        <ins className="adsbygoogle"
             style={{ display: 'block' }}
             data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
             data-ad-slot="XXXXXXXXXX"
             data-ad-format="auto"
             data-full-width-responsive="true">
        </ins>
        <script>
             (adsbygoogle = window.adsbygoogle || []).push({});
        </script>
      */}
      
      <div className="absolute opacity-0 pointer-events-none">
        Google AdSense Placeholder - 2026 Policy Compliant Structure
      </div>
    </div>
  );
}
