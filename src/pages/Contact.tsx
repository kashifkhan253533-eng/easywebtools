import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageSquare, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEOHead } from '@/components/SEOHead';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate API call
    console.log('Contact form submission:', data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Contact Us | SmartTools Hub"
        description="Get in touch with the SmartTools Hub team. We're here to help with any questions, feedback, or support requests regarding our online tools."
        keywords="contact us, support, feedback, customer service, help desk"
      />

      {/* Top Ad Unit */}
      <div className="container mx-auto px-4 py-6 flex justify-center">
        <AdPlaceholder size="leaderboard" className="max-w-full" />
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            >
              Get in Touch
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Have a question about our tools or want to suggest a new feature? 
              We'd love to hear from you. Our team usually responds within 24 hours.
            </motion.p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <Card className="border-none shadow-none bg-accent/30">
                <CardHeader>
                  <CardTitle className="text-xl">Contact Information</CardTitle>
                  <CardDescription>Direct ways to reach us</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email Us</p>
                      <p className="text-sm text-muted-foreground">support@smarttoolshub.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Call Support</p>
                      <p className="text-sm text-muted-foreground">+1 (555) 000-2026</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Our Office</p>
                      <p className="text-sm text-muted-foreground">
                        123 Digital Nomad Ave,<br />
                        Tech District, CA 94103
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Social Media</p>
                      <p className="text-sm text-muted-foreground">@smarttoolshub</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="hidden lg:block">
                <AdPlaceholder size="rectangle" />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <Card className="border border-border">
                      <CardHeader>
                        <CardTitle className="text-2xl">Send us a Message</CardTitle>
                        <CardDescription>
                          Fill out the form below and we'll get back to you as soon as possible.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <Label htmlFor="name">Your Name</Label>
                              <Input 
                                id="name" 
                                placeholder="John Doe" 
                                {...register('name')} 
                                className={errors.name ? 'border-destructive' : ''}
                              />
                              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email Address</Label>
                              <Input 
                                id="email" 
                                type="email" 
                                placeholder="john@example.com" 
                                {...register('email')} 
                                className={errors.email ? 'border-destructive' : ''}
                              />
                              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input 
                              id="subject" 
                              placeholder="How can we help you?" 
                              {...register('subject')} 
                              className={errors.subject ? 'border-destructive' : ''}
                            />
                            {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="message">Your Message</Label>
                            <Textarea 
                              id="message" 
                              placeholder="Tell us more about your inquiry..." 
                              className={`min-h-[150px] ${errors.message ? 'border-destructive' : ''}`}
                              {...register('message')}
                            />
                            {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                          </div>

                          <Button 
                            type="submit" 
                            className="w-full h-12 text-base font-semibold transition-all hover:scale-[1.01]"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <span className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                                Sending...
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                <Send className="w-4 h-4" />
                                Send Message
                              </span>
                            )}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center p-12 bg-accent/20 rounded-2xl border-2 border-dashed border-primary/20 text-center"
                  >
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Message Sent Successfully!</h2>
                    <p className="text-muted-foreground mb-8 max-w-md">
                      Thank you for reaching out. We've received your message and our team will get back to you shortly.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsSubmitted(false)}
                      className="flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Ad Unit */}
          <div className="mt-16 flex justify-center">
            <AdPlaceholder size="banner" />
          </div>

          {/* FAQ Preview or Secondary Info */}
          <div className="mt-20 pt-16 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-bold mb-4">Support Hours</h3>
                <p className="text-muted-foreground">
                  Our technical support team is available Monday through Friday, 9:00 AM to 6:00 PM EST.
                  For urgent security concerns, please use the subject line "URGENT SECURITY".
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Partnership Inquiries</h3>
                <p className="text-muted-foreground">
                  Interested in integrating our tools into your platform or exploring a partnership? 
                  Email us at <span className="text-primary font-medium">partners@smarttoolshub.com</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 SmartTools Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}
