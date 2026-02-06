import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  Image as ImageIcon, 
  Download, 
  X, 
  CheckCircle2, 
  Loader2, 
  Settings2,
  Trash2,
  FileWarning
} from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ImageFile {
  id: string;
  file: File;
  preview: string;
  status: 'pending' | 'converting' | 'completed' | 'error';
  originalSize: number;
  convertedSize?: number;
  convertedUrl?: string;
  progress: number;
}

export default function ImageConverter() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [quality, setQuality] = useState(80);
  const [isConvertingAll, setIsConvertingAll] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    const newImages: ImageFile[] = Array.from(files)
      .filter(file => file.type.startsWith('image/'))
      .map(file => ({
        id: Math.random().toString(36).substring(7),
        file,
        preview: URL.createObjectURL(file),
        status: 'pending',
        originalSize: file.size,
        progress: 0,
      }));

    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const filtered = prev.filter(img => img.id !== id);
      const removed = prev.find(img => img.id === id);
      if (removed?.preview) URL.revokeObjectURL(removed.preview);
      if (removed?.convertedUrl) URL.revokeObjectURL(removed.convertedUrl);
      return filtered;
    });
  };

  const convertToWebP = async (image: ImageFile): Promise<ImageFile> => {
    return new Promise((resolve) => {
      const imgElement = new Image();
      imgElement.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = imgElement.width;
        canvas.height = imgElement.height;
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          resolve({ ...image, status: 'error' });
          return;
        }

        ctx.drawImage(imgElement, 0, 0);
        
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve({ ...image, status: 'error' });
              return;
            }
            const url = URL.createObjectURL(blob);
            resolve({
              ...image,
              status: 'completed',
              convertedSize: blob.size,
              convertedUrl: url,
              progress: 100,
            });
          },
          'image/webp',
          quality / 100
        );
      };
      imgElement.onerror = () => resolve({ ...image, status: 'error' });
      imgElement.src = image.preview;
    });
  };

  const handleConvertAll = async () => {
    if (images.length === 0) return;
    setIsConvertingAll(true);

    const updatedImages = [...images];
    
    for (let i = 0; i < updatedImages.length; i++) {
      if (updatedImages[i].status === 'completed') continue;
      
      setImages(prev => prev.map((img, idx) => 
        idx === i ? { ...img, status: 'converting', progress: 30 } : img
      ));

      const result = await convertToWebP(updatedImages[i]);
      
      setImages(prev => prev.map((img, idx) => 
        idx === i ? result : img
      ));
    }

    setIsConvertingAll(false);
  };

  const downloadImage = (image: ImageFile) => {
    if (!image.convertedUrl) return;
    const link = document.createElement('a');
    link.href = image.convertedUrl;
    link.download = `${image.file.name.split('.')[0]}.webp`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <SEOHead 
        title="Image to WebP Converter - Optimize Your Images for Speed"
        description="Free online tool to convert PNG, JPG, and JPEG images to high-performance WebP format. Improve your website loading speed and SEO with bulk conversion."
        keywords="image to webp, webp converter, compress images, bulk image converter, optimize images, next-gen image format"
      />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-bold text-foreground mb-4"
            >
              Image to <span className="text-primary">WebP</span> Converter
            </motion.h1>
            <p className="text-muted-foreground text-lg">
              Convert your images to high-performance WebP format for faster websites and better SEO.
            </p>
          </div>

          <AdPlaceholder size="banner" className="mb-8" />

          {/* Tool Section */}
          <Card className="p-6 md:p-8 border-border bg-card shadow-sm mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Controls */}
              <div className="md:col-span-1 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-foreground font-semibold">
                    <Settings2 className="w-4 h-4" />
                    <span>Conversion Settings</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">WebP Quality</span>
                      <span className="font-mono font-medium">{quality}%</span>
                    </div>
                    <Slider
                      value={[quality]}
                      onValueChange={(v) => setQuality(v[0])}
                      min={10}
                      max={100}
                      step={1}
                      className="py-4"
                    />
                    <p className="text-xs text-muted-foreground italic">
                      Lower quality results in smaller file sizes but may reduce visual clarity.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleConvertAll} 
                    disabled={images.length === 0 || isConvertingAll}
                    className="w-full h-12 text-base font-semibold"
                  >
                    {isConvertingAll ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                    )}
                    Convert All to WebP
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setImages([])}
                    disabled={images.length === 0 || isConvertingAll}
                    className="w-full"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                </div>
              </div>

              {/* Dropzone & List */}
              <div className="md:col-span-2 space-y-4">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={(e) => handleFiles(e.target.files)} 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                  />
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-foreground">Drop images here or click to upload</p>
                      <p className="text-sm text-muted-foreground">PNG, JPG, JPEG (Max 10MB per file)</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  <AnimatePresence mode="popLayout">
                    {images.map((img) => (
                      <motion.div
                        key={img.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex items-center gap-4 p-3 border border-border rounded-lg bg-background group"
                      >
                        <div className="w-12 h-12 rounded overflow-hidden bg-muted flex-shrink-0">
                          <img src={img.preview} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex-grow min-w-0">
                          <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-medium truncate text-foreground pr-2">{img.file.name}</p>
                            <span className="text-xs text-muted-foreground font-mono">{formatSize(img.originalSize)}</span>
                          </div>
                          
                          {img.status === 'converting' ? (
                            <Progress value={img.progress} className="h-1.5" />
                          ) : img.status === 'completed' ? (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] bg-green-500/10 text-green-600 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                  WebP
                                </span>
                                <span className="text-xs text-green-600 font-medium">
                                  Saved {Math.round(((img.originalSize - (img.convertedSize || 0)) / img.originalSize) * 100)}%
                                </span>
                              </div>
                              <span className="text-xs font-mono text-muted-foreground">{formatSize(img.convertedSize || 0)}</span>
                            </div>
                          ) : img.status === 'error' ? (
                            <p className="text-xs text-destructive flex items-center gap-1">
                              <FileWarning className="w-3 h-3" /> Error converting
                            </p>
                          ) : (
                            <p className="text-xs text-muted-foreground">Ready to convert</p>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          {img.status === 'completed' && (
                            <Button size="icon" variant="ghost" onClick={() => downloadImage(img)} className="text-primary hover:text-primary hover:bg-primary/10">
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                          <Button size="icon" variant="ghost" onClick={() => removeImage(img.id)} className="text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {images.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
                      <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-20" />
                      <p>No images selected</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>

          <AdPlaceholder size="rectangle" className="mb-12" />

          {/* Informational Content Section (SEO Optimization) */}
          <article className="prose prose-slate max-w-none dark:prose-invert">
            <h2 className="text-2xl font-bold mb-4">Why Convert to WebP?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              WebP is a modern image format that provides superior lossless and lossy compression for images on the web. 
              Developed by Google, WebP allows webmasters and developers to create smaller, richer images that make the web faster.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <h3 className="text-lg font-semibold mb-2">⚡ Speed Up Your Site</h3>
                <p className="text-sm text-muted-foreground">
                  WebP lossless images are 26% smaller in size compared to PNGs. WebP lossy images are 25-34% smaller than comparable JPEG images.
                </p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <h3 className="text-lg font-semibold mb-2">📈 Boost SEO</h3>
                <p className="text-sm text-muted-foreground">
                  Google loves fast websites. By reducing image file sizes, you improve your Core Web Vitals, which can lead to higher search engine rankings.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">How Our Converter Works</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our tool uses your browser's native capabilities to perform the conversion locally on your device. 
              <strong> Your images are never uploaded to any server</strong>, ensuring 100% privacy and lightning-fast processing.
            </p>

            <ol className="space-y-3 text-muted-foreground list-decimal pl-6 mb-8">
              <li>Drag and drop your JPG or PNG files into the upload box.</li>
              <li>Adjust the quality slider (80% is recommended for the best balance of size and quality).</li>
              <li>Click "Convert All to WebP" to process your batch.</li>
              <li>Download your optimized images individually or save them all at once.</li>
            </ol>

            <AdPlaceholder size="leaderboard" className="mt-8" />
          </article>
        </div>
      </div>
    </div>
  );
}
