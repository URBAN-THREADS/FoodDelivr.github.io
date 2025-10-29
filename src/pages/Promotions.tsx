import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Percent, Gift, Clock, Tag, ShoppingBag, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Promotions = () => {
  const activePromotions = [
    {
      id: 1,
      title: "Family Bundle Special",
      description: "Order 4 or more set meals and save $15 on your total order",
      terms: "Valid until December 31, 2025",
      discount: "Save $15",
      code: "FAMILY15",
      icon: Gift,
      color: "from-accent/20 to-accent/5",
      badge: "Popular"
    },
    {
      id: 2,
      title: "Weekend Warrior",
      description: "Buy 2 Get 1 Free on all beverages every Saturday and Sunday",
      terms: "Valid on weekends only",
      discount: "Buy 2 Get 1",
      code: "WEEKEND",
      icon: Sparkles,
      color: "from-primary/20 to-primary/5",
      badge: "Weekends"
    },
    {
      id: 3,
      title: "Lunch Hour Deal",
      description: "20% off on all noodle dishes from 11 AM to 2 PM",
      terms: "Monday to Friday, lunch hours only",
      discount: "20% OFF",
      code: "LUNCH20",
      icon: Clock,
      color: "from-accent/15 to-primary/10",
      badge: "Limited Time"
    },
    {
      id: 4,
      title: "First Order Bonus",
      description: "New customers get $10 off on orders above $30",
      terms: "For new customers only, one-time use",
      discount: "$10 OFF",
      code: "WELCOME10",
      icon: Tag,
      color: "from-primary/15 to-accent/10",
      badge: "New"
    },
    {
      id: 5,
      title: "Student Special",
      description: "15% discount for students with valid ID",
      terms: "Show valid student ID at pickup",
      discount: "15% OFF",
      code: "STUDENT15",
      icon: Percent,
      color: "from-accent/20 to-primary/5",
      badge: "Students"
    },
    {
      id: 6,
      title: "Monthly Subscriber",
      description: "Subscribe to our monthly plan and get 25% off every order",
      terms: "Requires monthly subscription",
      discount: "25% OFF",
      code: "SUBSCRIBE",
      icon: Gift,
      color: "from-primary/20 to-accent/5",
      badge: "VIP"
    }
  ];

  const seasonalOffers = [
    {
      title: "Spring Festival Menu",
      description: "Try our limited-time seasonal dishes celebrating traditional flavors",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
      badge: "Seasonal"
    },
    {
      title: "Catering Packages",
      description: "Perfect for 10+ people. Special rates for office lunches and events",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop",
      badge: "Catering"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">
            <Sparkles className="h-3 w-3 mr-1" />
            Limited Time Offers
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Special Promotions</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Save more on your favorite meals with our exclusive deals and promotions
          </p>
        </div>
      </section>

      {/* Active Promotions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Active Promotions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activePromotions.map((promo) => {
              const Icon = promo.icon;
              return (
                <Card 
                  key={promo.id} 
                  className={`bg-gradient-to-br ${promo.color} border-none hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/80">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="secondary">{promo.badge}</Badge>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{promo.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{promo.description}</p>
                    <div className="flex items-center justify-between mb-4 p-3 bg-background/60 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Promo Code</p>
                        <p className="font-mono font-bold text-primary">{promo.code}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground mb-1">Discount</p>
                        <p className="font-bold text-accent">{promo.discount}</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">{promo.terms}</p>
                    <Button className="w-full">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Use This Offer
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seasonal Offers */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Seasonal Offers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {seasonalOffers.map((offer, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div className="relative overflow-hidden">
                  <img 
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 right-4 bg-accent">
                    {offer.badge}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-muted-foreground mb-4">{offer.description}</p>
                  <Button variant="default">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Card className="bg-secondary/50">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">Terms & Conditions</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Promotions cannot be combined unless stated otherwise</li>
                <li>• Promo codes are valid for the period specified in the offer</li>
                <li>• Management reserves the right to modify or cancel promotions at any time</li>
                <li>• Some restrictions may apply to certain menu items</li>
                <li>• One promo code per transaction unless otherwise specified</li>
                <li>• Discount amounts are calculated before taxes and service fees</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Promotions;
