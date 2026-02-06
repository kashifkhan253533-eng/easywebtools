import { SEOHead } from "@/components/SEOHead";

/**
 * Privacy Policy page for ToolBox 2026.
 * Designed to be fully compliant with Google AdSense policies and 2026 SEO standards.
 */
export default function Privacy() {
  const siteName = "ToolBox 2026";
  const lastUpdated = "February 4, 2026";

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Privacy Policy | ToolBox 2026"
        description="Our Privacy Policy explains how we collect, use, and safeguard your data. ToolBox 2026 is committed to user privacy and transparency."
        keywords="privacy policy, adsense compliant, data protection, gdpr 2026, user privacy"
      />
      
      <main className="container mx-auto px-4 py-12 md:py-24 max-w-4xl">
        <article className="space-y-12">
          <header className="border-b border-border pb-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: {lastUpdated}
            </p>
          </header>

          <section className="space-y-6">
            <p className="text-lg leading-relaxed text-foreground/90">
              At {siteName}, accessible from our main portal, one of our main priorities is the privacy of our visitors. 
              This Privacy Policy document contains types of information that is collected and recorded by {siteName} and how we use it.
            </p>
            <p className="text-foreground/80">
              If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us via our official contact channels.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">Log Files</h2>
            <p className="text-foreground/80 leading-relaxed">
              {siteName} follows a standard procedure of using log files. These files log visitors when they visit websites. 
              All hosting companies do this as part of their analytics. The information collected by log files include 
              internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, 
              referring/exit pages, and possibly the number of clicks. These are not linked to any information that 
              is personally identifiable. The purpose of the information is for analyzing trends, administering the site, 
              tracking users' movement on the website, and gathering demographic information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">Cookies and Web Beacons</h2>
            <p className="text-foreground/80 leading-relaxed">
              Like any other website, {siteName} uses 'cookies'. These cookies are used to store information including 
              visitors' preferences, and the pages on the website that the visitor accessed or visited. The information 
              is used to optimize the users' experience by customizing our web page content based on visitors' browser 
              type and/or other information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">Google DoubleClick DART Cookie</h2>
            <p className="text-foreground/80 leading-relaxed">
              Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve 
              ads to our site visitors based upon their visit to our portal and other sites on the internet. However, 
              visitors may choose to decline the use of DART cookies by visiting the Google ad and content network 
              Privacy Policy at the following URL:
              <a 
                href="https://policies.google.com/technologies/ads" 
                className="text-primary hover:underline ml-1 font-medium" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                https://policies.google.com/technologies/ads
              </a>
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">Third Party Privacy Policies</h2>
            <p className="text-foreground/80 leading-relaxed">
              {siteName}'s Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you 
              to consult the respective Privacy Policies of these third-party ad servers for more detailed information. 
              It may include their practices and instructions about how to opt-out of certain options.
            </p>
            <p className="text-foreground/80">
              You can choose to disable cookies through your individual browser options. To know more detailed 
              information about cookie management with specific web browsers, it can be found at the browsers' 
              respective websites.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">GDPR Data Protection Rights</h2>
            <p className="text-foreground/80 leading-relaxed">
              We would like to make sure you are fully aware of all of your data protection rights. Every user is 
              entitled to the following:
            </p>
            <ul className="list-disc list-inside space-y-3 text-foreground/80 ml-4">
              <li><strong>The right to access</strong> – You have the right to request copies of your personal data.</li>
              <li><strong>The right to rectification</strong> – You have the right to request that we correct any information you believe is inaccurate.</li>
              <li><strong>The right to erasure</strong> – You have the right to request that we erase your personal data, under certain conditions.</li>
              <li><strong>The right to restrict processing</strong> – You have the right to request that we restrict the processing of your personal data.</li>
              <li><strong>The right to object to processing</strong> – You have the right to object to our processing of your personal data.</li>
              <li><strong>The right to data portability</strong> – You have the right to request that we transfer the data that we have collected to another organization.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">Children's Information</h2>
            <p className="text-foreground/80 leading-relaxed">
              Another part of our priority is adding protection for children while using the internet. We encourage 
              parents and guardians to observe, participate in, and/or monitor and guide their online activity.
            </p>
            <p className="text-foreground/80">
              {siteName} does not knowingly collect any Personal Identifiable Information from children under the 
              age of 13. If you think that your child provided this kind of information on our website, we strongly 
              encourage you to contact us immediately and we will do our best efforts to promptly remove such 
              information from our records.
            </p>
          </section>

          <footer className="pt-12 border-t border-border">
            <h2 className="text-2xl font-semibold text-foreground mb-4 tracking-tight">Consent</h2>
            <p className="text-foreground/80 leading-relaxed">
              By using our website, you hereby consent to our Privacy Policy and agree to its 
              <a href="/terms" className="text-primary hover:underline mx-1 font-medium">Terms and Conditions</a>.
            </p>
          </footer>
        </article>
      </main>
    </div>
  );
}
