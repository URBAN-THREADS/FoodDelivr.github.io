import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Star, Plus, Search } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import OrderSidebar from "@/components/OrderSidebar";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { menuItems } from "@/data/menuItems";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      description: item.description,
      price: parseFloat(item.price.replace("$", "")),
      image: item.image,
    });
    toast.success(`${item.name} added to cart!`);
  };

  const categories = [
    { id: "all", name: "All Items" },
    { id: "seasonal", name: "Seasonal Specials" },
    { id: "set-meals", name: "Set Meals" },
    { id: "noodles", name: "Noodles" },
    { id: "local", name: "Local Delights" },
    { id: "burgers", name: "Burgers & Wraps" },
    { id: "sides", name: "Sides" },
    { id: "beverages", name: "Beverages" }
  ];

  const filteredItems = menuItems
    .filter(item => selectedCategory === "all" || item.category === selectedCategory)
    .filter(item => 
      searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
          <p className="text-muted-foreground text-lg">Discover our delicious and healthy offerings</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[1fr_350px] gap-8">
          {/* Menu Items */}
          <div>
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search menu items..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex overflow-x-auto gap-2 pb-4 mb-6 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className="whitespace-nowrap"
                >
                  {category.name}
                </Button>
              ))}
            </div>

            {/* Items Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div 
                    className="relative overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/menu/${item.id}`)}
                  >
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.badge && (
                      <Badge className="absolute top-3 right-3 bg-accent">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-bold text-primary">{item.price}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-medium">{item.rating}</span>
                      </div>
                    </div>
                    <Button className="w-full" onClick={() => handleAddToCart(item)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:sticky lg:top-20 h-fit">
            <OrderSidebar />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Menu;
