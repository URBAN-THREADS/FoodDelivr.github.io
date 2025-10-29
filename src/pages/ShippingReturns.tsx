import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Truck, Clock, MapPin, RefreshCw } from "lucide-react";

const ShippingReturns = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Shipping & Returns</h1>
          <p className="text-muted-foreground text-lg">Everything you need to know about delivery and returns</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Truck className="h-8 w-8 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold mb-2">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">30-45 min delivery time</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold mb-2">Quick Pickup</h3>
                <p className="text-sm text-muted-foreground">Ready in 15-20 minutes</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold mb-2">Track Order</h3>
                <p className="text-sm text-muted-foreground">Real-time tracking</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <RefreshCw className="h-8 w-8 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold mb-2">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">Hassle-free process</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-8 prose prose-sm max-w-none">
              <h2 className="text-2xl font-bold mb-4">Delivery Information</h2>
              
              <h3 className="text-xl font-semibold mb-3">Delivery Hours</h3>
              <p className="text-muted-foreground mb-4">
                Monday - Friday: 10:00 AM - 9:00 PM<br />
                Saturday - Sunday: 9:00 AM - 10:00 PM
              </p>

              <h3 className="text-xl font-semibold mb-3">Delivery Areas</h3>
              <p className="text-muted-foreground mb-4">
                We currently deliver within a 5-mile radius of our store locations. Enter your 
                address during checkout to confirm delivery availability in your area.
              </p>

              <h3 className="text-xl font-semibold mb-3">Delivery Fees</h3>
              <p className="text-muted-foreground mb-4">
                • Orders under $20: $3.99 delivery fee<br />
                • Orders $20-$40: $2.99 delivery fee<br />
                • Orders over $40: FREE delivery
              </p>

              <h3 className="text-xl font-semibold mb-3">Estimated Delivery Time</h3>
              <p className="text-muted-foreground mb-4">
                Standard delivery takes 30-45 minutes from order confirmation. During peak hours 
                (12:00 PM - 2:00 PM and 6:00 PM - 8:00 PM), delivery may take up to 60 minutes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8 prose prose-sm max-w-none">
              <h2 className="text-2xl font-bold mb-4">Pickup Information</h2>
              
              <h3 className="text-xl font-semibold mb-3">Pickup Locations</h3>
              <p className="text-muted-foreground mb-4">
                FreshBite Main Store<br />
                123 Food Street, Culinary District, FD 12345
              </p>

              <h3 className="text-xl font-semibold mb-3">Pickup Process</h3>
              <p className="text-muted-foreground mb-4">
                1. Select "Pick Up" as your service type during checkout<br />
                2. Choose your preferred pickup time<br />
                3. Receive confirmation when your order is ready<br />
                4. Show your order number at the pickup counter
              </p>

              <h3 className="text-xl font-semibold mb-3">Pickup Time Slots</h3>
              <p className="text-muted-foreground mb-4">
                Orders are typically ready 15-20 minutes after placement. You can select a specific 
                time slot up to 2 hours in advance during checkout.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8 prose prose-sm max-w-none">
              <h2 className="text-2xl font-bold mb-4">Returns & Refunds</h2>
              
              <h3 className="text-xl font-semibold mb-3">Quality Guarantee</h3>
              <p className="text-muted-foreground mb-4">
                We stand behind the quality of our food. If you're not satisfied with your order, 
                please contact us within 1 hour of delivery or pickup for a resolution.
              </p>

              <h3 className="text-xl font-semibold mb-3">Refund Policy</h3>
              <p className="text-muted-foreground mb-4">
                • Order cancellations within 5 minutes: Full refund<br />
                • Quality issues: Full refund or replacement<br />
                • Missing items: Refund for missing items<br />
                • Delivery issues: Partial or full refund based on circumstances
              </p>

              <h3 className="text-xl font-semibold mb-3">How to Request a Refund</h3>
              <p className="text-muted-foreground mb-4">
                1. Contact our customer service within 1 hour of receiving your order<br />
                2. Provide your order number and details of the issue<br />
                3. We may request photos of the food if there's a quality concern<br />
                4. Refunds are processed within 5-7 business days
              </p>

              <h3 className="text-xl font-semibold mb-3">Contact Customer Service</h3>
              <p className="text-muted-foreground">
                Phone: +1 (555) 123-4567<br />
                Email: support@freshbite.com<br />
                Live Chat: Available on our website during business hours
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ShippingReturns;
