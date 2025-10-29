import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Heart, Users, Award, Clock, MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: "Fresh Ingredients",
      description: "We source only the freshest, highest quality ingredients from local farms"
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every dish is prepared with care and passion by our experienced chefs"
    },
    {
      icon: Users,
      title: "Community First",
      description: "We're committed to serving our community and giving back"
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Award-winning cuisine recognized for excellence and innovation"
    }
  ];

  const milestones = [
    { year: "2018", event: "FreshBite Founded", description: "Started with a small kitchen and big dreams" },
    { year: "2019", event: "First Award", description: "Best New Restaurant in the city" },
    { year: "2021", event: "Multiple Locations", description: "Expanded to serve more communities" },
    { year: "2023", event: "5000+ Happy Customers", description: "Grateful for our growing family" },
    { year: "2024", event: "Online Ordering Launch", description: "Making fresh food more accessible" }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">
              <Heart className="h-3 w-3 mr-1" />
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Bringing Fresh, Healthy Food to Your Table
            </h1>
            <p className="text-lg text-muted-foreground">
              Since 2018, we've been on a mission to make healthy eating delicious, accessible, and sustainable for everyone in our community.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=700&fit=crop"
                alt="Restaurant interior"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Journey</h2>
              <p className="text-muted-foreground">
                FreshBite started in a small kitchen with a simple belief: everyone deserves access to delicious, nutritious meals. Our founders, passionate about both food and health, set out to create a dining experience that doesn't compromise on taste or quality.
              </p>
              <p className="text-muted-foreground">
                Today, we're proud to serve thousands of happy customers, offering a diverse menu that celebrates fresh ingredients, bold flavors, and sustainable practices. Every dish tells a story of dedication, creativity, and love for what we do.
              </p>
              <p className="text-muted-foreground">
                We believe in supporting local farmers, reducing food waste, and creating meals that nourish both body and soul. Join us on this delicious journey toward a healthier, happier community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Values</h2>
            <p className="text-muted-foreground">The principles that guide everything we do</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Milestones</h2>
            <p className="text-muted-foreground">Key moments in our journey</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 flex-1 bg-border mt-2" />
                    )}
                  </div>
                  <Card className="flex-1 mb-4">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">{milestone.event}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5000+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Menu Items</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">6</div>
              <div className="text-muted-foreground">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
