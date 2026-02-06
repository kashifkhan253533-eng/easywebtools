import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, RefreshCw, Shield, ShieldCheck, ShieldAlert, Check, Lock } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/components/ui/use-toast';

interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const DEFAULT_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

export default function PasswordGenerator() {
  const [options, setOptions] = useLocalStorage<PasswordOptions>('pw-gen-options', DEFAULT_OPTIONS);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generatePassword = useCallback(() => {
    const charsets = {
      uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lowercase: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    };

    let allowedChars = '';
    if (options.uppercase) allowedChars += charsets.uppercase;
    if (options.lowercase) allowedChars += charsets.lowercase;
    if (options.numbers) allowedChars += charsets.numbers;
    if (options.symbols) allowedChars += charsets.symbols;

    if (!allowedChars) {
      setPassword('');
      return;
    }

    const array = new Uint32Array(options.length);
    window.crypto.getRandomValues(array);

    let generated = '';
    for (let i = 0; i < options.length; i++) {
      generated += allowedChars[array[i] % allowedChars.length];
    }
    setPassword(generated);
    setCopied(false);
  }, [options]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "Your secure password is ready to use.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Copy failed",
        description: "Please try selecting the text manually.",
      });
    }
  };

  const getStrength = () => {
    const { length, uppercase, lowercase, numbers, symbols } = options;
    let score = 0;
    if (length >= 8) score++;
    if (length >= 12) score++;
    if (length >= 16) score++;
    
    const sets = [uppercase, lowercase, numbers, symbols].filter(Boolean).length;
    if (sets >= 2) score++;
    if (sets >= 3) score++;
    if (sets === 4) score++;

    if (score <= 2) return { label: 'Weak', color: 'bg-destructive', icon: <ShieldAlert className="w-4 h-4" /> };
    if (score <= 4) return { label: 'Medium', color: 'bg-orange-500', icon: <Shield className="w-4 h-4" /> };
    if (score <= 5) return { label: 'Strong', color: 'bg-primary', icon: <ShieldCheck className="w-4 h-4" /> };
    return { label: 'Very Strong', color: 'bg-green-500', icon: <ShieldCheck className="w-4 h-4 text-green-500" /> };
  };

  const strength = getStrength();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <SEOHead 
        title="Secure Random Password Generator | Online Tool 2026"
        description="Generate strong, unhackable passwords with our secure random password generator. Fully customizable length and character sets for maximum security."
        keywords="password generator, secure password, random password, password strength, cybersecurity tool"
      />

      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-2">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Password Generator
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Create highly secure passwords instantly to protect your accounts. Your data never leaves your browser.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardContent className="p-6 space-y-6">
              <div className="relative group">
                <div className="w-full p-6 bg-muted rounded-xl border border-border font-mono text-2xl break-all min-h-[5rem] flex items-center justify-center text-center">
                  {password || <span className="text-muted-foreground/50">Select options below</span>}
                </div>
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={generatePassword}
                    className="hover:bg-background/80"
                    title="Regenerate"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopy}
                    className="hover:bg-background/80"
                    title="Copy to clipboard"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium flex items-center gap-2">
                    {strength.icon}
                    Strength: {strength.label}
                  </span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(strength.label === 'Weak' ? 25 : strength.label === 'Medium' ? 50 : strength.label === 'Strong' ? 75 : 100)}%` }}
                    className={`h-full ${strength.color} transition-colors duration-500`}
                  />
                </div>
              </div>

              <div className="space-y-6 pt-4">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <Label className="text-base font-semibold">Password Length</Label>
                    <span className="text-primary font-bold font-mono">{options.length}</span>
                  </div>
                  <Slider
                    value={[options.length]}
                    min={4}
                    max={50}
                    step={1}
                    onValueChange={([val]) => setOptions({ ...options, length: val })}
                    className="py-4"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => setOptions({...options, uppercase: !options.uppercase})}>
                    <Checkbox 
                      id="uppercase" 
                      checked={options.uppercase} 
                      onCheckedChange={(checked) => setOptions({ ...options, uppercase: !!checked })}
                    />
                    <Label htmlFor="uppercase" className="flex-1 cursor-pointer">Uppercase (A-Z)</Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => setOptions({...options, lowercase: !options.lowercase})}>
                    <Checkbox 
                      id="lowercase" 
                      checked={options.lowercase} 
                      onCheckedChange={(checked) => setOptions({ ...options, lowercase: !!checked })}
                    />
                    <Label htmlFor="lowercase" className="flex-1 cursor-pointer">Lowercase (a-z)</Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => setOptions({...options, numbers: !options.numbers})}>
                    <Checkbox 
                      id="numbers" 
                      checked={options.numbers} 
                      onCheckedChange={(checked) => setOptions({ ...options, numbers: !!checked })}
                    />
                    <Label htmlFor="numbers" className="flex-1 cursor-pointer">Numbers (0-9)</Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => setOptions({...options, symbols: !options.symbols})}>
                    <Checkbox 
                      id="symbols" 
                      checked={options.symbols} 
                      onCheckedChange={(checked) => setOptions({ ...options, symbols: !!checked })}
                    />
                    <Label htmlFor="symbols" className="flex-1 cursor-pointer">Symbols (!@#$%^)</Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <AdPlaceholder size="banner" className="my-8" />

          <article className="prose prose-slate max-w-none">
            <h2 className="text-2xl font-bold">Why Secure Passwords Matter</h2>
            <p>
              In 2026, cybersecurity is more critical than ever. With the rise of advanced brute-force attacks and AI-driven credential stuffing, having a "strong" password is the first line of defense for your digital identity. 
            </p>
            <h3 className="text-xl font-semibold mt-6">How to Create a Strong Password</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Length is key:</strong> Aim for at least 12-16 characters. Every additional character exponentially increases the time required for a computer to crack it.</li>
              <li><strong>Diversity:</strong> Mix uppercase, lowercase, numbers, and symbols to avoid predictable patterns.</li>
              <li><strong>No personal info:</strong> Avoid birthdays, pet names, or common words found in the dictionary.</li>
              <li><strong>Use a Password Manager:</strong> Don't try to memorize complex passwords. Use a reputable password manager to store them securely.</li>
            </ul>
          </article>
        </div>

        <aside className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">1</div>
                <p>Longer passwords (16+ chars) are significantly harder to crack using modern hardware.</p>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">2</div>
                <p>Using symbols like #, $, and % adds an extra layer of complexity to your credentials.</p>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">3</div>
                <p>Change your critical passwords at least twice a year for maximum security.</p>
              </div>
            </CardContent>
          </Card>

          <AdPlaceholder size="rectangle" />
          
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-bold text-xl">Stay Protected</h3>
              <p className="text-sm opacity-90">This tool uses your browser's cryptographically strong random number generator (window.crypto) to ensure absolute randomness.</p>
              <div className="pt-2">
                <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                  100% Client-Side
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
