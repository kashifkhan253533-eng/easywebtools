import React, { useMemo } from 'react';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { 
  FileText, 
  Hash, 
  Clock, 
  Layers, 
  Trash2, 
  Copy, 
  Check, 
  BarChart3 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function WordCounter() {
  const [text, setText] = useLocalStorage<string>('word-counter-text', '');
  const [copied, setCopied] = React.useState(false);

  const stats = useMemo(() => {
    const trimmedText = text.trim();
    const words = trimmedText ? trimmedText.split(/\s+/).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const paragraphs = text ? text.split(/\n+/).filter(p => p.trim().length > 0).length : 0;
    const sentences = text ? text.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;
    
    // Standard reading speed is ~225 words per minute
    const readingTime = Math.ceil(words / 225);
    
    return {
      words,
      characters,
      charactersNoSpaces,
      paragraphs,
      sentences,
      readingTime
    };
  }, [text]);

  const keywordDensity = useMemo(() => {
    if (!text.trim()) return [];
    
    const words = text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(w => w.length > 2); // Filter out short words/stop words

    const freqMap: Record<string, number> = {};
    words.forEach(w => {
      freqMap[w] = (freqMap[w] || 0) + 1;
    });

    return Object.entries(freqMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word, count]) => ({
        word,
        count,
        percentage: ((count / words.length) * 100).toFixed(1)
      }));
  }, [text]);

  const handleClear = () => {
    setText('');
    toast.success('Text cleared');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <SEOHead 
        title="Free Online Word Counter - Count Words, Characters & Reading Time"
        description="Accurate real-time word counter tool. Calculate word count, character count, paragraphs, and reading time. Includes keyword density analysis for SEO optimization."
        keywords="word counter, character count, reading time calculator, keyword density, online text tool, SEO writing tool"
      />

      <main className="container mx-auto px-4 pt-8">
        <div className="flex flex-col gap-8">
          {/* Hero & Title */}
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
              Word Counter Tool
            </h1>
            <p className="text-lg text-muted-foreground">
              Professional text analysis tool for writers, editors, and SEO specialists. 
              Get instant counts and insights into your content.
            </p>
          </div>

          <AdPlaceholder size="banner" className="my-4" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Input Area */}
            <div className="lg:col-span-2 space-y-6">
              <div className="relative">
                <Textarea
                  placeholder="Paste or type your text here..."
                  className="min-h-[400px] text-base leading-relaxed p-6 shadow-sm border-border bg-card focus-visible:ring-primary"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    disabled={!text}
                    className="flex items-center gap-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleClear}
                    disabled={!text}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear
                  </Button>
                </div>
              </div>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Keyword Density (Top 10)
                </h2>
                {keywordDensity.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {keywordDensity.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <span className="font-medium text-foreground">{item.word}</span>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">{item.count} times</span>
                          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded font-semibold">
                            {item.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground italic">
                    Start typing to see keyword density analysis...
                  </p>
                )}
              </Card>
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-6 border-b pb-4">Statistics</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-muted-foreground font-medium">Words</span>
                    </div>
                    <span className="text-2xl font-bold font-mono">{stats.words}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Hash className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-muted-foreground font-medium">Characters</span>
                    </div>
                    <span className="text-2xl font-bold font-mono">{stats.characters}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Layers className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-muted-foreground font-medium">Paragraphs</span>
                    </div>
                    <span className="text-2xl font-bold font-mono">{stats.paragraphs}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-muted-foreground font-medium">Reading Time</span>
                    </div>
                    <span className="text-xl font-bold font-mono">
                      ~{stats.readingTime} min
                    </span>
                  </div>

                  <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">No spaces</span>
                      <span>{stats.charactersNoSpaces}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sentences</span>
                      <span>{stats.sentences}</span>
                    </div>
                  </div>
                </div>

                <AdPlaceholder size="rectangle" className="mt-8" />
              </Card>
            </div>
          </div>

          {/* Information Section for SEO */}
          <section className="max-w-4xl prose prose-slate mt-12">
            <h2 className="text-2xl font-bold mb-4">Why use our Word Counter?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Writing quality content requires attention to detail. Our Word Counter provides more than just basic counts; 
              it offers deep insights into your text structure and vocabulary. Whether you are writing an essay, 
              a blog post, or social media updates, staying within character limits and monitoring keyword density 
              is crucial for both readability and SEO.
            </p>
            <h3 className="text-xl font-semibold mt-6 mb-3">Key Features</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pl-0">
              <li className="flex gap-2 items-start">
                <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <span><strong>Real-time Counting:</strong> See updates instantly as you type.</span>
              </li>
              <li className="flex gap-2 items-start">
                <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <span><strong>Reading Time:</strong> Estimate how long it takes to read your content.</span>
              </li>
              <li className="flex gap-2 items-start">
                <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <span><strong>SEO Analysis:</strong> Identify your most used words to avoid keyword stuffing.</span>
              </li>
              <li className="flex gap-2 items-start">
                <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <span><strong>Auto-save:</strong> Your text is saved locally so you don't lose progress.</span>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
