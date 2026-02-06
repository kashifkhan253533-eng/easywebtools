import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Info, Scale, ArrowRight, RefreshCcw, CheckCircle2 } from 'lucide-react';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type UnitType = 'metric' | 'imperial';

interface BMIResult {
  score: number;
  category: string;
  color: string;
  range: string;
  message: string;
}

export default function BMICalculator() {
  const [unit, setUnit] = useLocalStorage<UnitType>('bmi-unit', 'metric');
  const [weight, setWeight] = useLocalStorage<string>('bmi-weight', '');
  const [heightCm, setHeightCm] = useLocalStorage<string>('bmi-height-cm', '');
  const [heightFt, setHeightFt] = useLocalStorage<string>('bmi-height-ft', '');
  const [heightIn, setHeightIn] = useLocalStorage<string>('bmi-height-in', '');

  const result = useMemo((): BMIResult | null => {
    let bmi = 0;
    const w = parseFloat(weight);

    if (unit === 'metric') {
      const h = parseFloat(heightCm) / 100;
      if (w > 0 && h > 0) {
        bmi = w / (h * h);
      }
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const hInches = ft * 12 + inch;
      if (w > 0 && hInches > 0) {
        bmi = (w / (hInches * hInches)) * 703;
      }
    }

    if (bmi <= 0) return null;

    if (bmi < 18.5) {
      return {
        score: parseFloat(bmi.toFixed(1)),
        category: 'Underweight',
        color: 'text-blue-500',
        range: '< 18.5',
        message: 'You are in the underweight range. It is recommended to consult with a healthcare provider regarding a healthy weight for your height.',
      };
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      return {
        score: parseFloat(bmi.toFixed(1)),
        category: 'Normal weight',
        color: 'text-green-500',
        range: '18.5 – 24.9',
        message: 'Congratulations! You are within the healthy weight range for your height. Maintain a balanced diet and regular exercise.',
      };
    } else if (bmi >= 25 && bmi <= 29.9) {
      return {
        score: parseFloat(bmi.toFixed(1)),
        category: 'Overweight',
        color: 'text-yellow-500',
        range: '25.0 – 29.9',
        message: 'You are slightly above the healthy weight range. Small lifestyle changes like increasing physical activity can help.',
      };
    } else {
      return {
        score: parseFloat(bmi.toFixed(1)),
        category: 'Obesity',
        color: 'text-destructive',
        range: '≥ 30.0',
        message: 'Your weight is in the obese category. Consider consulting a healthcare professional to develop a personalized wellness plan.',
      };
    }
  }, [unit, weight, heightCm, heightFt, heightIn]);

  const handleReset = () => {
    setWeight('');
    setHeightCm('');
    setHeightFt('');
    setHeightIn('');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <SEOHead 
        title="BMI Calculator - Accurate Body Mass Index Tool (2026)"
        description="Calculate your Body Mass Index (BMI) instantly with our free tool. Supports Metric and Imperial units with health category visualization and expert advice."
        keywords="BMI calculator, body mass index, health tool, weight calculator, obesity chart, fitness tracking"
      />

      <header className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3">
            <Calculator className="w-10 h-10 text-primary" />
            BMI Calculator
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Calculate your Body Mass Index (BMI) to determine if your weight is in a healthy range for your height.
          </p>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <Card className="border-border shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl">Your Measurements</CardTitle>
                <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground hover:text-primary">
                  <RefreshCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
              <CardDescription>Enter your details below to see your results.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs value={unit} onValueChange={(v) => setUnit(v as UnitType)} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="metric">Metric (kg/cm)</TabsTrigger>
                  <TabsTrigger value="imperial">Imperial (lb/in)</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="space-y-4">
                {unit === 'metric' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="height-cm">Height (cm)</Label>
                      <Input
                        id="height-cm"
                        type="number"
                        placeholder="e.g. 175"
                        value={heightCm}
                        onChange={(e) => setHeightCm(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weight-kg">Weight (kg)</Label>
                      <Input
                        id="weight-kg"
                        type="number"
                        placeholder="e.g. 70"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="height-ft">Height (ft)</Label>
                        <Input
                          id="height-ft"
                          type="number"
                          placeholder="ft"
                          value={heightFt}
                          onChange={(e) => setHeightFt(e.target.value)}
                          className="font-mono"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="height-in">Height (in)</Label>
                        <Input
                          id="height-in"
                          type="number"
                          placeholder="in"
                          value={heightIn}
                          onChange={(e) => setHeightIn(e.target.value)}
                          className="font-mono"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weight-lb">Weight (lb)</Label>
                      <Input
                        id="weight-lb"
                        type="number"
                        placeholder="e.g. 150"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <AdPlaceholder size="banner" />
              </div>
            </CardContent>
          </Card>

          <section className="mt-8 space-y-4">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                What is BMI?
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Body Mass Index (BMI) is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults. It is defined as the weight in kilograms divided by the square of the height in metres (kg/m²).
              </p>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                {[ 
                  { label: 'Underweight', val: '< 18.5', color: 'bg-blue-500' },
                  { label: 'Healthy', val: '18.5 - 24.9', color: 'bg-green-500' },
                  { label: 'Overweight', val: '25 - 29.9', color: 'bg-yellow-500' },
                  { label: 'Obese', val: '≥ 30', color: 'bg-destructive' }
                ].map((item) => (
                  <div key={item.label} className="text-center p-2 rounded-lg bg-muted/50">
                    <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${item.color}`} />
                    <div className="text-xs font-medium">{item.label}</div>
                    <div className="text-[10px] text-muted-foreground">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            key={result ? result.score : 'empty'}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-full"
          >
            <Card className="h-full border-border shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col">
              <CardHeader className="bg-primary/5 pb-8">
                <CardTitle className="text-center">Your BMI Results</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col items-center justify-center p-8">
                {result ? (
                  <div className="w-full space-y-8 text-center">
                    <div className="relative">
                      <div className="text-6xl font-bold tracking-tighter text-foreground">
                        {result.score}
                      </div>
                      <div className={`text-xl font-semibold mt-2 ${result.color}`}>
                        {result.category}
                      </div>
                    </div>

                    <div className="w-full h-4 bg-muted rounded-full relative overflow-hidden">
                      <div 
                        className={`absolute top-0 left-0 h-full transition-all duration-1000 ease-out ${result.color.replace('text-', 'bg-')}`}
                        style={{ width: `${Math.min(Math.max((result.score / 40) * 100, 5), 100)}%` }}
                      />
                    </div>

                    <div className="bg-background p-4 rounded-xl border border-border">
                      <p className="text-sm text-muted-foreground italic">
                        "{result.message}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-muted/30">
                        <Scale className="w-5 h-5 mx-auto mb-2 text-primary" />
                        <div className="text-xs text-muted-foreground">Ideal Range</div>
                        <div className="font-semibold">18.5 – 24.9</div>
                      </div>
                      <div className="p-4 rounded-lg bg-muted/30">
                        <CheckCircle2 className="w-5 h-5 mx-auto mb-2 text-primary" />
                        <div className="text-xs text-muted-foreground">Category Range</div>
                        <div className="font-semibold">{result.range}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto">
                      <Calculator className="w-10 h-10 text-muted-foreground/50" />
                    </div>
                    <p className="text-muted-foreground">
                      Enter your height and weight to calculate your results.
                    </p>
                  </div>
                )}
              </CardContent>
              <div className="p-6 border-t border-border bg-muted/20">
                <AdPlaceholder size="rectangle" />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <section className="mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-6">Why Track Your BMI?</h2>
            <ul className="space-y-4">
              {[ 
                "Monitor long-term health trends and body composition changes.",
                "Identify potential health risks associated with obesity or underweight.",
                "Use as a baseline for fitness and nutritional goals.",
                "Professional standard used by doctors and health organizations worldwide."
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-4 rounded-lg border-l-4 border-primary bg-primary/5">
              <p className="text-sm italic">
                <strong>Note:</strong> BMI is a general screening tool and does not directly measure body fat. It may not be accurate for athletes, elderly individuals, or pregnant women.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-video rounded-2xl bg-muted overflow-hidden relative border border-border">
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 font-bold text-xl uppercase tracking-widest">
                BMI Visualization Chart
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
                <div className="flex justify-between text-xs font-mono uppercase text-muted-foreground">
                  <span>15</span>
                  <span>20</span>
                  <span>25</span>
                  <span>30</span>
                  <span>35</span>
                  <span>40+</span>
                </div>
                <div className="h-12 w-full flex rounded-lg overflow-hidden border border-border shadow-inner">
                  <div className="h-full bg-blue-400/80 w-[20%]" />
                  <div className="h-full bg-green-400/80 w-[25%]" />
                  <div className="h-full bg-yellow-400/80 w-[15%]" />
                  <div className="h-full bg-orange-400/80 w-[20%]" />
                  <div className="h-full bg-red-400/80 w-[20%]" />
                </div>
                <div className="flex justify-around text-[10px] text-muted-foreground font-medium">
                  <span>Underweight</span>
                  <span>Normal</span>
                  <span>Overweight</span>
                  <span>Obese</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-16">
        <AdPlaceholder size="leaderboard" />
      </div>
    </div>
  );
}
