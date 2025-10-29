import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Gift, Ticket, CreditCard } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";

const OrderSidebar = () => {
  const [serviceType, setServiceType] = useState("pickup");
  const { getCartTotal, getCartCount } = useCart();
  
  const subtotal = getCartTotal();
  const serviceFee = subtotal > 0 ? 2.50 : 0;
  const total = subtotal + serviceFee;

  return (
    <div className="space-y-4">
      {/* Service Type */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Service Type</h3>
        <RadioGroup value={serviceType} onValueChange={setServiceType}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="pickup" id="pickup" />
            <Label htmlFor="pickup" className="cursor-pointer">Pick Up</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="delivery" id="delivery" />
            <Label htmlFor="delivery" className="cursor-pointer">Delivery</Label>
          </div>
        </RadioGroup>
      </Card>

      {/* Location */}
      <Card className="p-4">
        <div className="flex items-start space-x-3">
          <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold mb-1">FreshBite Main Store</h3>
            <p className="text-sm text-muted-foreground">123 Food Street, Culinary District</p>
            <Button variant="link" size="sm" className="px-0 h-auto">
              View on map
            </Button>
          </div>
        </div>
      </Card>

      {/* Pickup Time */}
      <Card className="p-4">
        <div className="flex items-start space-x-3">
          <Clock className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold mb-2">Pickup Time</h3>
            <p className="text-sm text-muted-foreground mb-2">Today</p>
            <Button variant="outline" size="sm" className="w-full">
              11:00 AM - 11:30 AM
            </Button>
          </div>
        </div>
      </Card>

      {/* Rewards */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center">
          <Gift className="h-5 w-5 text-primary mr-2" />
          Rewards
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Ticket className="h-4 w-4 text-accent" />
              <span className="text-sm">Promo Code</span>
            </div>
            <Button variant="ghost" size="sm">Add</Button>
          </div>
          <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Gift className="h-4 w-4 text-primary" />
              <span className="text-sm">Member Voucher</span>
            </div>
            <Button variant="ghost" size="sm">Add</Button>
          </div>
          <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <CreditCard className="h-4 w-4 text-primary" />
              <span className="text-sm">Member Points</span>
            </div>
            <Button variant="ghost" size="sm">Add</Button>
          </div>
        </div>
      </Card>

      {/* Cart Summary */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Order Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service Fee</span>
            <span>${serviceFee.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-primary">${total.toFixed(2)}</span>
          </div>
        </div>
        <Link to="/cart" className="block mt-4">
          <Button className="w-full" size="lg" disabled={getCartCount() === 0}>
            Proceed to Checkout ({getCartCount()})
          </Button>
        </Link>
      </Card>
    </div>
  );
};

export default OrderSidebar;
