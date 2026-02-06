import React, { useState, useMemo } from 'react';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { 
  Calculator, 
  DollarSign, 
  Percent, 
  Calendar, 
  Info, 
  ArrowRight, 
  TrendingUp, 
  PieChart as PieChartIcon,
  Table as TableIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function LoanCalculator() {
  const [amount, setAmount] = useLocalStorage<number>('loan_amount', 50000);
  const [rate, setRate] = useLocalStorage<number>('loan_rate', 7.5);
  const [tenure, setTenure] = useLocalStorage<number>('loan_tenure', 5);
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');
  const [showAmortization, setShowAmortization] = useState(false);

  const results = useMemo(() => {
    const p = amount;
    const r = rate / 12 / 100;
    const n = tenureType === 'years' ? tenure * 12 : tenure;

    if (r === 0) {
      const emi = p / n;
      return {
        emi,
        totalPayment: p,
        totalInterest: 0,
        monthlyBreakdown: Array.from({ length: n }, (_, i) => ({
          month: i + 1,
          payment: emi,
          principal: emi,
          interest: 0,
          balance: p - emi * (i + 1)
        }))
      };
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    let balance = p;
    const monthlyBreakdown = [];
    for (let i = 1; i <= n; i++) {
      const interest = balance * r;
      const principal = emi - interest;
      balance -= principal;
      monthlyBreakdown.push({
        month: i,
        payment: emi,
        principal,
        interest,
        balance: Math.max(0, balance)
      });
    }

    return {
      emi,
      totalPayment,
      totalInterest,
      monthlyBreakdown
    };
  }, [amount, rate, tenure, tenureType]);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <SEOHead 
        title="Loan EMI Calculator | Calculate Monthly Payments & Interest"
        description="Free online loan calculator to estimate your monthly EMI, total interest, and total repayment. Works for home, car, and personal loans with a detailed amortization schedule."
        keywords="loan calculator, emi calculator, mortgage calculator, monthly payments, amortization schedule, loan interest calculator"
      />

      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4">
          <Calculator className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Loan EMI Calculator</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Plan your finances effectively. Enter your loan details to see your monthly payments, total interest costs, and a complete repayment schedule.
        </p>
      </div>

      <AdPlaceholder size="banner" className="mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs Section */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-none shadow-xl shadow-primary/5">
            <CardHeader>
              <CardTitle className="text-xl">Loan Details</CardTitle>
              <CardDescription>Adjust the sliders or type in values</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Loan Amount */}
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">Loan Amount</Label>
                  <div className="flex items-center gap-1 font-mono font-bold text-primary">
                    <DollarSign className="w-4 h-4" />
                    {amount.toLocaleString()}
                  </div>
                </div>
                <Slider 
                  value={[amount]} 
                  max={1000000} 
                  step={1000} 
                  onValueChange={(vals) => setAmount(vals[0])} 
                />
                <Input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(Number(e.target.value))} 
                  className="mt-2 font-mono"
                />
              </div>

              {/* Interest Rate */}
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">Interest Rate (PA)</Label>
                  <div className="flex items-center gap-1 font-mono font-bold text-primary">
                    {rate}%
                  </div>
                </div>
                <Slider 
                  value={[rate]} 
                  max={30} 
                  step={0.1} 
                  onValueChange={(vals) => setRate(vals[0])} 
                />
                <Input 
                  type="number" 
                  value={rate} 
                  onChange={(e) => setRate(Number(e.target.value))} 
                  className="mt-2 font-mono"
                />
              </div>

              {/* Loan Tenure */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-sm font-medium">Loan Tenure</Label>
                  <div className="flex gap-2">
                    <Button 
                      variant={tenureType === 'years' ? 'default' : 'outline'} 
                      size="sm"
                      onClick={() => setTenureType('years')}
                    >
                      Years
                    </Button>
                    <Button 
                      variant={tenureType === 'months' ? 'default' : 'outline'} 
                      size="sm"
                      onClick={() => setTenureType('months')}
                    >
                      Months
                    </Button>
                  </div>
                </div>
                <Slider 
                  value={[tenure]} 
                  max={tenureType === 'years' ? 30 : 360} 
                  step={1} 
                  onValueChange={(vals) => setTenure(vals[0])} 
                />
                <div className="flex items-center gap-4">
                  <Input 
                    type="number" 
                    value={tenure} 
                    onChange={(e) => setTenure(Number(e.target.value))} 
                    className="font-mono"
                  />
                  <span className="text-sm text-muted-foreground w-20">{tenureType}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <AdPlaceholder size="rectangle" className="mx-auto" />
        </div>

        {/* Results Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-primary text-primary-foreground border-none shadow-lg">
              <CardHeader className="pb-2">
                <CardDescription className="text-primary-foreground/70">Monthly EMI</CardDescription>
                <CardTitle className="text-3xl font-bold">{formatCurrency(results.emi)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-primary-foreground/60 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Every month for {tenure} {tenureType}
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader className="pb-2">
                <CardDescription>Total Interest Payable</CardDescription>
                <CardTitle className="text-3xl font-bold text-foreground">{formatCurrency(results.totalInterest)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 bg-muted rounded-full overflow-hidden flex">
                    <div 
                      className="bg-primary h-full" 
                      style={{ width: `${(amount / results.totalPayment) * 100}%` }}
                    />
                    <div 
                      className="bg-orange-500 h-full" 
                      style={{ width: `${(results.totalInterest / results.totalPayment) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Total Repayment Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between gap-8">
                <div className="space-y-4 flex-1">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Principal Amount</span>
                    <span className="font-semibold">{formatCurrency(amount)}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-muted-foreground">Total Interest</span>
                    <span className="font-semibold text-orange-600">{formatCurrency(results.totalInterest)}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="font-bold">Total Amount</span>
                    <span className="font-bold text-primary">{formatCurrency(results.totalPayment)}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-center p-4 bg-muted/30 rounded-2xl">
                  <div className="text-center">
                    <PieChartIcon className="w-12 h-12 mx-auto mb-2 text-primary/40" />
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Interest to Principal Ratio</p>
                    <p className="text-2xl font-bold">
                      {((results.totalInterest / amount) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full flex items-center gap-2" 
                onClick={() => setShowAmortization(!showAmortization)}
              >
                {showAmortization ? 'Hide' : 'Show'} Amortization Schedule
                <TableIcon className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Amortization Table */}
      {showAmortization && (
        <div className="mt-12 overflow-x-auto">
          <Card className="border-none shadow-2xl">
            <CardHeader>
              <CardTitle>Repayment Schedule</CardTitle>
              <CardDescription>Monthly breakdown of your loan repayment</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead>Principal (A)</TableHead>
                    <TableHead>Interest (B)</TableHead>
                    <TableHead>Total Payment (A+B)</TableHead>
                    <TableHead>Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.monthlyBreakdown.slice(0, 12).map((row) => (
                    <TableRow key={row.month}>
                      <TableCell className="font-medium">{row.month}</TableCell>
                      <TableCell>{formatCurrency(row.principal)}</TableCell>
                      <TableCell className="text-orange-600">{formatCurrency(row.interest)}</TableCell>
                      <TableCell>{formatCurrency(row.payment)}</TableCell>
                      <TableCell className="font-mono">{formatCurrency(row.balance)}</TableCell>
                    </TableRow>
                  ))}
                  {results.monthlyBreakdown.length > 12 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground italic py-4">
                        Showing first 12 months. {results.monthlyBreakdown.length - 12} more months remaining.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Information Content Section for SEO */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 border-t pt-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Understanding Your Loan EMI</h2>
          <p className="text-muted-foreground">
            EMI stands for Equated Monthly Installment. It is a fixed payment amount made by a borrower to a lender at a specified date each calendar month.
          </p>
          <div className="bg-accent p-6 rounded-2xl">
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" />
              The EMI Formula
            </h3>
            <code className="text-sm block bg-background p-3 rounded border font-mono">
              E = P × r × (1 + r)^n / ((1 + r)^n - 1)
            </code>
            <p className="text-xs mt-3 text-muted-foreground">
              Where <strong>P</strong> is Principal, <strong>r</strong> is Monthly Interest Rate, and <strong>n</strong> is number of installments.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-bold">How to Use This Calculator</h2>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 font-bold text-primary">1</div>
              <p><strong>Enter Loan Amount:</strong> Input the total sum you plan to borrow from the bank or financial institution.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 font-bold text-primary">2</div>
              <p><strong>Set Interest Rate:</strong> Provide the annual interest rate (PA) offered by your lender.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 font-bold text-primary">3</div>
              <p><strong>Choose Tenure:</strong> Specify the duration of the loan in years or months. Longer tenures mean smaller EMIs but higher total interest.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 font-bold text-primary">4</div>
              <p><strong>Review Results:</strong> Instantly see your monthly EMI, total interest, and total repayment amount.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16">
        <AdPlaceholder size="banner" />
      </div>

      <div className="mt-24 text-center space-y-4">
        <h3 className="text-2xl font-bold">Need More Financial Tools?</h3>
        <p className="text-muted-foreground mb-8">Check out our other calculators to help you manage your budget and health.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="outline" asChild>
            <a href="/tools/bmi-calculator" className="flex items-center gap-2">
              BMI Calculator <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/tools/word-counter" className="flex items-center gap-2">
              Word Counter <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
