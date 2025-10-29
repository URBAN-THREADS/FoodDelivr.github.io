import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Clock, ShoppingBag, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Home = () => {
  const featuredItems = [
    {
      id: 1,
      name: "Signature Veggie Bowl",
      description: "Fresh vegetables with our special sauce",
      price: "$12.99",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
      badge: "Popular"
    },
    {
      id: 2,
      name: "Asian Fusion Noodles",
      description: "Traditional flavors with a modern twist",
      price: "$14.99",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
      badge: "New"
    },
    {
      id: 3,
      name: "Plant-Based Burger",
      description: "Juicy patty with premium toppings",
      price: "$13.99",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
      badge: "Bestseller"
    },
    {
      id: 4,
      name: "Mediterranean Wrap",
      description: "Packed with flavor and nutrition",
      price: "$11.99",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop",
      badge: "Healthy"
    }
  ];

  const promotions = [
    {
      title: "Family Bundle Special",
      description: "Save $15 on orders above $50",
      badge: "Limited Time",
      bgColor: "bg-gradient-to-br from-accent/20 to-accent/5"
    },
    {
      title: "Weekend Delight",
      description: "Buy 2 Get 1 Free on selected items",
      badge: "Weekends Only",
      bgColor: "bg-gradient-to-br from-primary/20 to-primary/5"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
              <Badge className="w-fit bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">
                <Sparkles className="h-3 w-3 mr-1" />
                Now Open Daily
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Fresh, Healthy Meals
                <span className="text-primary block">Delivered Fast</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                Experience the perfect blend of taste and nutrition. Order now and enjoy restaurant-quality meals at your convenience.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                    Order Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/promotions">
                  <Button size="lg" variant="outline">
                    View Promotions
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="h-8 w-8 rounded-full bg-primary/20 border-2 border-background" />
                    <div className="h-8 w-8 rounded-full bg-accent/20 border-2 border-background" />
                    <div className="h-8 w-8 rounded-full bg-primary/30 border-2 border-background" />
                  </div>
                  <span className="text-sm font-medium">5000+ Happy Customers</span>
                </div>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right duration-700">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=800&fit=crop" 
                  alt="Fresh healthy food"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-xl border animate-in fade-in zoom-in duration-700 delay-300">
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-primary" />
                  <div>
                    <p className="font-semibold">30 Min Delivery</p>
                    <p className="text-sm text-muted-foreground">On average</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotions Preview */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Special Offers</h2>
              <p className="text-muted-foreground">Don't miss out on our exclusive deals</p>
            </div>
            <Link to="/promotions">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {promotions.map((promo, index) => (
              <Card key={index} className={`${promo.bgColor} border-none hover:scale-105 transition-transform duration-300 cursor-pointer`}>
                <CardContent className="p-6">
                  <Badge className="mb-3">{promo.badge}</Badge>
                  <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                  <p className="text-muted-foreground mb-4">{promo.description}</p>
                  <Button variant="default">
                    Order Now
                    <ShoppingBag className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Customer Favorites</h2>
            <p className="text-muted-foreground">Try our most loved dishes</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 right-3 bg-accent">
                    {item.badge}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{item.price}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{item.rating}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/menu">
              <Button size="lg" variant="outline">
                View Full Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
