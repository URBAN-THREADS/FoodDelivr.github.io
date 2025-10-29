import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

const FAQ = () => {
  const faqCategories = [
    {
      category: "Orders & Payment",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, PayPal, Apple Pay, and Google Pay."
        },
        {
          q: "Can I modify my order after placing it?",
          a: "You can modify your order within 5 minutes of placement by contacting customer service. After that, food preparation begins and modifications may not be possible."
        },
        {
          q: "Do you offer gift cards?",
          a: "Yes! Gift cards are available in denominations of $25, $50, and $100. They can be purchased online or at our physical location."
        },
        {
          q: "How do I use a promo code?",
          a: "Enter your promo code in the designated field during checkout before completing your payment. The discount will be applied automatically."
        }
      ]
    },
    {
      category: "Delivery & Pickup",
      questions: [
        {
          q: "What are your delivery hours?",
          a: "Monday-Friday: 10:00 AM - 9:00 PM, Saturday-Sunday: 9:00 AM - 10:00 PM. Delivery times may vary during holidays."
        },
        {
          q: "How much is delivery?",
          a: "Delivery fees range from $2.99 to $3.99 depending on your order total. Orders over $40 qualify for free delivery."
        },
        {
          q: "Can I track my delivery?",
          a: "Yes! Once your order is out for delivery, you'll receive a tracking link to monitor your delivery in real-time."
        },
        {
          q: "What if I'm not home during delivery?",
          a: "Please provide delivery instructions during checkout. If you're unavailable, we'll contact you using the phone number provided. Undelivered orders may incur additional fees."
        }
      ]
    },
    {
      category: "Food & Menu",
      questions: [
        {
          q: "Do you accommodate dietary restrictions?",
          a: "Yes! Many of our menu items are vegetarian, vegan, or gluten-free. Please check item descriptions or contact us for specific dietary requirements."
        },
        {
          q: "Can I customize my order?",
          a: "Absolutely! Most menu items can be customized. Use the special instructions field during checkout or contact us for specific requests."
        },
        {
          q: "How do I know about allergens?",
          a: "Allergen information is available on each menu item's detail page. If you have severe allergies, please contact us before ordering."
        },
        {
          q: "Are your ingredients locally sourced?",
          a: "We prioritize local, sustainable ingredients whenever possible. Check our About page for more information about our sourcing practices."
        }
      ]
    },
    {
      category: "Account & Rewards",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click 'Sign Up' in the navigation menu and follow the registration process. You can also create an account during checkout."
        },
        {
          q: "What are the benefits of having an account?",
          a: "Account holders enjoy faster checkout, order tracking, saved favorites, exclusive promotions, and access to our rewards program."
        },
        {
          q: "How does the rewards program work?",
          a: "Earn 1 point for every dollar spent. Accumulate points to redeem for discounts and free items. Check your account dashboard for current point balance."
        },
        {
          q: "I forgot my password. What should I do?",
          a: "Click 'Forgot Password' on the login page. Enter your email address, and we'll send you instructions to reset your password."
        }
      ]
    },
    {
      category: "Returns & Refunds",
      questions: [
        {
          q: "What is your refund policy?",
          a: "We offer full refunds for order cancellations within 5 minutes of placement. For quality issues, contact us within 1 hour of receiving your order for a refund or replacement."
        },
        {
          q: "How long do refunds take?",
          a: "Refunds are typically processed within 5-7 business days. The exact timing may depend on your payment method and financial institution."
        },
        {
          q: "What if my order is incorrect?",
          a: "Contact us immediately at +1 (555) 123-4567 or support@freshbite.com. We'll arrange for a replacement or refund of the incorrect items."
        },
        {
          q: "Can I get a refund if I don't like the food?",
          a: "While personal taste preferences typically aren't grounds for refunds, we want you to be satisfied. Contact customer service, and we'll work to find a solution."
        }
      ]
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-lg">Find answers to common questions about FreshBite</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {faqCategories.map((category, idx) => (
            <Card key={idx}>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">{category.category}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, qIdx) => (
                    <AccordionItem key={qIdx} value={`item-${idx}-${qIdx}`}>
                      <AccordionTrigger className="text-left">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-4xl mx-auto mt-8">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">
              Our customer service team is here to help!
            </p>
            <div className="space-y-2 text-sm">
              <p>Phone: +1 (555) 123-4567</p>
              <p>Email: support@freshbite.com</p>
              <p>Live Chat: Available Mon-Fri, 9:00 AM - 8:00 PM</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;
