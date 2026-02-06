import { SEOHead } from "@/components/SEOHead";
import { Scale, ShieldCheck, AlertCircle, FileText } from "lucide-react";

export default function Terms() {
  const lastUpdated = "February 4, 2026";

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Terms and Conditions - UtilityHub"
        description="Please read our terms and conditions carefully before using our online tools and services."
        keywords="terms of service, legal, utilityhub terms, user agreement"
      />

      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-3xl mx-auto">
          <header className="mb-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
              <Scale className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              Terms and Conditions
            </h1>
            <p className="text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
          </header>

          <div className="prose prose-slate max-w-none space-y-12">
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground m-0">1. Acceptance of Terms</h2>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                By accessing and using UtilityHub (the "Website"), you agree to be bound by these terms and conditions. If you do not agree with any part of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.
              </p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground m-0">2. Use License</h2>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                Permission is granted to temporarily use the tools and services on UtilityHub for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground/80">
                <li>Modify or copy the materials;</li>
                <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                <li>Attempt to decompile or reverse engineer any software contained on the Website;</li>
                <li>Remove any copyright or other proprietary notations from the materials; or</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground m-0">3. Disclaimer</h2>
              </div>
              <div className="bg-muted/50 p-6 rounded-xl border border-border">
                <p className="text-foreground/80 italic leading-relaxed m-0">
                  The materials on UtilityHub are provided on an 'as is' basis. UtilityHub makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">4. Limitations</h2>
              <p className="text-foreground/80 leading-relaxed">
                In no event shall UtilityHub or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Website, even if UtilityHub or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">5. Accuracy of Materials</h2>
              <p className="text-foreground/80 leading-relaxed">
                The materials appearing on UtilityHub could include technical, typographical, or photographic errors. UtilityHub does not warrant that any of the materials on its website are accurate, complete or current. We may make changes to the materials contained on the Website at any time without notice.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">6. Links</h2>
              <p className="text-foreground/80 leading-relaxed">
                UtilityHub has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by UtilityHub of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">7. Modifications</h2>
              <p className="text-foreground/80 leading-relaxed">
                UtilityHub may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">8. Governing Law</h2>
              <p className="text-foreground/80 leading-relaxed">
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which our company operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
              </p>
            </section>

            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground text-center">
                &copy; 2026 UtilityHub. All rights reserved. Professional tools for a modern web.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
