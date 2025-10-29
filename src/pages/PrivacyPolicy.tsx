import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const PrivacyPolicy = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground text-lg">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-8 prose prose-sm max-w-none">
            <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
            <p className="text-muted-foreground mb-6">
              We collect information that you provide directly to us when you create an account, 
              place an order, or communicate with us. This may include your name, email address, 
              phone number, delivery address, and payment information.
            </p>

            <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-6">
              We use the information we collect to process your orders, provide customer service, 
              send you promotional communications (with your consent), and improve our services. 
              We also use this information to detect and prevent fraud and ensure the security of our platform.
            </p>

            <h2 className="text-2xl font-bold mb-4">3. Information Sharing</h2>
            <p className="text-muted-foreground mb-6">
              We do not sell your personal information to third parties. We may share your information 
              with service providers who help us operate our business, such as payment processors and 
              delivery partners. We may also share information when required by law or to protect our rights.
            </p>

            <h2 className="text-2xl font-bold mb-4">4. Cookies and Tracking</h2>
            <p className="text-muted-foreground mb-6">
              We use cookies and similar tracking technologies to enhance your browsing experience, 
              analyze site traffic, and personalize content. You can control cookies through your 
              browser settings, but some features of our site may not function properly if you disable cookies.
            </p>

            <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
            <p className="text-muted-foreground mb-6">
              We implement reasonable security measures to protect your personal information from 
              unauthorized access, disclosure, or destruction. However, no method of transmission 
              over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground mb-6">
              You have the right to access, correct, or delete your personal information. You may 
              also opt-out of marketing communications at any time. To exercise these rights, 
              please contact us using the information provided below.
            </p>

            <h2 className="text-2xl font-bold mb-4">7. Children's Privacy</h2>
            <p className="text-muted-foreground mb-6">
              Our services are not intended for children under 13 years of age. We do not knowingly 
              collect personal information from children under 13. If you believe we have collected 
              information from a child under 13, please contact us immediately.
            </p>

            <h2 className="text-2xl font-bold mb-4">8. Changes to This Policy</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes 
              by posting the new policy on this page and updating the "Last updated" date.
            </p>

            <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have any questions about this Privacy Policy, please contact us at:<br />
              Email: privacy@freshbite.com<br />
              Phone: +1 (555) 123-4567<br />
              Address: 123 Food Street, Culinary District, FD 12345
            </p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
