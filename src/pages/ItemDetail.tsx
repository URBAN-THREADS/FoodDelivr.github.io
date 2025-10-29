import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Plus, Minus, ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { useState } from "react";
import { menuItems } from "@/data/menuItems";

const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const item = menuItems.find((item) => item.id === Number(id));

  if (!item) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Item Not Found</h2>
            <Button onClick={() => navigate("/menu")}>Back to Menu</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: item.id,
        name: item.name,
        description: item.description,
        price: parseFloat(item.price.replace("$", "")),
        image: item.image,
      });
    }
    toast.success(`${quantity} ${item.name}${quantity > 1 ? "s" : ""} added to cart!`);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/menu")}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              {item.badge && (
                <Badge className="absolute top-4 right-4 bg-accent">
                  {item.badge}
                </Badge>
              )}
            </div>

            <div className="flex flex-col">
              <div className="mb-4">
                <h1 className="text-3xl font-bold mb-2">{item.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="text-lg font-medium">{item.rating}</span>
                  </div>
                  <span className="text-muted-foreground">
                    ({Math.floor(Math.random() * 500 + 100)} reviews)
                  </span>
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-6">
                {item.description}
              </p>

              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">Details</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Fresh, high-quality ingredients</li>
                  <li>• Prepared daily by our expert chefs</li>
                  <li>• Customization available upon request</li>
                  <li>• {item.category === "seasonal" ? "Seasonal special - Limited time!" : "Available year-round"}</li>
                </ul>
              </div>

              <div className="mt-auto">
                <div className="text-3xl font-bold text-primary mb-6">
                  {item.price}
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-4 font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handleAddToCart}
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ItemDetail;
