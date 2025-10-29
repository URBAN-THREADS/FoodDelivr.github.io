import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const TermsOfService = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground text-lg">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-8 prose prose-sm max-w-none">
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-6">
              By accessing and using FreshBite's services, you accept and agree to be bound by the 
              terms and provisions of this agreement. If you do not agree to these terms, please 
              do not use our services.
            </p>

            <h2 className="text-2xl font-bold mb-4">2. Use of Services</h2>
            <p className="text-muted-foreground mb-6">
              You agree to use our services only for lawful purposes and in accordance with these 
              Terms. You are responsible for maintaining the confidentiality of your account 
              information and for all activities that occur under your account.
            </p>

            <h2 className="text-2xl font-bold mb-4">3. Orders and Payments</h2>
            <p className="text-muted-foreground mb-6">
              All orders are subject to acceptance and availability. We reserve the right to refuse 
              any order. Prices are subject to change without notice. Payment must be received 
              before orders are processed. We accept various payment methods as indicated on our platform.
            </p>

            <h2 className="text-2xl font-bold mb-4">4. Delivery and Pickup</h2>
            <p className="text-muted-foreground mb-6">
              Delivery times are estimates and not guaranteed. We are not liable for delays caused 
              by circumstances beyond our control. For pickup orders, you must collect your order 
              within the specified time window. Uncollected orders may be disposed of without refund.
            </p>

            <h2 className="text-2xl font-bold mb-4">5. Cancellations and Refunds</h2>
            <p className="text-muted-foreground mb-6">
              Orders can be cancelled within 5 minutes of placement for a full refund. After this 
              period, cancellations may not be possible as food preparation may have begun. Refunds 
              for cancelled orders will be processed within 5-7 business days.
            </p>

            <h2 className="text-2xl font-bold mb-4">6. Food Quality and Safety</h2>
            <p className="text-muted-foreground mb-6">
              We are committed to providing high-quality, safe food. However, we cannot guarantee 
              that our products are suitable for people with specific allergies or dietary restrictions. 
              Please inform us of any allergies or dietary requirements when placing your order.
            </p>

            <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
            <p className="text-muted-foreground mb-6">
              All content on our platform, including text, graphics, logos, and images, is the 
              property of FreshBite and is protected by copyright and trademark laws. You may not 
              reproduce, distribute, or create derivative works without our permission.
            </p>

            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-6">
              FreshBite shall not be liable for any indirect, incidental, special, or consequential 
              damages arising from your use of our services. Our total liability shall not exceed 
              the amount you paid for the specific order in question.
            </p>

            <h2 className="text-2xl font-bold mb-4">9. Modifications to Terms</h2>
            <p className="text-muted-foreground mb-6">
              We reserve the right to modify these Terms at any time. Changes will be effective 
              immediately upon posting on our website. Your continued use of our services after 
              changes are posted constitutes your acceptance of the modified Terms.
            </p>

            <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
            <p className="text-muted-foreground">
              For questions about these Terms of Service, please contact us at:<br />
              Email: legal@freshbite.com<br />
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

export default TermsOfService;
